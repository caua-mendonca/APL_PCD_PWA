import { apiClient } from './api';
import { validateCandidatoData, validateEmpresaData, sanitizeString, sanitizeEmail, sanitizePhone, sanitizeCPF, sanitizeCNPJ } from '@/utils/validation';

// Tipos para autenticação
export interface LoginRequest {
  email: string;
  senha: string;
}

export interface LoginResponse {
  token: string;
  user: {
    id: string;
    name?: string;
    nome_fantasia?: string;
    email: string;
  };
}

export interface CandidatoSignupRequest {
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

export interface EmpresaSignupRequest {
  nome_fantasia: string;
  razao_social: string;
  email: string;
  confirme_email: string;
  senha: string;
  confirme_senha: string;
  cnpj: string;
  telefone: string;
  acessibilidade?: string;
}

// Serviços de autenticação
export const authService = {
  // Login de candidato
  loginCandidato: async (data: LoginRequest): Promise<LoginResponse> => {
    const response = await apiClient.post<LoginResponse>('/login/candidato', data);
    return response.data;
  },

  // Login de empresa
  loginEmpresa: async (data: LoginRequest): Promise<LoginResponse> => {
    const response = await apiClient.post<LoginResponse>('/login/empresa', data);
    return response.data;
  },

  // Login de administrador
  loginAdmin: async (data: LoginRequest): Promise<LoginResponse> => {
    const response = await apiClient.post<LoginResponse>('/login/administrador', data);
    return response.data;
  },

  // Cadastro de candidato
  createCandidato: async (data: CandidatoSignupRequest): Promise<{ message: string }> => {
    // Validar dados antes de processar
    const validation = validateCandidatoData(data);
    if (!validation.isValid) {
      throw new Error(validation.errors.join(', '));
    }

    // Sanitizar dados antes de enviar
    const sanitizedData = {
      name: sanitizeString(data.name),
      email: sanitizeEmail(data.email),
      confirme_email: sanitizeEmail(data.confirme_email),
      senha: data.senha,
      confirme_senha: data.confirme_senha,
      telefone: sanitizePhone(data.telefone),
      cpf: sanitizeCPF(data.cpf),
      data_nascimento: data.data_nascimento,
      def_motora: data.def_motora,
      def_auditiva: data.def_auditiva,
      def_visual: data.def_visual,
      sub_tipo: data.sub_tipo,
      barreira: data.barreira,
      acessbilidade: data.acessbilidade
    };

    const response = await apiClient.post<{ message: string }>('/create/candidato', sanitizedData);
    return response.data;
  },

  // Cadastro de empresa
  createEmpresa: async (data: EmpresaSignupRequest): Promise<{ message: string }> => {
    // Validar dados antes de processar
    const validation = validateEmpresaData(data);
    if (!validation.isValid) {
      throw new Error(validation.errors.join(', '));
    }

    // Sanitizar dados antes de enviar
    const sanitizedData = {
      nome_fantasia: sanitizeString(data.nome_fantasia),
      razao_social: sanitizeString(data.razao_social),
      email: sanitizeEmail(data.email),
      confirme_email: sanitizeEmail(data.confirme_email),
      senha: data.senha,
      confirme_senha: data.confirme_senha,
      cnpj: sanitizeCNPJ(data.cnpj),
      telefone: sanitizePhone(data.telefone),
      acessibilidade: data.acessibilidade
    };

    const response = await apiClient.post<{ message: string }>('/create/contratante', sanitizedData);
    return response.data;
  },

  // Logout
  logout: () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
  },

  // Verificar se está autenticado
  isAuthenticated: (): boolean => {
    return !!localStorage.getItem('authToken');
  },

  // Obter dados do usuário
  getUserData: () => {
    const userData = localStorage.getItem('userData');
    return userData ? JSON.parse(userData) : null;
  },

  // Salvar dados de autenticação
  saveAuthData: (token: string, user: unknown) => {
    localStorage.setItem('authToken', token);
    localStorage.setItem('userData', JSON.stringify(user));
  },

  // Mudar senha
  changePassword: async (id: string, data: { senha_atual: string; nova_senha: string; confirme_senha: string }): Promise<{ message: string }> => {
    const response = await apiClient.post<{ message: string }>(`/mudarSenha/${id}`, data);
    return response.data;
  }
};
