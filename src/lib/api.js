import axios from "axios";

export const API_URL = process.env.NEXT_PUBLIC_API_URL || "";

export const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("token");
      if (token && !config.headers.Authorization) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (typeof window !== "undefined" && error.response?.status === 401) {
      const pathname = window.location.pathname;
      // Do not clear or redirect on public login/verification routes
      if (
        !pathname.startsWith("/login") &&
        !pathname.startsWith("/verify-email") &&
        !pathname.startsWith("/onboarding")
      ) {
        // Dispatch custom auth-change event so UI updates immediately
        window.dispatchEvent(new Event("auth-change"));
      }
    }
    return Promise.reject(error);
  }
);

export default API_URL;
