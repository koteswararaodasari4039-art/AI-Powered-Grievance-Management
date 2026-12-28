import Complaint from "../models/Complaint.js";
import User from "../models/User.js";


export const getDashboardStats = async (req, res) => {
  try {
    const totalComplaints = await Complaint.countDocuments();

    const pending = await Complaint.countDocuments({
      status: "Pending",
    });

    const assigned = await Complaint.countDocuments({
      status: "Assigned",
    });

    const inProgress = await Complaint.countDocuments({
      status: "In Progress",
    });

    const resolved = await Complaint.countDocuments({
      status: "Resolved",
    });

    const emergency = await Complaint.countDocuments({
      isEmergency: true,
    });

    const totalCitizens = await User.countDocuments({
      role: "citizen",
    });

    const totalOfficers = await User.countDocuments({
      role: "officer",
    });

    res.status(200).json({
      success: true,
      stats: {
        totalComplaints,
        pending,
        assigned,
        inProgress,
        resolved,
        emergency,
        totalCitizens,
        totalOfficers,
      },
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};
export const getAllComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find()
      .populate("citizen", "fullName email phone")
      .populate("assignedOfficer", "fullName email")
      .sort({ isEmergency: -1, createdAt: -1 });

    res.status(200).json({
      success: true,
      count: complaints.length,
      complaints,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Officers
export const getAllOfficers = async (req, res) => {
  try {
    const officers = await User.find(
      { role: "officer" },
      "-password"
    ).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: officers.length,
      officers,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// Get All Citizens
export const getAllCitizens = async (req, res) => {
  try {
    const citizens = await User.find(
      { role: "citizen" },
      "-password"
    ).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: citizens.length,
      citizens,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// Assign Complaint to Officer
export const assignComplaintToOfficer = async (req, res) => {
  try {
    const { complaintId } = req.params;
    const { officerId } = req.body;

    const complaint = await Complaint.findOne({
      complaintId,
    });

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: "Complaint not found",
      });
    }

    const officer = await User.findOne({
      _id: officerId,
      role: "officer",
    });

    if (!officer) {
      return res.status(404).json({
        success: false,
        message: "Officer not found",
      });
    }

    complaint.assignedOfficer = officer._id;
    complaint.status = "Assigned";

    await complaint.save();

    res.status(200).json({
      success: true,
      message: "Complaint assigned successfully",
      complaint,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// Complaint Analytics
export const getComplaintAnalytics = async (req, res) => {
  try {
    const statusAnalytics = await Complaint.aggregate([
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
        },
      },
    ]);

    const categoryAnalytics = await Complaint.aggregate([
      {
        $group: {
          _id: "$category",
          count: { $sum: 1 },
        },
      },
    ]);

    const priorityAnalytics = await Complaint.aggregate([
      {
        $group: {
          _id: "$priority",
          count: { $sum: 1 },
        },
      },
    ]);

    res.status(200).json({
      success: true,
      analytics: {
        statusAnalytics,
        categoryAnalytics,
        priorityAnalytics,
      },
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

//update complaint status by officer
export const updateComplaintStatus = async (req, res) => {
  try {
    const { complaintId } = req.params;

    const {
      status,
      officerRemarks,
    } = req.body;

    const complaint = await Complaint.findOne({
      complaintId,
    });

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: "Complaint not found",
      });
    }

    // Make sure the logged-in officer owns this complaint
    if (
      complaint.assignedOfficer.toString() !==
      req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "You are not assigned to this complaint.",
      });
    }

    complaint.status = status;

    if (officerRemarks) {
      complaint.officerRemarks = officerRemarks;
    }

    await complaint.save();

    res.status(200).json({
      success: true,
      message: "Complaint updated successfully",
      complaint,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};