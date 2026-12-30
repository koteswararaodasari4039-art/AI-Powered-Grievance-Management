import axios from "axios";

const API = axios.create({
  baseURL: "https://ai-powered-grievance-management.onrender.com/api",
});

// Automatically attach JWT token
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export const getMyComplaints = () =>
  API.get("/complaints/my");

export const getComplaintById = (id) =>
  API.get(`/complaints/${id}`);

export const trackComplaintById = (id) =>
  API.get(`/complaints/track/${id}`);