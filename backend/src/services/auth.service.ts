import mongoose from "mongoose";
import crypto from "crypto";
import UserModel from "../models/user.model";
import AccountModel from "../models/account.model";
import WorkspaceModel from "../models/workspace.model";
import RoleModel from "../models/roles-permission.model";
import { Roles } from "../enums/role.enum";
import {
  BadRequestException,
  NotFoundException,
  UnauthorizedException,
} from "../utils/appError";
import MemberModel from "../models/member.model";
import { ProviderEnum } from "../enums/account-provider.enum";
import { generateOTP, sendVerificationEmail, sendWelcomeEmail } from "./email.service";

export const loginOrCreateAccountService = async (data: {
  provider: string;
  displayName: string;
  providerId: string;
  picture?: string;
  email?: string;
}) => {
  const { providerId, provider, displayName, email, picture } = data;

  const session = await mongoose.startSession();

  try {
    session.startTransaction();
    console.log("Started Session...");

    let user = await UserModel.findOne({ email }).session(session);

    if (!user) {
      // Create a new user if it doesn't exist
      user = new UserModel({
        email,
        name: displayName,
        profilePicture: picture || null,
      });
      await user.save({ session });

      const account = new AccountModel({
        userId: user._id,
        provider: provider,
        providerId: providerId,
      });
      await account.save({ session });

      // 3. Create a new workspace for the new user
      const workspace = new WorkspaceModel({
        name: `My Workspace`,
        description: `Workspace created for ${user.name}`,
        owner: user._id,
      });
      await workspace.save({ session });

      const ownerRole = await RoleModel.findOne({
        name: Roles.OWNER,
      }).session(session);

      if (!ownerRole) {
        throw new NotFoundException("Owner role not found");
      }

      const member = new MemberModel({
        userId: user._id,
        workspaceId: workspace._id,
        role: ownerRole._id,
        joinedAt: new Date(),
      });
      await member.save({ session });

      user.currentWorkspace = workspace._id as mongoose.Types.ObjectId;
      await user.save({ session });
    }
    await session.commitTransaction();
    session.endSession();
    console.log("End Session...");

    return { user };
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw error;
  } finally {
    session.endSession();
  }
};

export const registerUserService = async (body: {
  email: string;
  name: string;
  password: string;
}) => {
  const { email, name, password } = body;
  const session = await mongoose.startSession();

  try {
    session.startTransaction();

    const existingUser = await UserModel.findOne({ email }).session(session);
    if (existingUser) {
      throw new BadRequestException("Email already exists");
    }

    const user = new UserModel({
      email,
      name,
      password,
    });
    await user.save({ session });

    const account = new AccountModel({
      userId: user._id,
      provider: ProviderEnum.EMAIL,
      providerId: email,
    });
    await account.save({ session });

    // 3. Create a new workspace for the new user
    const workspace = new WorkspaceModel({
      name: `My Workspace`,
      description: `Workspace created for ${user.name}`,
      owner: user._id,
    });
    await workspace.save({ session });

    const ownerRole = await RoleModel.findOne({
      name: Roles.OWNER,
    }).session(session);

    if (!ownerRole) {
      throw new NotFoundException("Owner role not found");
    }

    const member = new MemberModel({
      userId: user._id,
      workspaceId: workspace._id,
      role: ownerRole._id,
      joinedAt: new Date(),
    });
    await member.save({ session });

    user.currentWorkspace = workspace._id as mongoose.Types.ObjectId;
    await user.save({ session });

    await session.commitTransaction();
    session.endSession();
    console.log("End Session...");

    return {
      userId: user._id,
      workspaceId: workspace._id,
    };
  } catch (error) {
    await session.abortTransaction();
    session.endSession();

    throw error;
  }
};

export const verifyUserService = async ({
  email,
  password,
  provider = ProviderEnum.EMAIL,
}: {
  email: string;
  password: string;
  provider?: string;
}) => {
  const account = await AccountModel.findOne({ provider, providerId: email });
  if (!account) {
    throw new NotFoundException("Invalid email or password");
  }

  const user = await UserModel.findById(account.userId);

  if (!user) {
    throw new NotFoundException("User not found for the given account");
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    throw new UnauthorizedException("Invalid email or password");
  }

  return user.omitPassword();
};

