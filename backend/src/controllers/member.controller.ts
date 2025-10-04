import { Request, Response } from "express";
import { asyncHandler } from "../middlewares/asyncHandler.middleware";
import { z } from "zod";
import { HTTPSTATUS } from "../config/http.config";
import { joinWorkspaceByInviteService, removeMemberService } from "../services/member.service";

export const joinWorkspaceController = asyncHandler(
  async (req: Request, res: Response) => {
    const inviteCode = z.string().parse(req.params.inviteCode);
    const userId = req.user?._id;

    const { workspaceId, role } = await joinWorkspaceByInviteService(
      userId,
      inviteCode
    );

    return res.status(HTTPSTATUS.OK).json({
      message: "Successfully joined the workspace",
      workspaceId,
      role,
    });
  }
);

// Remove member from workspace (admin only)
export const removeMemberController = asyncHandler(
  async (req: Request, res: Response) => {
    const adminUserId = req.user?._id;
    const workspaceId = z.string().parse(req.params.workspaceId);
    const memberUserId = z.string().parse(req.params.memberUserId);

    const result = await removeMemberService(
      adminUserId,
      workspaceId,
      memberUserId
    );

    return res.status(HTTPSTATUS.OK).json(result);
  }
);
