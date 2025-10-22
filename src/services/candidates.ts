import api from './api';

// Tipos para candidatos conforme documentação
export interface Candidato {
  id: string;
  name: string;
  email: string;
  telefone: string;
  cpf: string;
  data_nascimento: string;
  def_motora: boolean;
  def_auditiva: boolean;
  def_visual: boolean;
  status: boolean;
}

export interface CandidatoCreateRequest {
  name: string;
  email: string;
  confirme_email: string;
  senha: string;
  confirme_senha: string;
  telefone: string;
  cpf: string;
  data_nascimento: string;
  def_motora: boolean;
  def_auditiva: boolean;
  def_visual: boolean;
  sub_tipo?: string;
  barreira?: string;
  acessbilidade?: string;
}

export interface CandidatoUpdateRequest {
  name?: string;
  email?: string;
  telefone?: string;
  def_motora?: boolean;
  def_auditiva?: boolean;
  def_visual?: boolean;
}

export interface CandidaturaRequest {
  id_vaga: string;
}

// Serviços de candidatos conforme documentação
export const candidatesService = {
  // Criar candidato (não requer autenticação)
  createCandidato: async (data: CandidatoCreateRequest): Promise<{ message: string }> => {
    const response = await api.post('/createCanditado', data);
    return response.data;
  },

  // Listar todos os candidatos (requer autenticação de candidato)
  getAllCandidatos: async (): Promise<Candidato[]> => {
    try {
      const response = await api.get('/getCanditado');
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
      console.warn('Estrutura de resposta inesperada para getCanditado:', response.data);
      return [];
    } catch (error) {
      console.error('Erro ao buscar candidatos:', error);
      throw error;
    }
  },

  // Buscar candidato por ID (requer autenticação de candidato)
  getCandidatoById: async (id: string): Promise<Candidato> => {
    try {
      const response = await api.get(`/getCanditadoById/${id}`);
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
      throw new Error('Estrutura de resposta inesperada para getCandidatoById');
    } catch (error) {
      console.error('Erro ao buscar candidato por ID:', error);
      throw error;
    }
  },

  // Atualizar candidato (requer autenticação de candidato)
  updateCandidato: async (id: string, data: CandidatoUpdateRequest): Promise<{ status: string; result: string }> => {
    const response = await api.put(`/updateCanditado/${id}`, data);
    return response.data;
  },

  // Deletar candidato (requer autenticação de candidato)
  deleteCandidato: async (id: string): Promise<{ message: string }> => {
    const response = await api.delete(`/deleteCanditado/${id}`);
    return response.data;
  },

  // Candidatar-se a vaga (requer autenticação de candidato)
  candidatarVaga: async (candidatoId: string, data: CandidaturaRequest): Promise<{ message: string }> => {
    const response = await api.post(`/registerVaga/${candidatoId}`, data);
    return response.data;
  }
};