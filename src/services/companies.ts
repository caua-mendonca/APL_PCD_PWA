import api from './api';

// Tipos para empresas/contratantes
export interface Contratante {
  id: string;
  nome_fantasia: string;
  razao_social: string;
  email: string;
  cnpj: string;
  telefone: string;
  status: boolean;
}

export interface ContratanteUpdateRequest {
  nome_fantasia?: string;
  razao_social?: string;
  email?: string;
  telefone?: string;
  acessibilidade?: string;
}

export interface Colaborador {
  id: string;
  name: string;
  email: string;
  setor: string;
  id_empresa: string;
}

export interface ColaboradorCreateRequest {
  name: string;
  email: string;
  senha: string;
  setor: string;
}

// Serviços de empresas
export const companiesService = {
  // Listar todos os contratantes (requer autenticação de empresa)
  getAllContratantes: async (): Promise<Contratante[]> => {
    const response = await api.get('/getContratante');
    return response.data.message;
  },

  // Buscar contratante por ID (requer autenticação de empresa)
  getContratanteById: async (id: string): Promise<Contratante> => {
    const response = await api.get(`/getContratanteById/${id}`);
    return response.data;
  },

  // Atualizar contratante (requer autenticação de empresa)
  updateContratante: async (id: string, data: ContratanteUpdateRequest): Promise<{ message: string }> => {
    const response = await api.put(`/updateContratante/${id}`, data);
    return response.data;
  },

  // Deletar contratante (requer autenticação de empresa)
  deleteContratante: async (id: string): Promise<{ message: string }> => {
    const response = await api.delete(`/deleteContratante/${id}`);
    return response.data;
  },

  // Criar colaborador (requer autenticação de empresa)
  createColaborador: async (empresaId: string, data: ColaboradorCreateRequest): Promise<{ message: string }> => {
    const response = await api.post(`/createColaborador/${empresaId}`, data);
    return response.data;
  },

  // Listar colaboradores da empresa (requer autenticação de empresa)
  getColaboradores: async (empresaId: string): Promise<Colaborador[]> => {
    const response = await api.get(`/getColaborador/${empresaId}`);
    return response.data;
  }
};
