import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const apiClient = {
  // Auth endpoints (matches your backend)
  login: (credentials) => api.post('/api/v1/auth/login', credentials),
  signup: (userData) => api.post('/api/v1/auth/signup', userData),
  
  // User endpoints
  getProfile: () => api.get('/api/v1/user/profile'),
  updateProfile: (data) => api.put('/api/v1/user/profile', data),
  getPurchases: () => api.get('/api/v1/user/purchases'),
  purchaseCourse: (courseId) => api.post('/api/v1/user/purchase', { courseId }),
  
  // Course endpoints
  getCourses: () => api.get('/api/v1/courses'),
  getCourse: (id) => api.get(`/api/v1/courses/${id}`),
  getPublishedCourses: () => api.get('/api/v1/courses/published'),
  
  // Admin endpoints
  getAdminCourses: () => api.get('/api/v1/admin/courses'),
  createCourse: (data) => api.post('/api/v1/admin/courses', data),
  updateCourse: (id, data) => api.put(`/api/v1/admin/courses/${id}`, data),
  deleteCourse: (id) => api.delete(`/api/v1/admin/courses/${id}`),
};

export default api;