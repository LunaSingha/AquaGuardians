import axios from 'axios';

// API Base URL
const API_URL = 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ========================================
// AUTH API
// ========================================
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },
  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }
};

// ========================================
// REPORTS API
// ========================================
export const reportsAPI = {
  submit: (reportData) => api.post('/reports/submit', reportData),
  getAll: (filters) => api.get('/reports', { params: filters }),
  getById: (id) => api.get(`/reports/${id}`),
  getMyReports: () => api.get('/reports/my-reports'),
  update: (id, data) => api.put(`/reports/${id}`, data),
  delete: (id) => api.delete(`/reports/${id}`)
};

// ========================================
// ALERTS API
// ========================================
export const alertsAPI = {
  getActive: () => api.get('/alerts/active'),
  getAll: () => api.get('/alerts'),
  getById: (id) => api.get(`/alerts/${id}`),
  markAsRead: (id) => api.put(`/alerts/${id}/read`),
  dismiss: (id) => api.delete(`/alerts/${id}`)
};

// ========================================
// ANALYTICS API
// ========================================
export const analyticsAPI = {
  getDashboard: () => api.get('/analytics/dashboard'),
  getTrends: (period) => api.get('/analytics/trends', { params: { period } }),
  getStats: () => api.get('/analytics/stats'),
  getRiskMap: () => api.get('/analytics/risk-map')
};

// ========================================
// PREDICTIONS API
// ========================================
export const predictionsAPI = {
  predict: (data) => api.post('/predict', data),
  getHistory: () => api.get('/predictions/history')
};

// Default export
export default api;