import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/';

const api = axios.create({
  baseURL: API_URL,
});

// Request interceptor — attach Bearer token
api.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem('auth-token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
export { API_URL };
