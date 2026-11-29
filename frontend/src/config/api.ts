
const rawApiBaseUrl =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8001";

export const API_BASE_URL = rawApiBaseUrl.replace(/\/+$/, "");

export const API_ENDPOINTS = {
  health: `${API_BASE_URL}/health`,
  airQuality: `${API_BASE_URL}/api/air-quality/`,
} as const;
