import express from "express";
import { protect } from "../middleware/authmiddleware.js";
import {
  chat,
  analyzeComplaint,
  getInsights,
} from "../controllers/aiController.js";

const router = express.Router();

router.post("/chat", protect, chat);
router.post("/analyze", protect, analyzeComplaint);
router.get("/insights", protect, getInsights);

export default router;

