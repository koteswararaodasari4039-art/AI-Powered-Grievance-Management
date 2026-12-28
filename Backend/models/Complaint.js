import mongoose from "mongoose";

const complaintSchema = new mongoose.Schema(
  {
    complaintId: {
      type: String,
      unique: true,
    },

    citizen: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    category: {
      type: String,
      required: true,
    },

    title: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    location: {
      address: String,
      latitude: Number,
      longitude: Number,
    },

    images: [
      {
        type: String,
      },
    ],

    videos: [
      {
        type: String,
      },
    ],

    status: {
      type: String,
      enum: [
        "Pending",
        "Assigned",
        "In Progress",
        "Resolved",
        "Rejected",
      ],
      default: "Pending",
    },

    priority: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: "Medium",
    },

    isEmergency: {
      type: Boolean,
      default: false,
      index: true,
    },

    emergencyReason: {
      type: String,
      default: "",
    },

    assignedOfficer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    department: {
      type: String,
      default: "",
    },

    aiPrediction: {
      category: String,
      priority: String,
      department: String,
      confidence: Number,
      isEmergency: Boolean,
      urgencyReason: String,
      summary: String,
      recommendedAction: String,
    },

    officerRemarks: {
      type: String,
      default: "",
    },

    resolutionImages: [
      {
        type: String,
      },
    ],

    resolvedAt: Date,
  },
  {
    timestamps: true,
  }
);

complaintSchema.pre("save", function () {
  // Generate Complaint ID
  if (!this.complaintId) {
    this.complaintId =
      "CMP-" + Math.floor(100000 + Math.random() * 900000);
  }

  // Set resolved time automatically
  if (
    this.isModified("status") &&
    this.status === "Resolved" &&
    !this.resolvedAt
  ) {
    this.resolvedAt = new Date();
  }
});

const Complaint = mongoose.model("Complaint", complaintSchema);

export default Complaint;