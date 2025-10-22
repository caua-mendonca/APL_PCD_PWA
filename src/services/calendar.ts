import { apiClient } from './api';

// Tipos para calendários conforme documentação
export interface Calendario {
  id: string;
  mes: number;
  ano: number;
  id_empresa: string;
  eventos: {
    id: string;
    titulo: string;
    data: string;
    hora_inicio: string;
    hora_fim: string;
  }[];
}

export interface CalendarioCreateResponse {
  success: boolean;
  message: string;
  data: {
    empresaId: string;
  };
}

export interface CalendarioGetResponse {
  success: boolean;
  message: string;
  data: Calendario[];
}

// Serviços de calendários conforme documentação
export const calendarService = {
  // Criar calendário (requer autenticação de empresa)
  createCalendario: async (empresaId: string): Promise<CalendarioCreateResponse> => {
    const response = await apiClient.post(`/createCalendario/${empresaId}`);
    return response.data;
  },

  // Buscar calendário (não requer autenticação)
  getCalendario: async (empresaId: string): Promise<CalendarioGetResponse> => {
    try {
      const response = await apiClient.get(`/getCalendario/${empresaId}`);
      return response.data;
    } catch (error) {
      console.error('Erro ao buscar calendário:', error);
      throw error;
    }
  }
};
