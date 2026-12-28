import { chatWithAssistant, analyzeComplaintAI } from "../utils/gemini.js";
import Complaint from "../models/Complaint.js";

// Chat with Civic Grievance AI Assistant
export const chat = async (req, res) => {
  try {
    const { messages } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({
        success: false,
        message: "Please provide an array of messages.",
      });
    }

    const userContext = {
      name: req.user?.fullName || "Citizen",
      role: req.user?.role || "citizen",
    };

    const reply = await chatWithAssistant(messages, userContext);

    res.status(200).json({
      success: true,
      reply,
    });
  } catch (error) {
    console.error("AI Chat Controller Error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to generate AI response",
    });
  }
};

// Analyze Complaint (Auto triage, priority, department, summary, duplicate detection)
export const analyzeComplaint = async (req, res) => {
  try {
    const { title, description, category, address, latitude, longitude } = req.body;

    if (!title && !description) {
      return res.status(400).json({
        success: false,
        message: "Title or description is required for AI analysis",
      });
    }

    const analysis = await analyzeComplaintAI({
      title,
      description,
      category,
      address,
    });

    // Database-backed duplicate check
    let duplicateInfo = {
      isDuplicatePossible: false,
      nearbyCount: 0,
      similarComplaints: [],
    };

    const searchLat = Number(latitude);
    const searchLng = Number(longitude);
    const queryFilter = {
      status: { $in: ["Pending", "Assigned", "In Progress"] },
    };

    if (!isNaN(searchLat) && !isNaN(searchLng) && searchLat !== 0) {
      // Search complaints within ~500m (approx 0.005 degrees)
      const nearby = await Complaint.find({
        ...queryFilter,
        "location.latitude": { $gte: searchLat - 0.005, $lte: searchLat + 0.005 },
        "location.longitude": { $gte: searchLng - 0.005, $lte: searchLng + 0.005 },
      })
        .limit(3)
        .select("complaintId title category status createdAt");

      if (nearby.length > 0) {
        duplicateInfo.isDuplicatePossible = true;
        duplicateInfo.nearbyCount = nearby.length;
        duplicateInfo.similarComplaints = nearby;
      }
    } else if (address && address.trim().length > 5) {
      const addressKeyword = address.split(",")[0].trim();
      if (addressKeyword.length > 3) {
        const matching = await Complaint.find({
          ...queryFilter,
          "location.address": { $regex: addressKeyword, $options: "i" },
        })
          .limit(3)
          .select("complaintId title category status createdAt");

        if (matching.length > 0) {
          duplicateInfo.isDuplicatePossible = true;
          duplicateInfo.nearbyCount = matching.length;
          duplicateInfo.similarComplaints = matching;
        }
      }
    }

    if (duplicateInfo.isDuplicatePossible) {
      analysis.duplicateRisk = "High";
      analysis.duplicateDetails = duplicateInfo;
    } else {
      analysis.duplicateRisk = "Low";
      analysis.duplicateDetails = {
        isDuplicatePossible: false,
        nearbyCount: 0,
      };
    }

    res.status(200).json({
      success: true,
      analysis,
    });
  } catch (error) {
    console.error("AI Analyze Controller Error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to perform AI analysis",
    });
  }
};

// Generate Dashboard Smart Insights
export const getInsights = async (req, res) => {
  try {
    const query = req.user.role === "officer"
      ? { assignedOfficer: req.user._id }
      : req.user.role === "citizen"
      ? { citizen: req.user._id }
      : {};

    const complaints = await Complaint.find(query)
      .sort({ createdAt: -1 })
      .limit(20);

    const total = complaints.length;
    const highPriority = complaints.filter((c) => c.priority === "High").length;
    const resolved = complaints.filter((c) => c.status === "Resolved").length;
    const pending = complaints.filter((c) => c.status === "Pending").length;

    // Top categories
    const categoryCount = {};
    complaints.forEach((c) => {
      categoryCount[c.category] = (categoryCount[c.category] || 0) + 1;
    });

    let topCategory = "General";
    let maxCount = 0;
    for (const cat in categoryCount) {
      if (categoryCount[cat] > maxCount) {
        maxCount = categoryCount[cat];
        topCategory = cat;
      }
    }

    const insights = [
      {
        title: "High Priority Alert",
        description: highPriority > 0
          ? `${highPriority} critical complaints require expedited inspection.`
          : "No pending high-priority bottlenecks detected.",
        level: highPriority > 0 ? "warning" : "success",
      },
      {
        title: "Dominant Category",
        description: total > 0
          ? `Most reports (${maxCount}) pertain to ${topCategory}.`
          : "Insufficient data to compute category trends.",
        level: "info",
      },
      {
        title: "Resolution Pace",
        description: total > 0
          ? `Resolution rate is currently at ${Math.round((resolved / total) * 100)}% (${resolved}/${total} resolved).`
          : "Resolution rate will calculate as complaints are reported.",
        level: "info",
      },
    ];

    res.status(200).json({
      success: true,
      insights,
      stats: { total, pending, resolved, highPriority },
    });
  } catch (error) {
    console.error("AI Insights Error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to load insights",
    });
  }
};

