import axios, { AxiosInstance, AxiosResponse } from 'axios';
import { API_CONFIG } from '@/config/api';

// Configuração base da API
const API_BASE_URL = API_CONFIG.BASE_URL;

// Instância do axios com configurações padrão
const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'X-Requested-With': 'XMLHttpRequest'
  },
  timeout: API_CONFIG.TIMEOUT
});

// Rate limiting simples
let requestCount = 0;
let lastReset = Date.now();

const checkRateLimit = (url: string) => {
  // Não aplicar rate limit para rotas de debug/teste
  if (url.includes('/debug') || url.includes('/test') || url.includes('/health')) {
    return;
  }
  
  const now = Date.now();
  if (now - lastReset > API_CONFIG.RATE_LIMIT.WINDOW) {
    requestCount = 0;
    lastReset = now;
  }
  
  if (requestCount >= API_CONFIG.RATE_LIMIT.GENERAL) {
    throw new Error('Rate limit excedido. Tente novamente em alguns minutos.');
  }
  
  requestCount++;
};

// Interceptor para adicionar token de autenticação e rate limiting
api.interceptors.request.use(
  (config) => {
    // Verificar rate limit apenas para rotas da API
    if (config.url && !config.url.includes('localhost:3000')) {
      checkRateLimit(config.url);
    }
    
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para tratamento de respostas
api.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  (error) => {
    // Tratamento de erros específicos
    if (error.response?.status === 401) {
      // Token expirado ou inválido
      localStorage.removeItem('authToken');
      localStorage.removeItem('userData');
      window.location.href = '/login';
    } else if (error.response?.status === 429) {
      // Rate limit excedido
      console.warn('Rate limit excedido. Aguarde antes de fazer novas requisições.');
    } else if (error.response?.status === 403) {
      // Token inválido
      localStorage.removeItem('authToken');
      localStorage.removeItem('userData');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
