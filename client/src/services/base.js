import axios from "axios";
import { startLoading, stopLoading } from "../context/LoadingContext";
import { showError } from "../utils/showToast";

// Detect environment
const BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// Create axios instance
const API = axios.create({
  baseURL: BASE_URL,
  withCredentials: false,
});

// Attach token automatically
API.interceptors.request.use(
  (config) => {
    try {
      startLoading();
    } catch (error) {
      console.error("Failed to start loading:", error);
    }

    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    try {
      stopLoading();
    } catch (err) {
      console.error("Failed to stop loading:", err);
    }
    return Promise.reject(error);
  }
);

// Global response error handling
API.interceptors.response.use(
  (response) => {
    try {
      stopLoading();
    } catch (error) {
      console.error("Failed to stop loading:", error);
    }
    return response;
  },
  (error) => {
    try {
      stopLoading();
    } catch (err) {
      console.error("Failed to stop loading:", err);
    }
    try {
      showError("Something went wrong");
    } catch (toastErr) {
      console.error("Failed to show toast:", toastErr);
    }
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/";
    }
    return Promise.reject(error);
  }
);

export default API;