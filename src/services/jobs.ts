import { apiClient } from './api';

// Tipos para vagas
export interface Vaga {
  id: string;
  data_inicio: string;
  data_fim: string;
  status: boolean;
  titulo: string;
  descricao: string;
  salario: number;
  localidade: string;
  acessibilidade: string;
  id_empresa?: string;
  status_inscricao?: string;
}

export interface VagaCreateRequest {
  data_fim: string;
  titulo: string;
  descricao: string;
  salario: number;
  localidade: string;
  acessibilidade: string;
}

export interface VagaUpdateRequest {
  titulo?: string;
  descricao?: string;
  salario?: number;
  localidade?: string;
  acessibilidade?: string;
  data_fim?: string;
}

// Serviços de vagas
export const jobsService = {
  // Criar vaga (requer autenticação de empresa)
  createVaga: async (empresaId: string, data: VagaCreateRequest): Promise<{ message: string }> => {
    const response = await apiClient.post(`/create/vaga/${empresaId}`, data);
    return response.data;
  },

  // Listar todas as vagas (requer autenticação de empresa)
  getAllVagas: async (): Promise<Vaga[]> => {
    try {
      const response = await apiClient.get('/getVagas');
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
      console.warn('Estrutura de resposta inesperada para getVagas:', response.data);
      return [];
    } catch (error) {
      console.error('Erro ao buscar vagas:', error);
      throw error;
    }
  },

  // Buscar vaga por ID (requer autenticação de empresa)
  getVagaById: async (id: string): Promise<Vaga> => {
    try {
      const response = await apiClient.get(`/getVagasById/${id}`);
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
      throw new Error('Estrutura de resposta inesperada para getVagaById');
    } catch (error) {
      console.error('Erro ao buscar vaga por ID:', error);
      throw error;
    }
  },

  // Atualizar vaga (requer autenticação de empresa)
  updateVaga: async (id: string, data: VagaUpdateRequest): Promise<{ message: string }> => {
    const response = await apiClient.put(`/updateVaga/${id}`, data);
    return response.data;
  },

  // Deletar vaga (requer autenticação de empresa)
  deleteVaga: async (id: string): Promise<{ message: string }> => {
    const response = await apiClient.delete(`/deleteVaga/${id}`);
    return response.data;
  },

  // Listar vagas do candidato (requer autenticação de candidato)
  getVagasByCandidato: async (candidatoId: string): Promise<Vaga[]> => {
    try {
      const response = await apiClient.get(`/getVagasByCandidato/${candidatoId}`);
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
      console.warn('Estrutura de resposta inesperada para getVagasByCandidato:', response.data);
      return [];
    } catch (error) {
      console.error('Erro ao buscar vagas do candidato:', error);
      throw error;
    }
  },

  // Registrar candidatura em vaga
  registerVaga: async (vagaId: string, candidatoId: string): Promise<{ message: string }> => {
    const response = await apiClient.post(`/register/vaga/${vagaId}`, { candidato_id: candidatoId });
    return response.data;
  }
};
