import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000', // Your Laravel URL
  withCredentials: true, // ESSENTIAL: This sends the session cookie
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

// 1. Response Interceptor: Handle Global Errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // If Unauthorized (401) or Token Mismatch (419), force logout
    if (error.response?.status === 401 || error.response?.status === 419) {
      // We will trigger a logout event via context later
      if (window.dispatchEvent) {
         window.dispatchEvent(new Event('auth:logout'));
      }
    }
    return Promise.reject(error);
  }
);

export default api;