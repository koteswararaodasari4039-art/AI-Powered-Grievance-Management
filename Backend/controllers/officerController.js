import Complaint from "../models/Complaint.js";
import Notification from "../models/Notifications.js";

// ===============================
// Officer Dashboard
// ===============================
export const getOfficerDashboard = async (req, res) => {
  try {
    const complaints = await Complaint.find({
      assignedOfficer: req.user._id,
    }).sort({ isEmergency: -1, createdAt: -1 });

    const stats = {
      total: complaints.length,
      emergency: complaints.filter(c => c.isEmergency).length,
      pending: complaints.filter(c => c.status === "Pending").length,
      assigned: complaints.filter(c => c.status === "Assigned").length,
      inProgress: complaints.filter(c => c.status === "In Progress").length,
      resolved: complaints.filter(c => c.status === "Resolved").length,
      rejected: complaints.filter(c => c.status === "Rejected").length,
    };

    res.status(200).json({
      success: true,
      stats,
      complaints,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===============================
// Get Assigned Complaints
// ===============================
export const getAssignedComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({
      assignedOfficer: req.user._id,
    })
      .populate("citizen", "fullName email phone")
      .sort({ isEmergency: -1, createdAt: -1 });

    res.status(200).json({
      success: true,
      count: complaints.length,
      complaints,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===============================
// Complaint Details
// ===============================
export const getComplaintDetails = async (req, res) => {
  try {
    const { complaintId } = req.params;

    const complaint = await Complaint.findOne({
      complaintId,
    })
      .populate("citizen", "fullName email phone address")
      .populate("assignedOfficer", "fullName email");

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: "Complaint not found",
      });
    }

    if (
      complaint.assignedOfficer &&
      complaint.assignedOfficer._id.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    res.status(200).json({
      success: true,
      complaint,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===============================
// Update Complaint
// ===============================
export const updateComplaint = async (req, res) => {
  try {
    const { complaintId } = req.params;
    const { status, officerRemarks } = req.body;

    const complaint = await Complaint.findOne({
      complaintId,
    });

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: "Complaint not found",
      });
    }

    if (
      complaint.assignedOfficer &&
      complaint.assignedOfficer.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    complaint.status = status;
    complaint.officerRemarks = officerRemarks;

    if (status === "Resolved") {
      complaint.resolvedAt = new Date();
    }

    await complaint.save();

    res.status(200).json({
      success: true,
      message: "Complaint Updated Successfully",
      complaint,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===============================
// Upload Resolution Images
// ===============================
export const uploadResolutionImages = async (req, res) => {
  try {
    const { complaintId } = req.params;

    const complaint = await Complaint.findOne({
      complaintId,
    });

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: "Complaint not found",
      });
    }

    if (
      complaint.assignedOfficer &&
      complaint.assignedOfficer.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    if (req.files && req.files.length > 0) {
      complaint.resolutionImages = req.files.map(
        (file) => file.path.replace(/\\/g, "/")
      );

      await complaint.save();
      await Notification.create({
        user: complaint.citizen,
        title: "Resolution Images Uploaded",
        message: "The officer has uploaded resolution images for your complaint.",
        type: "resolved",
      });
    }

    res.status(200).json({
      success: true,
      message: "Resolution Images Uploaded Successfully",
      complaint,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===============================
// Update Complaint Status
// (Optional route)
// ===============================
export const updateComplaintStatus = async (req, res) => {
  try {
    const { complaintId } = req.params;
    const { status, officerRemarks } = req.body;

    const complaint = await Complaint.findOne({
      complaintId,
    });

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: "Complaint not found",
      });
    }

    if (
      complaint.assignedOfficer &&
      complaint.assignedOfficer.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    complaint.status = status;

    if (officerRemarks) {
      complaint.officerRemarks = officerRemarks;
    }

    if (status === "Resolved") {
      complaint.resolvedAt = new Date();
    }

    await complaint.save();

    res.status(200).json({
      success: true,
      message: "Complaint Status Updated",
      complaint,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};