// Configuração da API
export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
  TIMEOUT: 10000,
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY: 1000,
  RATE_LIMIT: {
    GENERAL: 100, // 100 requisições por 15 minutos
    LOGIN: 5, // 5 tentativas por 15 minutos
    WINDOW: 15 * 60 * 1000 // 15 minutos em ms
  }
};

// Configuração de ambiente
export const ENV_CONFIG = {
  IS_DEVELOPMENT: import.meta.env.DEV,
  IS_PRODUCTION: import.meta.env.PROD,
  API_URL: API_CONFIG.BASE_URL,
};
