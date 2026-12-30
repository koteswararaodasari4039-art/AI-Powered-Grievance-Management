import express from "express";
import { protect, authorize } from "../middleware/authmiddleware.js";

const router = express.Router();

router.get("/citizen", protect, authorize("citizen"), (req, res) => {
  res.json({
    success: true,
    message: "Welcome Citizen",
    user: req.user,
  });
});

router.get("/officer", protect, authorize("officer"), (req, res) => {
  res.json({
    success: true,
    message: "Welcome Officer",
    user: req.user,
  });
});

router.get("/admin", protect, authorize("admin"), (req, res) => {
  res.json({
    success: true,
    message: "Welcome Admin",
    user: req.user,
  });
});

export default router;
