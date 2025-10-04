import { Request, Response } from "express";
import { asyncHandler } from "../middlewares/asyncHandler.middleware";
import { HTTPSTATUS } from "../config/http.config";
import { 
  getCurrentUserService,
  updateUserProfileService,
  updateProfilePhotoService,
  getUserProfileService
} from "../services/user.service";
import { updateProfileSchema } from "../validation/user.validation";
import { uploadProfilePhoto } from "../middlewares/upload.middleware";

export const getCurrentUserController = asyncHandler(
  async (req: Request, res: Response) => {
    const userId = req.user?._id;

    const { user } = await getCurrentUserService(userId);

    return res.status(HTTPSTATUS.OK).json({
      message: "User fetch successfully",
      user,
    });
  }
);

// Update user profile
export const updateProfileController = asyncHandler(
  async (req: Request, res: Response) => {
    const userId = req.user?._id;
    const body = updateProfileSchema.parse(req.body);

    const result = await updateUserProfileService(userId, body);

    return res.status(HTTPSTATUS.OK).json(result);
  }
);

// Update profile photo
export const updateProfilePhotoController = asyncHandler(
  async (req: Request, res: Response) => {
    uploadProfilePhoto(req, res, async (err) => {
      if (err) {
        return res.status(HTTPSTATUS.BAD_REQUEST).json({
          message: err.message,
        });
      }

      if (!req.file) {
        return res.status(HTTPSTATUS.BAD_REQUEST).json({
          message: "No file uploaded",
        });
      }

      const userId = req.user?._id;
      const result = await updateProfilePhotoService(userId, req.file.filename);

      return res.status(HTTPSTATUS.OK).json(result);
    });
  }
);

// Get user profile
export const getUserProfileController = asyncHandler(
  async (req: Request, res: Response) => {
    const userId = req.user?._id;

    const result = await getUserProfileService(userId);

    return res.status(HTTPSTATUS.OK).json({
      message: "Profile fetched successfully",
      ...result,
    });
  }
);
