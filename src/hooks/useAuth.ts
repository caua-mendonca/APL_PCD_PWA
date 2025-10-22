import { useState, useEffect, useCallback } from 'react';
import { authService, LoginRequest, CandidatoSignupRequest, EmpresaSignupRequest } from '@/services';

// Tipos para o usuário
export interface User {
  id: string;
  name?: string;
  nome_fantasia?: string;
  email: string;
  type?: 'candidato' | 'empresa' | 'admin';
}

// Tipos para o estado de autenticação
export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  loading: boolean;
}

// Tipos para resultado de operações
export interface AuthResult {
  success: boolean;
  data?: any;
  error?: string;
}

// Hook refatorado de autenticação
export function useAuth() {
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: false,
    user: null,
    loading: true
  });

  // Verificar autenticação inicial
  useEffect(() => {
    const checkAuth = () => {
      const isAuth = authService.isAuthenticated();
      const userData = authService.getUserData();
      
      setAuthState({
        isAuthenticated: isAuth,
        user: userData,
        loading: false
      });
    };

    checkAuth();
  }, []);

  // Função auxiliar para tratar erros de API
  const handleApiError = useCallback((error: any): AuthResult => {
    if (error.response?.status === 429) {
      return { 
        success: false, 
        error: 'Muitas tentativas. Aguarde alguns minutos antes de tentar novamente.' 
      };
    }
    
    return { 
      success: false, 
      error: error.response?.data?.message || error.message || 'Erro desconhecido' 
    };
  }, []);

  // Login de candidato
  const loginCandidato = useCallback(async (data: LoginRequest): Promise<AuthResult> => {
    try {
      const response = await authService.loginCandidato(data);
      authService.saveAuthData(response.token, response.user);
      
      setAuthState({
        isAuthenticated: true,
        user: { ...response.user, type: 'candidato' },
        loading: false
      });
      
      return { success: true, data: response };
    } catch (error) {
      return handleApiError(error);
    }
  }, [handleApiError]);

  // Login de empresa
  const loginEmpresa = useCallback(async (data: LoginRequest): Promise<AuthResult> => {
    try {
      const response = await authService.loginEmpresa(data);
      authService.saveAuthData(response.token, response.user);
      
      setAuthState({
        isAuthenticated: true,
        user: { ...response.user, type: 'empresa' },
        loading: false
      });
      
      return { success: true, data: response };
    } catch (error) {
      return handleApiError(error);
    }
  }, [handleApiError]);

  // Login de admin
  const loginAdmin = useCallback(async (data: LoginRequest): Promise<AuthResult> => {
    try {
      const response = await authService.loginAdmin(data);
      authService.saveAuthData(response.token, response.user);
      
      setAuthState({
        isAuthenticated: true,
        user: { ...response.user, type: 'admin' },
        loading: false
      });
      
      return { success: true, data: response };
    } catch (error) {
      return handleApiError(error);
    }
  }, [handleApiError]);

  // Cadastro de candidato
  const signupCandidato = useCallback(async (data: CandidatoSignupRequest): Promise<AuthResult> => {
    try {
      const response = await authService.createCandidato(data);
      return { success: true, data: response };
    } catch (error) {
      return handleApiError(error);
    }
  }, [handleApiError]);

  // Cadastro de empresa
  const signupEmpresa = useCallback(async (data: EmpresaSignupRequest): Promise<AuthResult> => {
    try {
      const response = await authService.createEmpresa(data);
      return { success: true, data: response };
    } catch (error) {
      return handleApiError(error);
    }
  }, [handleApiError]);

  // Logout
  const logout = useCallback(() => {
    authService.logout();
    setAuthState({
      isAuthenticated: false,
      user: null,
      loading: false
    });
  }, []);

  // Verificar tipo de usuário
  const getUserType = useCallback((): 'candidato' | 'empresa' | 'admin' | null => {
    if (!authState.user) return null;
    
    if (authState.user.name && !authState.user.nome_fantasia) return 'candidato';
    if (authState.user.nome_fantasia && !authState.user.name) return 'empresa';
    if (authState.user.type === 'admin') return 'admin';
    
    return null;
  }, [authState.user]);

  // Verificar se é candidato
  const isCandidato = useCallback((): boolean => {
    return getUserType() === 'candidato';
  }, [getUserType]);

  // Verificar se é empresa
  const isEmpresa = useCallback((): boolean => {
    return getUserType() === 'empresa';
  }, [getUserType]);

  // Verificar se é admin
  const isAdmin = useCallback((): boolean => {
    return getUserType() === 'admin';
  }, [getUserType]);

  return {
    ...authState,
    loginCandidato,
    loginEmpresa,
    loginAdmin,
    signupCandidato,
    signupEmpresa,
    logout,
    getUserType,
    isCandidato,
    isEmpresa,
    isAdmin
  };
}
