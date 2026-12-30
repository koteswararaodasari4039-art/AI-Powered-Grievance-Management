import express from "express";
import upload from "../middleware/uploadMiddleware.js";
import {
  getOfficerDashboard,
  updateComplaintStatus,
  uploadResolutionImages,
  getAssignedComplaints,
  getComplaintDetails,
  updateComplaint,
} from "../controllers/officerController.js";

import {
  protect,
  authorize,
} from "../middleware/authmiddleware.js";

const router = express.Router();

router.get(
  "/dashboard",
  protect,
  authorize("officer"),
  getOfficerDashboard
);



router.put(
  "/resolution-images/:complaintId",
  protect,
  authorize("officer"),
  upload.any(),
  uploadResolutionImages
);

router.get(
  "/assigned",
  protect,
  authorize("officer"),
  getAssignedComplaints
);

router.get(
  "/complaint/:complaintId",
  protect,
  authorize("officer"),
  getComplaintDetails
);

router.put(
  "/complaint/:complaintId",
  protect,
  authorize("officer"),
  updateComplaint
);

export default router;
