import { useState, useEffect } from 'react';
import { authService, LoginRequest, CandidatoSignupRequest, EmpresaSignupRequest } from '@/services';

interface ApiError {
  response?: {
    status?: number;
    data?: {
      message?: string;
    };
  };
  message?: string;
}

interface User {
  id: string;
  name?: string;
  nome_fantasia?: string;
  email: string;
}

interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  loading: boolean;
}

export const useAuth = () => {
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: false,
    user: null,
    loading: true
  });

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

  const loginCandidato = async (data: LoginRequest) => {
    try {
      const response = await authService.loginCandidato(data);
      authService.saveAuthData(response.token, response.user);
      
      setAuthState({
        isAuthenticated: true,
        user: response.user,
        loading: false
      });
      
      return { success: true, data: response };
    } catch (error: unknown) {
      const apiError = error as ApiError;
      // Tratamento específico para rate limiting
      if (apiError.response?.status === 429) {
        return { 
          success: false, 
          error: 'Muitas tentativas de login. Aguarde alguns minutos antes de tentar novamente.' 
        };
      }
      return { 
        success: false, 
        error: apiError.response?.data?.message || 'Erro ao fazer login' 
      };
    }
  };

  const loginEmpresa = async (data: LoginRequest) => {
    try {
      const response = await authService.loginEmpresa(data);
      authService.saveAuthData(response.token, response.user);
      
      setAuthState({
        isAuthenticated: true,
        user: response.user,
        loading: false
      });
      
      return { success: true, data: response };
    } catch (error: unknown) {
      const apiError = error as ApiError;
      // Tratamento específico para rate limiting
      if (apiError.response?.status === 429) {
        return { 
          success: false, 
          error: 'Muitas tentativas de login. Aguarde alguns minutos antes de tentar novamente.' 
        };
      }
      return { 
        success: false, 
        error: apiError.response?.data?.message || 'Erro ao fazer login' 
      };
    }
  };

  const loginAdmin = async (data: LoginRequest) => {
    try {
      const response = await authService.loginAdmin(data);
      authService.saveAuthData(response.token, response.user);
      
      setAuthState({
        isAuthenticated: true,
        user: response.user,
        loading: false
      });
      
      return { success: true, data: response };
    } catch (error: unknown) {
      const apiError = error as ApiError;
      // Tratamento específico para rate limiting
      if (apiError.response?.status === 429) {
        return { 
          success: false, 
          error: 'Muitas tentativas de login. Aguarde alguns minutos antes de tentar novamente.' 
        };
      }
      return { 
        success: false, 
        error: apiError.response?.data?.message || 'Erro ao fazer login' 
      };
    }
  };

  const signupCandidato = async (data: CandidatoSignupRequest) => {
    try {
      const response = await authService.createCandidato(data);
      return { success: true, data: response };
    } catch (error: unknown) {
      // Tratamento específico para diferentes tipos de erro
      const apiError = error as ApiError;
      if (apiError.message) {
        return { success: false, error: apiError.message };
      }
      if (apiError.response?.status === 500) {
        return { success: false, error: 'Erro interno do servidor. Verifique os dados e tente novamente.' };
      }
      if (apiError.response?.status === 400) {
        return { success: false, error: 'Dados inválidos. Verifique as informações fornecidas.' };
      }
      return { 
        success: false, 
        error: apiError.response?.data?.message || 'Erro ao criar conta' 
      };
    }
  };

  const signupEmpresa = async (data: EmpresaSignupRequest) => {
    try {
      const response = await authService.createEmpresa(data);
      return { success: true, data: response };
    } catch (error: unknown) {
      // Tratamento específico para diferentes tipos de erro
      const apiError = error as ApiError;
      if (apiError.message) {
        return { success: false, error: apiError.message };
      }
      if (apiError.response?.status === 500) {
        return { success: false, error: 'Erro interno do servidor. Verifique os dados e tente novamente.' };
      }
      if (apiError.response?.status === 400) {
        return { success: false, error: 'Dados inválidos. Verifique as informações fornecidas.' };
      }
      return { 
        success: false, 
        error: apiError.response?.data?.message || 'Erro ao criar conta' 
      };
    }
  };

  const logout = () => {
    authService.logout();
    setAuthState({
      isAuthenticated: false,
      user: null,
      loading: false
    });
  };

  return {
    ...authState,
    loginCandidato,
    loginEmpresa,
    loginAdmin,
    signupCandidato,
    signupEmpresa,
    logout
  };
};
