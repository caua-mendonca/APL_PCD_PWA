import { apiClient, ApiResponse } from './api';

// Tipos para candidatos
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
  confirm_email: string;
  password: string;
  confirm_password: string;
  phone: string;
  cpf: string;
  birth_date: Date;
  motor_disability: boolean;
  hearing_disability: boolean;
  visual_disability: boolean;
  sub_type: string;
  barrier: string;
  accessibility: string;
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

// Serviço refatorado de candidatos
export class CandidatesService {
  private readonly basePath = '/candidatos';

  // Criar candidato
  async createCandidato(data: CandidatoCreateRequest): Promise<ApiResponse> {
    return await apiClient.post(`${this.basePath}/create`, data);
  }

  // Listar todos os candidatos
  async getAllCandidatos(): Promise<Candidato[]> {
    try {
      const response = await apiClient.get<Candidato[]>(`${this.basePath}/get`);
      return this.extractData(response);
    } catch (error) {
      console.error('Erro ao buscar candidatos:', error);
      throw error;
    }
  }

  // Buscar candidato por ID
  async getCandidatoById(id: string): Promise<Candidato> {
    try {
      const response = await apiClient.get<Candidato>(`${this.basePath}/get/${id}`);
      return this.extractData(response);
    } catch (error) {
      console.error('Erro ao buscar candidato por ID:', error);
      throw error;
    }
  }

  // Atualizar candidato
  async updateCandidato(id: string, data: CandidatoUpdateRequest): Promise<ApiResponse> {
    return await apiClient.put(`${this.basePath}/update/${id}`, data);
  }

  // Deletar candidato
  async deleteCandidato(id: string): Promise<ApiResponse> {
    return await apiClient.delete(`${this.basePath}/delete/${id}`);
  }

  // Candidatar-se a vaga
  async candidatarVaga(candidatoId: string, data: CandidaturaRequest): Promise<ApiResponse> {
    return await apiClient.post(`${this.basePath}/candidatar/${candidatoId}`, data);
  }

  // Funções específicas conforme solicitado
  async getCandidate(): Promise<Candidato[]> {
    try {
      const response = await apiClient.get<Candidato[]>('/get/canditado');
      return this.extractData(response);
    } catch (error) {
      console.error('Erro ao buscar candidatos:', error);
      throw error;
    }
  }

  async postCandidate(data: CandidatoCreateRequest): Promise<ApiResponse> {
    try {
      return await apiClient.post('/create/candidato', data);
    } catch (error) {
      console.error('Erro ao criar candidato:', error);
      throw error;
    }
  }

  // Método auxiliar para extrair dados da resposta
  private extractData<T>(response: ApiResponse<T>): T {
    if (Array.isArray(response.data)) {
      return response.data;
    }
    if (response.data && typeof response.data === 'object') {
      return response.data;
    }
    // Verificar se response.data tem propriedades message ou data
    if (response.data && typeof response.data === 'object' && 'message' in response.data) {
      const dataWithMessage = response.data as { message: unknown };
      if (Array.isArray(dataWithMessage.message)) {
        return dataWithMessage.message as T;
      }
    }
    if (response.data && typeof response.data === 'object' && 'data' in response.data) {
      const dataWithData = response.data as { data: unknown };
      if (Array.isArray(dataWithData.data)) {
        return dataWithData.data as T;
      }
    }
    console.warn('Estrutura de resposta inesperada:', response);
    return response.data;
  }
}

// Instância singleton
export const candidatesService = new CandidatesService();
