"use client";
import axios from "axios";
import { toast } from "react-hot-toast";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "https://mohafizbackend-production-81ea.up.railway.app/api";

export async function apiRequest(endpoint, { method = "POST", data = {}, headers = {}, includeAuth = false, formData = false, successMessage = null } = {}) {
  try {
    const finalHeaders = { ...headers };
    if (!formData) finalHeaders["Content-Type"] = "application/json";

    if (includeAuth && typeof window !== "undefined") {
      const token = localStorage.getItem("authToken"); // <- consistent key
      if (token) finalHeaders["Authorization"] = `Bearer ${token}`;
    }

    const config = {
      url: `${BASE_URL}${endpoint.startsWith("/") ? endpoint : "/" + endpoint}`,
      method,
      headers: finalHeaders,
      data: formData ? data : JSON.stringify(data),
      timeout: 10000,
    };

    const response = await axios(config);

    if (typeof window !== "undefined" && (successMessage || response.data?.message)) {
      toast.success(successMessage || response.data.message);
    }

    return response.data;
  } catch (error) {
    console.error("API Request Error:", error);
    const errorMessage = error?.response?.data?.message || error?.message || "Something went wrong";
    if (typeof window !== "undefined") toast.error(errorMessage);
    throw error;
  }
}
