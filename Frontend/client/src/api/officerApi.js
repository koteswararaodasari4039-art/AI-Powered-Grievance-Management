import axios from "axios";

const API = axios.create({
  baseURL: "https://ai-powered-grievance-management.onrender.com/api/officer",
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");

  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }

  return req;
});

export const getDashboard = () =>
  API.get("/dashboard");

export const getOfficerDashboard = getDashboard;

export const getAssignedComplaints = () =>
  API.get("/assigned");

export const getComplaintDetails = (id) =>
  API.get(`/complaint/${id}`);

export const updateComplaint = (id, data) =>
  API.put(`/complaint/${id}`, data);

export const uploadResolution = (id, data) =>
  API.put(`/resolution-images/${id}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });