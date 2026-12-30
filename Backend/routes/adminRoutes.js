import express from "express";
import { protect, authorize } from "../middleware/authmiddleware.js";
import { 
  getDashboardStats,
  getAllComplaints,
  getAllOfficers,
  getAllCitizens,
  assignComplaintToOfficer,
  getComplaintAnalytics,
} from "../controllers/adminController.js";
  
const router = express.Router();

router.get(
  "/dashboard",
  protect,
  authorize("admin"),
  getDashboardStats
);

router.get(
  "/complaints",
  protect,
  authorize("admin"),
  getAllComplaints
);

router.get(
  "/officers",
  protect,
  authorize("admin"),
  getAllOfficers
);
 
router.get(
  "/citizens",
  protect,
  authorize("admin"),
  getAllCitizens
);

router.put(
  "/assign/:complaintId",
  protect,
  authorize("admin"),
  assignComplaintToOfficer
);

router.get(
  "/analytics",
  protect,
  authorize("admin"),
  getComplaintAnalytics
);

export default router;
