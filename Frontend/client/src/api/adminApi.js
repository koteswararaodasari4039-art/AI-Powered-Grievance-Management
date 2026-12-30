import axios from "axios";

const API = axios.create({
  baseURL: "https://ai-powered-grievance-management.onrender.com/api/admin",
});

// Attach JWT Token
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");

  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }

  return req;
});

// Dashboard
export const getDashboardStats = () =>
  API.get("/dashboard");

// Complaints
export const getAllComplaints = () =>
  API.get("/complaints");

export const assignComplaint = (complaintId, officerData) => {
  const payload =
    typeof officerData === "object" && officerData !== null && officerData.officerId
      ? officerData
      : { officerId: officerData };
  return API.put(`/assign/${complaintId}`, payload);
};

// Officers
export const getAllOfficers = () =>
  API.get("/officers");

// Citizens
export const getAllCitizens = () =>
  API.get("/citizens");

// Analytics
export const getAnalytics = () =>
  API.get("/analytics");