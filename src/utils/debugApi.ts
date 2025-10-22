// Utilitário para debug da API
import api from '@/services/api';

export const debugApi = {
  // Testar conexão com a API
  testConnection: async (): Promise<{ success: boolean; message: string }> => {
    try {
      const response = await fetch('http://localhost:3000', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      if (response.ok) {
        return { success: true, message: 'Conexão com API estabelecida' };
      } else {
        return { success: false, message: `Erro HTTP: ${response.status} - ${response.statusText}` };
      }
    } catch (error) {
      return { success: false, message: `Erro de conexão: ${error}` };
    }
  },

  // Testar rota específica
  testRoute: async (route: string, method: 'GET' | 'POST' | 'PUT' | 'DELETE' = 'GET', data?: any): Promise<{ success: boolean; data?: any; error?: string }> => {
    try {
      const config: RequestInit = {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
      };

      if (data && (method === 'POST' || method === 'PUT')) {
        config.body = JSON.stringify(data);
      }

      const response = await fetch(`http://localhost:3000${route}`, config);
      const responseData = await response.json();

      if (response.ok) {
        return { success: true, data: responseData };
      } else {
        return { success: false, error: `Erro ${response.status}: ${responseData.message || response.statusText}` };
      }
    } catch (error) {
      return { success: false, error: `Erro de requisição: ${error}` };
    }
  },

  // Testar getVagas especificamente
  testGetVagas: async (): Promise<{ success: boolean; data?: any; error?: string; structure?: string }> => {
    try {
      const result = await debugApi.testRoute('/getVagas');
      
      if (result.success && result.data) {
        let structure = 'Desconhecida';
        
        if (Array.isArray(result.data)) {
          structure = 'Array direto';
        } else if (result.data.message && Array.isArray(result.data.message)) {
          structure = 'Objeto com propriedade message (array)';
        } else if (result.data.data && Array.isArray(result.data.data)) {
          structure = 'Objeto com propriedade data (array)';
        } else if (typeof result.data === 'object') {
          structure = 'Objeto (não array)';
        }

        return {
          success: true,
          data: result.data,
          structure
        };
      } else {
        return result;
      }
    } catch (error) {
      return { success: false, error: `Erro ao testar getVagas: ${error}` };
    }
  },

  // Testar autenticação
  testAuth: async (email: string, senha: string, type: 'candidato' | 'empresa'): Promise<{ success: boolean; token?: string; error?: string }> => {
    try {
      const route = type === 'candidato' ? '/loginCandidato' : '/loginEmpresa';
      const result = await debugApi.testRoute(route, 'POST', { email, senha });
      
      if (result.success && result.data?.token) {
        return { success: true, token: result.data.token };
      } else {
        return { success: false, error: result.error || 'Token não encontrado na resposta' };
      }
    } catch (error) {
      return { success: false, error: `Erro ao testar autenticação: ${error}` };
    }
  },

  // Testar getVagas com autenticação
  testGetVagasWithAuth: async (token: string): Promise<{ success: boolean; data?: any; error?: string }> => {
    try {
      const response = await fetch('http://localhost:3000/getVagas', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      });

      const responseData = await response.json();

      if (response.ok) {
        return { success: true, data: responseData };
      } else {
        return { success: false, error: `Erro ${response.status}: ${responseData.message || response.statusText}` };
      }
    } catch (error) {
      return { success: false, error: `Erro de requisição: ${error}` };
    }
  },

  // Executar todos os testes
  runAllTests: async (): Promise<{
    connection: { success: boolean; message: string };
    getVagas: { success: boolean; data?: any; error?: string; structure?: string };
    authCandidato?: { success: boolean; token?: string; error?: string };
    authEmpresa?: { success: boolean; token?: string; error?: string };
    getVagasWithAuth?: { success: boolean; data?: any; error?: string };
  }> => {
    console.log('🔍 Iniciando debug da API...');
    
    const results: any = {};
    
    // Testar conexão
    console.log('1. Testando conexão...');
    results.connection = await debugApi.testConnection();
    console.log('Conexão:', results.connection);
    
    // Testar getVagas sem autenticação
    console.log('2. Testando getVagas sem autenticação...');
    results.getVagas = await debugApi.testGetVagas();
    console.log('getVagas:', results.getVagas);
    
    // Testar autenticação de candidato
    console.log('3. Testando autenticação de candidato...');
    results.authCandidato = await debugApi.testAuth('candidato@email.com', 'senha123', 'candidato');
    console.log('Auth Candidato:', results.authCandidato);
    
    // Testar autenticação de empresa
    console.log('4. Testando autenticação de empresa...');
    results.authEmpresa = await debugApi.testAuth('empresa@email.com', 'senha123', 'empresa');
    console.log('Auth Empresa:', results.authEmpresa);
    
    // Testar getVagas com autenticação de empresa
    if (results.authEmpresa.success && results.authEmpresa.token) {
      console.log('5. Testando getVagas com autenticação...');
      results.getVagasWithAuth = await debugApi.testGetVagasWithAuth(results.authEmpresa.token);
      console.log('getVagas com auth:', results.getVagasWithAuth);
    }
    
    console.log('📊 Resultado final:', results);
    return results;
  }
};

// Função para executar debug no console
export const runDebugApi = () => {
  console.log('🚀 Executando debug da API...');
  return debugApi.runAllTests();
};
