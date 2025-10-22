import axios, { AxiosInstance, AxiosResponse, AxiosError, InternalAxiosRequestConfig } from 'axios';
import { API_CONFIG } from '@/config/api';

// Tipos para respostas da API
export interface ApiResponse<T = unknown> {
  data: T;
  message?: string;
  status?: string;
  success?: boolean;
}

export interface ApiError {
  message: string;
  status?: number;
  code?: string;
}

// Classe principal do cliente API
export class ApiClient {
  private client: AxiosInstance;
  private requestCount = 0;
  private lastReset = Date.now();

  constructor() {
    this.client = axios.create({
      baseURL: API_CONFIG.BASE_URL,
      headers: {
        'Content-Type': 'application/json',
        'X-Requested-With': 'XMLHttpRequest'
      },
      timeout: API_CONFIG.TIMEOUT
    });

    this.setupInterceptors();
  }

  private setupInterceptors(): void {
    // Interceptor de requisição
    this.client.interceptors.request.use(
      (config) => {
        this.checkRateLimit(config.url || '');
        this.addAuthToken(config);
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Interceptor de resposta
    this.client.interceptors.response.use(
      (response: AxiosResponse) => response,
      (error: AxiosError) => this.handleResponseError(error)
    );
  }

  private checkRateLimit(url: string): void {
    // Não aplicar rate limit para rotas de debug/teste
    if (url.includes('/debug') || url.includes('/test') || url.includes('/health')) {
      return;
    }
    
    const now = Date.now();
    if (now - this.lastReset > API_CONFIG.RATE_LIMIT.WINDOW) {
      this.requestCount = 0;
      this.lastReset = now;
    }
    
    if (this.requestCount >= API_CONFIG.RATE_LIMIT.GENERAL) {
      throw new Error('Rate limit excedido. Tente novamente em alguns minutos.');
    }
    
    this.requestCount++;
  }

  private addAuthToken(config: InternalAxiosRequestConfig): void {
    const token = localStorage.getItem('authToken');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }

  private handleResponseError(error: AxiosError): Promise<never> {
    if (error.response?.status === 401) {
      this.clearAuthData();
      window.location.href = '/login';
    } else if (error.response?.status === 403) {
      this.clearAuthData();
      window.location.href = '/login';
    } else if (error.response?.status === 429) {
      console.warn('Rate limit excedido. Aguarde antes de fazer novas requisições.');
    }
    
    return Promise.reject(this.formatError(error));
  }

  private clearAuthData(): void {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
  }

  private formatError(error: AxiosError): ApiError {
    const responseData = error.response?.data as { message?: string } | undefined;
    return {
      message: responseData?.message || error.message || 'Erro desconhecido',
      status: error.response?.status,
      code: error.code
    };
  }

  // Métodos HTTP
  async get<T = unknown>(url: string, config?: Record<string, unknown>): Promise<ApiResponse<T>> {
    const response = await this.client.get(url, config);
    return this.formatResponse(response);
  }

  async post<T = unknown>(url: string, data?: unknown, config?: Record<string, unknown>): Promise<ApiResponse<T>> {
    const response = await this.client.post(url, data, config);
    return this.formatResponse(response);
  }

  async put<T = unknown>(url: string, data?: unknown, config?: Record<string, unknown>): Promise<ApiResponse<T>> {
    const response = await this.client.put(url, data, config);
    return this.formatResponse(response);
  }

  async delete<T = unknown>(url: string, config?: Record<string, unknown>): Promise<ApiResponse<T>> {
    const response = await this.client.delete(url, config);
    return this.formatResponse(response);
  }

  private formatResponse<T>(response: AxiosResponse): ApiResponse<T> {
    return {
      data: response.data,
      message: response.data?.message,
      status: response.data?.status,
      success: response.data?.success ?? true
    };
  }
}

// Instância singleton
export const apiClient = new ApiClient();
