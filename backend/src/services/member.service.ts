import { ErrorCodeEnum } from "../enums/error-code.enum";
import { Roles } from "../enums/role.enum";
import MemberModel from "../models/member.model";
import RoleModel from "../models/roles-permission.model";
import WorkspaceModel from "../models/workspace.model";
import {
  BadRequestException,
  NotFoundException,
  UnauthorizedException,
} from "../utils/appError";

export const getMemberRoleInWorkspace = async (
  userId: string,
  workspaceId: string
) => {
  const workspace = await WorkspaceModel.findById(workspaceId);
  if (!workspace) {
    throw new NotFoundException("Workspace not found");
  }

  const member = await MemberModel.findOne({
    userId,
    workspaceId,
  }).populate("role");

  if (!member) {
    throw new UnauthorizedException(
      "You are not a member of this workspace",
      ErrorCodeEnum.ACCESS_UNAUTHORIZED
    );
  }

  const roleName = member.role?.name;

  return { role: roleName };
};

export const joinWorkspaceByInviteService = async (
  userId: string,
  inviteCode: string
) => {
  // Find workspace by invite code
  const workspace = await WorkspaceModel.findOne({ inviteCode }).exec();
  if (!workspace) {
    throw new NotFoundException("Invalid invite code or workspace not found");
  }

  // Check if user is already a member
  const existingMember = await MemberModel.findOne({
    userId,
    workspaceId: workspace._id,
  }).exec();

  if (existingMember) {
    throw new BadRequestException("You are already a member of this workspace");
  }

  const role = await RoleModel.findOne({ name: Roles.MEMBER });

  if (!role) {
    throw new NotFoundException("Role not found");
  }

  // Add user to workspace as a member
  const newMember = new MemberModel({
    userId,
    workspaceId: workspace._id,
    role: role._id,
  });
  await newMember.save();

  return { workspaceId: workspace._id, role: role.name };
};

// Remove member from workspace (admin only)
export const removeMemberService = async (
  adminUserId: string,
  workspaceId: string,
  memberUserId: string
) => {
  // Check if the admin user has permission to remove members
  const adminMember = await MemberModel.findOne({
    userId: adminUserId,
    workspaceId,
  }).populate("role");

  if (!adminMember) {
    throw new UnauthorizedException(
      "You are not a member of this workspace",
      ErrorCodeEnum.ACCESS_UNAUTHORIZED
    );
  }

  const adminRole = adminMember.role?.name;
  if (adminRole !== Roles.ADMIN && adminRole !== Roles.OWNER) {
    throw new UnauthorizedException(
      "You don't have permission to remove members",
      ErrorCodeEnum.ACCESS_UNAUTHORIZED
    );
  }

  // Check if the member to be removed exists
  const memberToRemove = await MemberModel.findOne({
    userId: memberUserId,
    workspaceId,
  }).populate("role");

  if (!memberToRemove) {
    throw new NotFoundException("Member not found in this workspace");
  }

  // Prevent removing workspace owner
  const memberRole = memberToRemove.role?.name;
  if (memberRole === Roles.OWNER) {
    throw new BadRequestException("Cannot remove workspace owner");
  }

  // Remove the member
  await MemberModel.deleteOne({
    userId: memberUserId,
    workspaceId,
  });

  return {
    message: "Member removed successfully",
    removedMemberId: memberUserId,
  };
};
