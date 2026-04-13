import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 30000,
});

// Response interceptor — unwrap errors cleanly
api.interceptors.response.use(
  (res) => res,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      'Something went wrong';
    return Promise.reject(new Error(message));
  }
);

export default api;

// ── Auth ──────────────────────────────────────────────────────
export const authApi = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (name, email, password) => api.post('/auth/register', { name, email, password }),
  me: () => api.get('/auth/me'),
};

// ── Resume ────────────────────────────────────────────────────
export const resumeApi = {
  upload: (formData, onUploadProgress) =>
    api.post('/resume/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      onUploadProgress,
    }),
  getLatest: () => api.get('/resume/latest'),
  getAll: (userId) => api.get(`/resume/${userId}`),
};

// ── Skill Gap ─────────────────────────────────────────────────
export const skillGapApi = {
  analyze: (jobDescription, skills) =>
    api.post('/skill-gap/analyze', { jobDescription, skills }),
};

// ── Jobs ──────────────────────────────────────────────────────
export const jobsApi = {
  create: (data) => api.post('/jobs', data),
  getAll: (params) => api.get('/jobs', { params }),
  update: (id, data) => api.put(`/jobs/${id}`, data),
  delete: (id) => api.delete(`/jobs/${id}`),
};

// ── Dashboard ─────────────────────────────────────────────────
export const dashboardApi = {
  get: () => api.get('/dashboard'),
};
