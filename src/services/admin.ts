import { apiClient } from './api';

// Tipos para administração
export interface Barreira {
  id: string;
  nome: string;
  descricao: string;
}

export interface Acessibilidade {
  id: string;
  nome: string;
  descricao: string;
}

export interface Subtipo {
  id: string;
  nome: string;
  descricao: string;
}

export interface BarreiraCreateRequest {
  nome: string;
  descricao: string;
}

export interface AcessibilidadeCreateRequest {
  nome: string;
  descricao: string;
}

export interface SubtipoCreateRequest {
  nome: string;
  descricao: string;
}

// Serviços administrativos
export const adminService = {
  // Criar barreira
  createBarreira: async (data: BarreiraCreateRequest): Promise<{ message: string }> => {
    const response = await apiClient.post<{ message: string }>('/adm/create/barreira', data);
    return response.data;
  },

  // Criar acessibilidade
  createAcessibilidade: async (data: AcessibilidadeCreateRequest): Promise<{ message: string }> => {
    const response = await apiClient.post<{ message: string }>('/adm/create/acessibilidade', data);
    return response.data;
  },

  // Criar subtipo
  createSubtipo: async (data: SubtipoCreateRequest): Promise<{ message: string }> => {
    const response = await apiClient.post<{ message: string }>('/adm/create/subtipo', data);
    return response.data;
  },

  // Listar barreiras
  getBarreiras: async (): Promise<Barreira[]> => {
    try {
      const response = await apiClient.get<Barreira[] | { message: Barreira[] }>('/adm/get/barreiras');
      const data = response.data;
      if (Array.isArray(data)) {
        return data;
      }
      if (data && typeof data === 'object' && 'message' in data && Array.isArray(data.message)) {
        return data.message;
      }
      return [];
    } catch (error) {
      console.error('Erro ao buscar barreiras:', error);
      throw error;
    }
  },

  // Listar acessibilidades
  getAcessibilidades: async (): Promise<Acessibilidade[]> => {
    try {
      const response = await apiClient.get<Acessibilidade[] | { message: Acessibilidade[] }>('/adm/get/acessibilidades');
      const data = response.data;
      if (Array.isArray(data)) {
        return data;
      }
      if (data && typeof data === 'object' && 'message' in data && Array.isArray(data.message)) {
        return data.message;
      }
      return [];
    } catch (error) {
      console.error('Erro ao buscar acessibilidades:', error);
      throw error;
    }
  },

  // Listar subtipos
  getSubtipos: async (): Promise<Subtipo[]> => {
    try {
      const response = await apiClient.get<Subtipo[] | { message: Subtipo[] }>('/adm/get/subtipos');
      const data = response.data;
      if (Array.isArray(data)) {
        return data;
      }
      if (data && typeof data === 'object' && 'message' in data && Array.isArray(data.message)) {
        return data.message;
      }
      return [];
    } catch (error) {
      console.error('Erro ao buscar subtipos:', error);
      throw error;
    }
  }
};
