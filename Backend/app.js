import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import rateLimit from "express-rate-limit";

import authRoutes from "./routes/authRoutes.js";
import testRoutes from "./routes/testRoutes.js";
import complaintRoutes from "./routes/complaintRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import officerRoutes from "./routes/officerRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";
import networkRoutes from "./routes/networkRoutes.js";

dotenv.config();

const app = express();

// ================= COMPUTER NETWORKS SECURITY & RATE LIMITING ================= //

// Network Traffic Rate Limiter (Protection against DDoS and Socket Flooding)
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes window
  max: 150, // Limit each IP to 150 requests per 15 minutes
  standardHeaders: true, // Return rate limit info in `RateLimit-*` headers
  legacyHeaders: false,
  message: {
    success: false,
    message: "Network Rate Limit Exceeded: Too many HTTP requests from this IP. Please try again later.",
  },
});

// Network Security & Cache-Control Headers Middleware
app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("X-XSS-Protection", "1; mode=block");
  res.setHeader("Cache-Control", "public, max-age=300"); // 5 min client cache for static payloads
  next();
});

// Apply Rate Limiter
app.use("/api/", apiLimiter);

// General Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Static File Directory
app.use("/uploads", express.static("uploads"));

// API Route Mounts
app.use("/api/auth", authRoutes);
app.use("/api/test", testRoutes);
app.use("/api/complaints", complaintRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/officer", officerRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/users", userRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/network", networkRoutes);

// Root Health Endpoint
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "🚀 Public Grievance API & Network Server is Running Successfully",
    protocol: `HTTP/${req.httpVersion}`,
  });
});

export default app;