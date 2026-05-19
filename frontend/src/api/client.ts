import axios from 'axios';

const envUrl = import.meta.env.VITE_API_URL;
const isBrowser = typeof window !== 'undefined';
const hostname = isBrowser ? window.location.hostname : 'localhost';
const protocol = isBrowser ? window.location.protocol : 'http:';
const defaultBaseUrl = `${protocol}//${hostname}:8000`;
const isLocalEnvUrl = !!envUrl && /localhost|127\.0\.0\.1/.test(envUrl);
const shouldUseEnv =
  !!envUrl &&
  (!isBrowser || hostname === 'localhost' || hostname === '127.0.0.1' || !isLocalEnvUrl);
const BASE_URL = shouldUseEnv ? envUrl : defaultBaseUrl;

export const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('pawcare_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (r) => r,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('pawcare_token');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// Auth
export const authApi = {
  register: (email: string, password: string, full_name?: string) =>
    api.post('/api/auth/register', { email, password, full_name }),
  login: (email: string, password: string) => {
    const form = new FormData();
    form.append('username', email);
    form.append('password', password);
    return api.post('/api/auth/login', form, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  me: () => api.get('/api/auth/me'),
};

// Pets
export const petsApi = {
  list: () => api.get('/api/pets'),
  create: (data: object) => api.post('/api/pets', data),
  update: (id: string, data: object) => api.patch(`/api/pets/${id}`, data),
  delete: (id: string) => api.delete(`/api/pets/${id}`),
  breedRisks: (id: string) => api.get(`/api/pets/${id}/breed-risks`),
  breeds: () => api.get('/api/pets/breeds'),
};

// Logs
export const logsApi = {
  list: (petId: string, days = 30) =>
    api.get(`/api/pets/${petId}/logs?days=${days}`),
  create: (petId: string, data: object) =>
    api.post(`/api/pets/${petId}/logs`, data),
  summary: (petId: string) =>
    api.get(`/api/pets/${petId}/logs/summary`),
};