// New registration service with OTP verification
export const registerUserWithOTPService = async (body: {
  email: string;
  name: string;
  password: string;
  role: string;
}) => {
  const { email, name, password, role } = body;

  // Check if user already exists
  const existingUser = await UserModel.findOne({ email });
  if (existingUser && existingUser.isEmailVerified) {
    throw new BadRequestException("Email already exists and is verified");
  }

  // Generate OTP and expiry
  const otp = generateOTP();
  const otpExpiry = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes

  let user;
  if (existingUser) {
    // Update existing unverified user
    existingUser.name = name;
    existingUser.password = password;
    existingUser.role = role;
    existingUser.emailVerificationToken = otp;
    existingUser.emailVerificationExpires = otpExpiry;
    user = await existingUser.save();
  } else {
    // Create new user
    user = new UserModel({
      email,
      name,
      password,
      role,
      isEmailVerified: false,
      emailVerificationToken: otp,
      emailVerificationExpires: otpExpiry,
    });
    await user.save();
  }

  // Send OTP email
  await sendVerificationEmail(email, name, otp);

  return {
    message: "Registration initiated. Please check your email for verification code.",
    email: user.email,
  };
};

// Verify OTP and complete registration
export const verifyOTPAndCompleteRegistrationService = async (
  email: string,
  otp: string
) => {
  const user = await UserModel.findOne({ email });

  if (!user) {
    throw new NotFoundException("User not found");
  }

  if (user.isEmailVerified) {
    throw new BadRequestException("Email already verified");
  }

  if (!user.emailVerificationToken || user.emailVerificationToken !== otp) {
    throw new BadRequestException("Invalid verification code");
  }

  if (!user.emailVerificationExpires || user.emailVerificationExpires < new Date()) {
    throw new BadRequestException("Verification code has expired");
  }

  const session = await mongoose.startSession();

  try {
    session.startTransaction();

    // Mark user as verified
    user.isEmailVerified = true;
    user.emailVerificationToken = undefined;
    user.emailVerificationExpires = undefined;
    await user.save({ session });

    // Create account
    const account = new AccountModel({
      userId: user._id,
      provider: ProviderEnum.EMAIL,
      providerId: email,
    });
    await account.save({ session });

    // Create default workspace
    const workspace = new WorkspaceModel({
      name: `${user.name}'s Workspace`,
      description: `Default workspace for ${user.name}`,
      owner: user._id,
    });
    await workspace.save({ session });

    // Assign owner role
    const ownerRole = await RoleModel.findOne({ name: Roles.OWNER }).session(session);
    if (!ownerRole) {
      throw new NotFoundException("Owner role not found");
    }

    const member = new MemberModel({
      userId: user._id,
      workspaceId: workspace._id,
      role: ownerRole._id,
      joinedAt: new Date(),
    });
    await member.save({ session });

    user.currentWorkspace = workspace._id as mongoose.Types.ObjectId;
    await user.save({ session });

    await session.commitTransaction();

    // Send welcome email
    await sendWelcomeEmail(user.email, user.name);

    return {
      message: "Email verified successfully. Registration completed!",
      user: user.omitPassword(),
      workspaceId: workspace._id,
    };
  } catch (error) {
    await session.abortTransaction();
    throw error;
  } finally {
    session.endSession();
  }
};

// Resend OTP
export const resendOTPService = async (email: string) => {
  const user = await UserModel.findOne({ email });

  if (!user) {
    throw new NotFoundException("User not found");
  }

  if (user.isEmailVerified) {
    throw new BadRequestException("Email already verified");
  }

  // Generate new OTP
  const otp = generateOTP();
  const otpExpiry = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes

  user.emailVerificationToken = otp;
  user.emailVerificationExpires = otpExpiry;
  await user.save();

  // Send OTP email
  await sendVerificationEmail(email, user.name, otp);

  return {
    message: "Verification code sent successfully. Please check your email.",
  };
};
