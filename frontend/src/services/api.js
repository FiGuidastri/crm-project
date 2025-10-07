import axios from 'axios';

// Configuração base do Axios
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para adicionar token em todas as requisições
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Token ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para tratar erros de resposta
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token inválido ou expirado
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Funções de autenticação
export const authAPI = {
  login: (credentials) => api.post('/auth/login/', credentials),
  register: (userData) => api.post('/auth/register/', userData),
  logout: () => api.post('/auth/logout/'),
  getProfile: () => api.get('/auth/profile/'),
};

// Funções para clientes
export const clientesAPI = {
  getAll: (params) => api.get('/clientes/', { params }),
  getById: (id) => api.get(`/clientes/${id}/`),
  create: (data) => api.post('/clientes/', data),
  update: (id, data) => api.put(`/clientes/${id}/`, data),
  partialUpdate: (id, data) => api.patch(`/clientes/${id}/`, data),
  delete: (id) => api.delete(`/clientes/${id}/`),
  uploadPlanilha: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post('/clientes/upload-planilha/', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
};

// Funções para ações
export const acoesAPI = {
  getAll: (params) => api.get('/acoes/', { params }),
  getById: (id) => api.get(`/acoes/${id}/`),
  create: (data) => api.post('/acoes/', data),
  update: (id, data) => api.put(`/acoes/${id}/`, data),
  delete: (id) => api.delete(`/acoes/${id}/`),
};

export default api;
