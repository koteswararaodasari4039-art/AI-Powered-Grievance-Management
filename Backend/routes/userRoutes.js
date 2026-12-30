import express from "express";

import {
  getMyProfile,
  updateMyProfile,
    changePassword,
    getPreferences,
    updatePreferences,
    getProfile,
    updateProfile,
    uploadProfileImage,
} from "../controllers/userController.js";

import { protect } from "../middleware/authmiddleware.js";
import upload from "../middleware/uploadMiddleware.js";


const router = express.Router();

router.get("/profile", protect, getMyProfile);

router.put(
  "/profile",
  protect,
  upload.single("profileImage"),
  updateMyProfile
);

router.put("/change-password", protect, changePassword);

router.get("/preferences", protect, getPreferences);

router.put("/preferences", protect, updatePreferences);

router.get("/profile", protect, getProfile);

router.put(
  "/profile-image",
  protect,
  upload.single("image"),
  uploadProfileImage
);

router.put("/profile", protect, updateProfile);

export default router;
