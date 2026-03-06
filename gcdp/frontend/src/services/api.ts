import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api/v1';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor to handle errors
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

export default api;

// Auth API
export const authAPI = {
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),
  register: (data: any) =>
    api.post('/auth/register', data),
  logout: () =>
    api.post('/auth/logout'),
  getMe: () =>
    api.get('/users/me'),
};

// Curriculum API
export const curriculumAPI = {
  getAll: (params?: any) =>
    api.get('/curricula', { params }),
  getOne: (slug: string) =>
    api.get(`/curricula/${slug}`),
  create: (data: any) =>
    api.post('/curricula', data),
  update: (id: string, data: any) =>
    api.put(`/curricula/${id}`, data),
};

// Category API
export const categoryAPI = {
  getAll: (params?: any) =>
    api.get('/categories', { params }),
  getOne: (slug: string) =>
    api.get(`/categories/${slug}`),
};

// Comment API
export const commentAPI = {
  getByCurriculum: (curriculumId: string) =>
    api.get(`/comments/curriculum/${curriculumId}`),
  add: (curriculumId: string, content: string) =>
    api.post(`/comments/curriculum/${curriculumId}`, { content }),
  reply: (commentId: string, content: string) =>
    api.post(`/comments/${commentId}/reply`, { content }),
  approve: (id: string) =>
    api.post(`/comments/${id}/approve`),
};

// Admin API
export const adminAPI = {
  getStats: () =>
    api.get('/admin/stats'),
  getUsers: () =>
    api.get('/admin/users'),
  updateUserRole: (id: string, role: string) =>
    api.put(`/admin/users/${id}/role`, { role }),
  getPendingComments: () =>
    api.get('/admin/comments/pending'),
};
