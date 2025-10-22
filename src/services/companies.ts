import { apiClient, ApiResponse } from './api';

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

export interface ContratanteCreateRequest {
  trade_name: string;
  company_name: string;
  email: string;
  confirm_email: string;
  password: string;
  confirm_password: string;
  cnpj: string;
  phone: string;
  accessibility: string;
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

// Serviço refatorado de empresas
export class CompaniesService {
  private readonly basePath = '/empresas';

  // Listar todos os contratantes
  async getAllContratantes(): Promise<Contratante[]> {
    try {
      const response = await apiClient.get<Contratante[]>(`${this.basePath}/get`);
      return this.extractData(response);
    } catch (error) {
      console.error('Erro ao buscar contratantes:', error);
      throw error;
    }
  }

  // Buscar contratante por ID
  async getContratanteById(id: string): Promise<Contratante> {
    try {
      const response = await apiClient.get<Contratante>(`${this.basePath}/get/${id}`);
      return this.extractData(response);
    } catch (error) {
      console.error('Erro ao buscar contratante por ID:', error);
      throw error;
    }
  }

  // Atualizar contratante
  async updateContratante(id: string, data: ContratanteUpdateRequest): Promise<ApiResponse> {
    try {
      return await apiClient.put(`${this.basePath}/update/${id}`, data);
    } catch (error) {
      console.error('Erro ao atualizar contratante:', error);
      throw error;
    }
  }

  // Deletar contratante
  async deleteContratante(id: string): Promise<ApiResponse> {
    try {
      return await apiClient.delete(`${this.basePath}/delete/${id}`);
    } catch (error) {
      console.error('Erro ao deletar contratante:', error);
      throw error;
    }
  }

  // Listar colaboradores da empresa
  async getColaboradores(empresaId: string): Promise<Colaborador[]> {
    try {
      const response = await apiClient.get<Colaborador[]>(`${this.basePath}/colaboradores/${empresaId}`);
      return this.extractData(response);
    } catch (error) {
      console.error('Erro ao buscar colaboradores:', error);
      throw error;
    }
  }

  // Função específica conforme solicitado
  async postCompany(data: ContratanteCreateRequest): Promise<ApiResponse> {
    try {
      return await apiClient.post('/create/contratante', data);
    } catch (error) {
      console.error('Erro ao criar empresa:', error);
      throw error;
    }
  }

  // Criar colaborador
  async createColaborador(empresaId: string, data: ColaboradorCreateRequest): Promise<ApiResponse> {
    try {
      return await apiClient.post(`/create/colaborador/${empresaId}`, data);
    } catch (error) {
      console.error('Erro ao criar colaborador:', error);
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
export const companiesService = new CompaniesService();
