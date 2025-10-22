import { apiClient } from './api';

// Tipos para eventos conforme documentação
export interface Evento {
  id: string;
  titulo: string;
  descricao: string;
  data: string;
  hora_inicio: string;
  hora_fim: string;
  id_candidato: string;
  id_calendario: string;
}

export interface EventoCreateRequest {
  titulo: string;
  descricao: string;
  data: string;
  hora_inicio: string;
  hora_fim: string;
  id_candidato: string;
}

export interface EventoResponse {
  success: boolean;
  message: string;
  data?: {
    eventoId: string;
    titulo: string;
    descricao: string;
    data: string;
    hora_inicio: string;
    hora_fim: string;
    id_candidato: string;
  };
}

export interface EventosListResponse {
  success: boolean;
  message: string;
  data: Evento[];
}

export interface EventoDeleteResponse {
  success: boolean;
  message: string;
  data: {
    eventoId: string;
  };
}

// Serviços de eventos conforme documentação
export const eventsService = {
  // Criar evento (requer autenticação de empresa)
  createEvento: async (calendarioId: string, data: EventoCreateRequest): Promise<EventoResponse> => {
    const response = await apiClient.post(`/createEvento/${calendarioId}`, data);
    return response.data;
  },

  // Listar eventos (requer autenticação de empresa)
  getEventos: async (calendarioId: string): Promise<EventosListResponse> => {
    try {
      const response = await apiClient.get(`/getEvento/${calendarioId}`);
      return response.data;
    } catch (error) {
      console.error('Erro ao buscar eventos:', error);
      throw error;
    }
  },

  // Deletar evento (requer autenticação de empresa)
  deleteEvento: async (eventoId: string): Promise<EventoDeleteResponse> => {
    const response = await apiClient.delete(`/deleteEvento/${eventoId}`);
    return response.data;
  }
};