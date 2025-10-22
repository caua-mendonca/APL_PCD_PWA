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

// Classe principal do cliente API usando fetch
export class ApiClient {
  private requestCount = 0;
  private lastReset = Date.now();

  constructor() {
    // Não precisa de setup inicial com fetch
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

  private getAuthHeaders(): Record<string, string> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'X-Requested-With': 'XMLHttpRequest'
    };

    const token = localStorage.getItem('authToken');
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    return headers;
  }

  private async handleResponse<T>(response: Response): Promise<ApiResponse<T>> {
    if (!response.ok) {
      if (response.status === 401 || response.status === 403) {
        this.clearAuthData();
        window.location.href = '/login';
      } else if (response.status === 429) {
        console.warn('Rate limit excedido. Aguarde antes de fazer novas requisições.');
      }
      
      const errorData = await response.json().catch(() => ({}));
      throw new ApiError({
        message: errorData.message || response.statusText || 'Erro desconhecido',
        status: response.status,
        code: response.status.toString()
      });
    }

    const data = await response.json();
    return {
      data,
      message: data?.message,
      status: data?.status,
      success: data?.success ?? true
    };
  }

  private clearAuthData(): void {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
  }

  // Métodos HTTP usando fetch
  async get<T = unknown>(url: string, config?: RequestInit): Promise<ApiResponse<T>> {
    this.checkRateLimit(url);
    
    const response = await fetch(`${API_CONFIG.BASE_URL}${url}`, {
      method: 'GET',
      headers: this.getAuthHeaders(),
      ...config
    });

    return this.handleResponse<T>(response);
  }

  async post<T = unknown>(url: string, data?: unknown, config?: RequestInit): Promise<ApiResponse<T>> {
    this.checkRateLimit(url);
    
    const response = await fetch(`${API_CONFIG.BASE_URL}${url}`, {
      method: 'POST',
      headers: this.getAuthHeaders(),
      body: data ? JSON.stringify(data) : undefined,
      ...config
    });

    return this.handleResponse<T>(response);
  }

  async put<T = unknown>(url: string, data?: unknown, config?: RequestInit): Promise<ApiResponse<T>> {
    this.checkRateLimit(url);
    
    const response = await fetch(`${API_CONFIG.BASE_URL}${url}`, {
      method: 'PUT',
      headers: this.getAuthHeaders(),
      body: data ? JSON.stringify(data) : undefined,
      ...config
    });

    return this.handleResponse<T>(response);
  }

  async delete<T = unknown>(url: string, config?: RequestInit): Promise<ApiResponse<T>> {
    this.checkRateLimit(url);
    
    const response = await fetch(`${API_CONFIG.BASE_URL}${url}`, {
      method: 'DELETE',
      headers: this.getAuthHeaders(),
      ...config
    });

    return this.handleResponse<T>(response);
  }
}

// Instância singleton
export const apiClient = new ApiClient();
