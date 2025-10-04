import UserModel from "../models/user.model";
import { BadRequestException, NotFoundException } from "../utils/appError";
import { deleteOldProfilePhoto } from "../middlewares/upload.middleware";

export const getCurrentUserService = async (userId: string) => {
  const user = await UserModel.findById(userId)
    .populate("currentWorkspace")
    .select("-password");

  if (!user) {
    throw new BadRequestException("User not found");
  }

  return {
    user,
  };
};

// Update user profile
export const updateUserProfileService = async (
  userId: string,
  updateData: {
    name?: string;
    mobile?: string;
  }
) => {
  const user = await UserModel.findById(userId);

  if (!user) {
    throw new NotFoundException("User not found");
  }

  // Update fields if provided
  if (updateData.name) {
    user.name = updateData.name;
  }
  if (updateData.mobile !== undefined) {
    user.mobile = updateData.mobile;
  }

  await user.save();

  return {
    message: "Profile updated successfully",
    user: user.omitPassword(),
  };
};

// Update profile photo
export const updateProfilePhotoService = async (
  userId: string,
  filename: string
) => {
  const user = await UserModel.findById(userId);

  if (!user) {
    throw new NotFoundException("User not found");
  }

  // Delete old profile photo if exists
  if (user.profilePicture) {
    deleteOldProfilePhoto(user.profilePicture);
  }

  // Update profile picture path
  user.profilePicture = `/uploads/profiles/${filename}`;
  await user.save();

  return {
    message: "Profile photo updated successfully",
    profilePicture: user.profilePicture,
  };
};

// Get user profile
export const getUserProfileService = async (userId: string) => {
  const user = await UserModel.findById(userId);

  if (!user) {
    throw new NotFoundException("User not found");
  }

  return {
    user: user.omitPassword(),
  };
};
