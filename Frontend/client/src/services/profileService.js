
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

export const getMyProfile = () => API.get("/users/profile");

export const updateMyProfile = (formData) =>
  API.put("/users/profile", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

export const changePassword = (data) => API.put("/users/change-password", data);

export const getPreferences = () =>
  API.get("/users/preferences");

export const updatePreferences = (data) =>
  API.put("/users/preferences", data);

export const getProfile = () =>
  API.get("/users/profile");

export const updateProfile = (data) =>
  API.put("/users/profile", data);

export const getMyComplaints = () => API.get("/complaints/my");

export const uploadProfileImage = (formData) =>
  API.put("/users/profile-image", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });