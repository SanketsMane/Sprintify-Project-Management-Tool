import { Router } from "express";
import { 
  getCurrentUserController,
  updateProfileController,
  updateProfilePhotoController,
  getUserProfileController
} from "../controllers/user.controller";

const userRoutes = Router();

userRoutes.get("/current", getCurrentUserController);
userRoutes.get("/profile", getUserProfileController);
userRoutes.put("/profile", updateProfileController);
userRoutes.put("/profile/photo", updateProfilePhotoController);

export default userRoutes;
