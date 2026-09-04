import axios from 'axios';

const defaultBaseUrl = import.meta.env.DEV 
  ? 'http://localhost:3000' 
  : 'https://pure-waters.onrender.com';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || defaultBaseUrl,
  withCredentials: true,
  timeout: 15000,
});

export default api;
