import axios from "axios";

const API = axios.create({
  baseURL: "https://ai-powered-grievance-management.onrender.com/api",
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export const submitComplaint = (formData) => {
  return API.post("/complaints/submit", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};