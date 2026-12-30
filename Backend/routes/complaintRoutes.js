import express from "express";
import upload from "../middleware/uploadMiddleware.js";
import { protect,authorize } from "../middleware/authmiddleware.js";
import { 
  submitComplaint,
  getMyComplaints, 
  getComplaintById,
  getAssignedComplaints,
  assignComplaint,
  updateComplaintStatus,
  getOfficerDashboardStats,
  trackComplaint,
} from "../controllers/complaintController.js";


const router = express.Router();

router.post(
  "/submit",
  protect,
  upload.any(),
  submitComplaint
);
router.get(
  "/officer/assigned",
  protect,
  authorize("officer"),
  getAssignedComplaints
);
router.put(
  "/assign/:complaintId",
  protect,
  authorize("admin"),
  assignComplaint
);

router.put(
  "/status/:complaintId",
  protect,
  authorize("officer"),
  updateComplaintStatus
);

router.get(
  "/officer/dashboard",
  protect,
  authorize("officer"),
  getOfficerDashboardStats
);


router.get("/my", protect, getMyComplaints);

router.get("/track/:id", trackComplaint);

router.get("/:id", protect, getComplaintById);

export default router;
