import axios from 'axios';

const BASE_URL = 'http://localhost:8000';

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auto-logout on 401
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// ─── Auth ────────────────────────────────────────────────
export const authAPI = {
  signup: (data) => api.post('/signup', data),
  login: (data) => api.post('/login', data),
};

// ─── Chat ────────────────────────────────────────────────
export const chatAPI = {
  send: (message) => api.post('/chat/send', { message }),
  history: () => api.get('/chat/history'),
};

// ─── Tasks ───────────────────────────────────────────────
export const tasksAPI = {
  list: () => api.get('/tasks/'),
  add: (title) => api.post(`/tasks/add?title=${encodeURIComponent(title)}`),
  complete: (id) => api.put(`/tasks/complete/${id}`),
  summary: () => api.get('/tasks/summary'),
};

export default api;
