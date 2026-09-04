import axios from 'axios';

const defaultBaseUrl = import.meta.env.DEV 
  ? 'http://localhost:3000' 
  : 'https://pure-waters.onrender.com';

const api = axios.create({
<<<<<<< HEAD
  baseURL: import.meta.env.VITE_API_BASE_URL || defaultBaseUrl,
=======
  baseURL: import.meta.env.VITE_API_BASE_URL || 'https://pure-waters.onrender.com',
>>>>>>> 4859e13f51b6e1d94223e46a7920fb2b5b4ba8a6
  withCredentials: true,
  timeout: 15000,
});

export default api;
