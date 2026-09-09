import axios from "axios";

const defaultBaseUrl = import.meta.env.DEV
  ? (import.meta.env.VITE_API_BASE_URL || "http://localhost:3000")
  : "";

const api = axios.create({
  baseURL: defaultBaseUrl,
  withCredentials: true,
  timeout: 15000,
});

export default api;

