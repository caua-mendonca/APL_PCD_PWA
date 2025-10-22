// Utilitário para verificar saúde da API
export const apiHealth = {
  // Verificar se a API está rodando
  checkApiHealth: async (): Promise<{ isRunning: boolean; message: string; url?: string }> => {
    const baseUrl = 'http://localhost:3000';
    
    try {
      // Tentar fazer uma requisição simples para verificar se a API está rodando
      const response = await fetch(baseUrl, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        // Timeout mais curto para não travar
        signal: AbortSignal.timeout(5000)
      });
      
      if (response.ok) {
        return { 
          isRunning: true, 
          message: 'API está rodando e respondendo', 
          url: baseUrl 
        };
      } else {
        return { 
          isRunning: false, 
          message: `API respondeu com status ${response.status}`, 
          url: baseUrl 
        };
      }
    } catch (error) {
      if (error instanceof Error) {
        if (error.name === 'AbortError') {
          return { 
            isRunning: false, 
            message: 'Timeout: API não respondeu em 5 segundos', 
            url: baseUrl 
          };
        }
        if (error.message.includes('Failed to fetch')) {
          return { 
            isRunning: false, 
            message: 'API não está rodando ou não está acessível', 
            url: baseUrl 
          };
        }
        return { 
          isRunning: false, 
          message: `Erro de conexão: ${error.message}`, 
          url: baseUrl 
        };
      }
      return { 
        isRunning: false, 
        message: 'Erro desconhecido ao verificar API', 
        url: baseUrl 
      };
    }
  },

  // Verificar rotas específicas da API
  checkApiRoutes: async (): Promise<{
    base: boolean;
    getVagas: boolean;
    loginCandidato: boolean;
    loginEmpresa: boolean;
  }> => {
    const baseUrl = 'http://localhost:3000';
    const results = {
      base: false,
      getVagas: false,
      loginCandidato: false,
      loginEmpresa: false
    };

    try {
      // Testar rota base
      const baseResponse = await fetch(baseUrl, { 
        method: 'GET',
        signal: AbortSignal.timeout(3000)
      });
      results.base = baseResponse.ok;
    } catch (error) {
      console.log('Rota base não acessível');
    }

    try {
      // Testar rota getVagas (sem autenticação para ver se retorna 401)
      const vagasResponse = await fetch(`${baseUrl}/getVagas`, { 
        method: 'GET',
        signal: AbortSignal.timeout(3000)
      });
      // Aceita 401 (não autorizado) como rota existente
      results.getVagas = vagasResponse.status === 401 || vagasResponse.ok;
    } catch (error) {
      console.log('Rota getVagas não acessível');
    }

    try {
      // Testar rota loginCandidato
      const loginCandidatoResponse = await fetch(`${baseUrl}/loginCandidato`, { 
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'test@test.com', senha: 'test' }),
        signal: AbortSignal.timeout(3000)
      });
      // Aceita 400 (bad request) como rota existente
      results.loginCandidato = loginCandidatoResponse.status === 400 || loginCandidatoResponse.ok;
    } catch (error) {
      console.log('Rota loginCandidato não acessível');
    }

    try {
      // Testar rota loginEmpresa
      const loginEmpresaResponse = await fetch(`${baseUrl}/loginEmpresa`, { 
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'test@test.com', senha: 'test' }),
        signal: AbortSignal.timeout(3000)
      });
      // Aceita 400 (bad request) como rota existente
      results.loginEmpresa = loginEmpresaResponse.status === 400 || loginEmpresaResponse.ok;
    } catch (error) {
      console.log('Rota loginEmpresa não acessível');
    }

    return results;
  },

  // Diagnóstico completo
  runFullDiagnostic: async (): Promise<{
    health: { isRunning: boolean; message: string; url?: string };
    routes: {
      base: boolean;
      getVagas: boolean;
      loginCandidato: boolean;
      loginEmpresa: boolean;
    };
    recommendations: string[];
  }> => {
    console.log('🔍 Iniciando diagnóstico da API...');
    
    const health = await apiHealth.checkApiHealth();
    const routes = await apiHealth.checkApiRoutes();
    
    const recommendations: string[] = [];
    
    if (!health.isRunning) {
      recommendations.push('❌ API não está rodando. Inicie o servidor da API em localhost:3000');
    } else {
      recommendations.push('✅ API está rodando');
    }
    
    if (!routes.base) {
      recommendations.push('❌ Rota base não acessível');
    }
    
    if (!routes.getVagas) {
      recommendations.push('❌ Rota /getVagas não encontrada (404)');
    }
    
    if (!routes.loginCandidato) {
      recommendations.push('❌ Rota /loginCandidato não encontrada (404)');
    }
    
    if (!routes.loginEmpresa) {
      recommendations.push('❌ Rota /loginEmpresa não encontrada (404)');
    }
    
    if (routes.base && !routes.getVagas && !routes.loginCandidato && !routes.loginEmpresa) {
      recommendations.push('⚠️ API está rodando mas as rotas específicas não foram encontradas');
      recommendations.push('💡 Verifique se a API está implementada corretamente');
    }
    
    if (health.isRunning && routes.base) {
      recommendations.push('✅ API está funcionando corretamente');
    }
    
    const result = { health, routes, recommendations };
    console.log('📊 Resultado do diagnóstico:', result);
    return result;
  }
};

// Função para executar diagnóstico no console
export const runApiDiagnostic = () => {
  console.log('🚀 Executando diagnóstico da API...');
  return apiHealth.runFullDiagnostic();
};
