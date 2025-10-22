import { apiClient } from './api';

// Tipos para contratantes conforme documentação
export interface Contratante {
  id: string;
  nome_fantasia: string;
  razao_social: string;
  email: string;
  cnpj: string;
  telefone: string;
  status: boolean;
}

export interface ContratanteCreateRequest {
  nome_fantasia: string;
  razao_social: string;
  email: string;
  confirme_email: string;
  senha: string;
  confirme_senha: string;
  cnpj: string;
  telefone: string;
  acessibilidade: string;
}

export interface ContratanteUpdateRequest {
  nome_fantasia?: string;
  razao_social?: string;
  email?: string;
  telefone?: string;
  acessibilidade?: string;
}

export interface ColaboradorCreateRequest {
  name: string;
  email: string;
  senha: string;
  setor: string;
}

export interface Colaborador {
  id: string;
  name: string;
  email: string;
  setor: string;
  id_empresa: string;
}

// Serviços de contratantes conforme documentação
export const contractorsService = {
  // Criar contratante (não requer autenticação)
  createContratante: async (data: ContratanteCreateRequest): Promise<{ message: string }> => {
    const response = await apiClient.post('/createContratante', data);
    return response.data;
  },

  // Listar contratantes (requer autenticação de empresa)
  getAllContratantes: async (): Promise<Contratante[]> => {
    try {
      const response = await apiClient.get('/getContratante');
      // Verificar se a resposta tem a estrutura esperada
      if (Array.isArray(response.data)) {
        return response.data;
      }
      // Se a resposta tem uma propriedade 'message' com array
      if (response.data.message && Array.isArray(response.data.message)) {
        return response.data.message;
      }
      // Se a resposta tem uma propriedade 'data' com array
      if (response.data.data && Array.isArray(response.data.data)) {
        return response.data.data;
      }
      // Se não encontrou array, retornar array vazio
      console.warn('Estrutura de resposta inesperada para getContratante:', response.data);
      return [];
    } catch (error) {
      console.error('Erro ao buscar contratantes:', error);
      throw error;
    }
  },

  // Buscar contratante por ID (requer autenticação de empresa)
  getContratanteById: async (id: string): Promise<Contratante> => {
    try {
      const response = await apiClient.get(`/getContratanteById/${id}`);
      // Verificar se a resposta tem a estrutura esperada
      if (response.data && typeof response.data === 'object') {
        return response.data;
      }
      // Se a resposta tem uma propriedade 'message' com objeto
      if (response.data.message && typeof response.data.message === 'object') {
        return response.data.message;
      }
      // Se a resposta tem uma propriedade 'data' com objeto
      if (response.data.data && typeof response.data.data === 'object') {
        return response.data.data;
      }
      throw new Error('Estrutura de resposta inesperada para getContratanteById');
    } catch (error) {
      console.error('Erro ao buscar contratante por ID:', error);
      throw error;
    }
  },

  // Atualizar contratante (requer autenticação de empresa)
  updateContratante: async (id: string, data: ContratanteUpdateRequest): Promise<{ message: string }> => {
    const response = await apiClient.put(`/updateContratante/${id}`, data);
    return response.data;
  },

  // Deletar contratante (requer autenticação de empresa)
  deleteContratante: async (id: string): Promise<{ message: string }> => {
    const response = await apiClient.delete(`/deleteContratante/${id}`);
    return response.data;
  },

  // Criar colaborador (requer autenticação de empresa)
  createColaborador: async (empresaId: string, data: ColaboradorCreateRequest): Promise<{ message: string }> => {
    const response = await apiClient.post(`/createColaborador/${empresaId}`, data);
    return response.data;
  },

  // Listar colaboradores da empresa (requer autenticação de empresa)
  getColaboradores: async (empresaId: string): Promise<Colaborador[]> => {
    try {
      const response = await apiClient.get(`/getColaborador/${empresaId}`);
      // Verificar se a resposta tem a estrutura esperada
      if (Array.isArray(response.data)) {
        return response.data;
      }
      // Se a resposta tem uma propriedade 'message' com array
      if (response.data.message && Array.isArray(response.data.message)) {
        return response.data.message;
      }
      // Se a resposta tem uma propriedade 'data' com array
      if (response.data.data && Array.isArray(response.data.data)) {
        return response.data.data;
      }
      // Se não encontrou array, retornar array vazio
      console.warn('Estrutura de resposta inesperada para getColaborador:', response.data);
      return [];
    } catch (error) {
      console.error('Erro ao buscar colaboradores:', error);
      throw error;
    }
  }
};
