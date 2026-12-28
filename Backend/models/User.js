import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    // Basic Information
    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    phone: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },

    // User Role
    role: {
      type: String,
      enum: ["citizen", "officer", "admin"],
      default: "citizen",
    },

    // Officer/Admin Information
    department: {
      type: String,
      default: "",
    },

    designation: {
      type: String,
      default: "",
    },

    employeeId: {
      type: String,
      default: "",
    },

    // Profile
    profileImage: {
      type: String,
      default: "",
    },

    address: {
      type: String,
      default: "",
    },

    // Preferences
    preferences: {
      complaintNotifications: {
        type: Boolean,
        default: true,
      },

      emailAlerts: {
        type: Boolean,
        default: true,
      },

      smsAlerts: {
        type: Boolean,
        default: false,
      },

      language: {
        type: String,
        default: "English",
      },
    },

    // Account Status
    isVerified: {
      type: Boolean,
      default: false,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const User = mongoose.model("User", userSchema);

export default User;