import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import AuthLayout from "../layouts/AuthLayout";
import AdminLayout from "../layouts/AdminLayout";
import DashboardLayout from "../layouts/DashboardLayout";
import OfficerLayout from "../layouts/OfficerLayout";

import ProtectedRoute from "./ProtectedRoute";

import Home from "../pages/Home/Home";
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";
import About from "../pages/About/About";
import Contact from "../pages/Contact/Contact";

import Dashboard from "../pages/Citizen/Dashboard";
import SubmitComplaint from "../pages/Citizen/SubmitComplaint";
import ComplaintHistory from "../pages/Citizen/ComplaintHistory";
import ComplaintDetails from "../pages/Citizen/ComplaintDetails";
import Profile from "../pages/Citizen/Profile";
import Notifications from "../pages/Citizen/Notifications";
import AIAssistant from "../pages/Citizen/AIAssistant";
import TrackComplaint from "../pages/Citizen/TrackComplaint";

import OfficerDashboard from "../pages/Officer/OfficerDashboard";
import Reports from "../pages/Officer/Reports";
import AssignedComplaints from "../pages/Officer/AssignedComplaints";
import OfficerComplaintDetails from "../pages/Officer/OfficerComplaintDetails";

import AdminDashboard from "../pages/Admin/AdminDashboard";
import AdminComplaints from "../pages/Admin/AdminComplaints";
import AdminComplaintDetails from "../pages/Admin/AdminComplaintDetails";
import Officers from "../pages/Admin/Officers";
import Citizens from "../pages/Admin/Citizens";
import AdminAnalytics from "../pages/Admin/AdminAnalytics";
import Settings from "../pages/Admin/Settings";
import AdminNotifications from "../pages/common/AdminNotifications";

import Unauthorized from "../pages/common/Unauthorized";
import NotFound from "../pages/NotFound/NotFound";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* ================= Main Website ================= */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/track" element={<TrackComplaint />} />
        </Route>

        {/* ================= Authentication ================= */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        {/* ================= Citizen Portal ================= */}
        <Route element={<DashboardLayout />}>
          <Route
            path="/citizen/dashboard"
            element={
              <ProtectedRoute allowedRoles={["citizen"]}>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/submit-complaint"
            element={
              <ProtectedRoute allowedRoles={["citizen"]}>
                <SubmitComplaint />
              </ProtectedRoute>
            }
          />

          <Route
            path="/complaint-history"
            element={
              <ProtectedRoute allowedRoles={["citizen"]}>
                <ComplaintHistory />
              </ProtectedRoute>
            }
          />

          <Route
            path="/complaint/:id"
            element={
              <ProtectedRoute allowedRoles={["citizen"]}>
                <ComplaintDetails />
              </ProtectedRoute>
            }
          />

          <Route
            path="/track-complaint"
            element={
              <ProtectedRoute allowedRoles={["citizen"]}>
                <TrackComplaint />
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <ProtectedRoute allowedRoles={["citizen"]}>
                <Profile />
              </ProtectedRoute>
            }
          />

          <Route
            path="/notifications"
            element={
              <ProtectedRoute allowedRoles={["citizen"]}>
                <Notifications />
              </ProtectedRoute>
            }
          />

          <Route
            path="/assistant"
            element={
              <ProtectedRoute allowedRoles={["citizen"]}>
                <AIAssistant />
              </ProtectedRoute>
            }
          />
        </Route>

        {/* ================= Officer Portal ================= */}
        <Route
          element={
            <ProtectedRoute allowedRoles={["officer"]}>
              <OfficerLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/officer/dashboard" element={<OfficerDashboard />} />
          <Route path="/officer/profile" element={<Profile />} />
          <Route path="/officer/assigned" element={<AssignedComplaints />} />
          <Route path="/officer/reports" element={<Reports />} />
          <Route
            path="/officer/complaint/:complaintId"
            element={<OfficerComplaintDetails />}
          />
        </Route>

        {/* ================= Admin Portal ================= */}
        <Route
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/complaints" element={<AdminComplaints />} />
          <Route
            path="/admin/complaints/:complaintId"
            element={<AdminComplaintDetails />}
          />
          <Route path="/admin/officers" element={<Officers />} />
          <Route path="/admin/citizens" element={<Citizens />} />
          <Route path="/admin/analytics" element={<AdminAnalytics />} />
          <Route path="/admin/settings" element={<Settings />} />
          <Route path="/admin/notifications" element={<AdminNotifications />} />
        </Route>

        {/* ================= Common & Error Routes ================= */}
        <Route path="/unauthorized" element={<Unauthorized />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;