// ============================================================================
// API DIAGNOSTIC UTILITIES
// ============================================================================

export interface ApiDiagnosticResult {
  overall: boolean;
  connection: {
    success: boolean;
    status: number;
    message: string;
    url: string;
  };
  routes: {
    base: boolean;
    // Rotas de vagas
    getVagas: boolean;
    getVagaById: boolean;
    createVaga: boolean;
    updateVaga: boolean;
    deleteVaga: boolean;
    // Rotas de candidatos
    getCandidatos: boolean;
    getCandidatoById: boolean;
    createCandidato: boolean;
    updateCandidato: boolean;
    deleteCandidato: boolean;
    candidatarVaga: boolean;
    // Rotas de contratantes
    getContratantes: boolean;
    getContratanteById: boolean;
    createContratante: boolean;
    updateContratante: boolean;
    deleteContratante: boolean;
    createColaborador: boolean;
    getColaboradores: boolean;
    // Rotas de eventos
    createEvento: boolean;
    getEventos: boolean;
    deleteEvento: boolean;
    // Rotas de calendário
    createCalendario: boolean;
    getCalendario: boolean;
    // Rotas de autenticação
    loginCandidato: boolean;
    loginEmpresa: boolean;
    loginAdmin: boolean;
  };
  errors: string[];
  recommendations: string[];
}

export const apiDiagnostic = {
  /**
   * Executa diagnóstico completo da API
   */
  async runFullDiagnostic(): Promise<ApiDiagnosticResult> {
    console.log('🔍 Iniciando diagnóstico completo da API...');
    
    const result: ApiDiagnosticResult = {
      overall: false,
      connection: {
        success: false,
        status: 0,
        message: '',
        url: 'http://localhost:3000'
      },
      routes: {
        base: false,
        // Rotas de vagas
        getVagas: false,
        getVagaById: false,
        createVaga: false,
        updateVaga: false,
        deleteVaga: false,
        // Rotas de candidatos
        getCandidatos: false,
        getCandidatoById: false,
        createCandidato: false,
        updateCandidato: false,
        deleteCandidato: false,
        candidatarVaga: false,
        // Rotas de contratantes
        getContratantes: false,
        getContratanteById: false,
        createContratante: false,
        updateContratante: false,
        deleteContratante: false,
        createColaborador: false,
        getColaboradores: false,
        // Rotas de eventos
        createEvento: false,
        getEventos: false,
        deleteEvento: false,
        // Rotas de calendário
        createCalendario: false,
        getCalendario: false,
        // Rotas de autenticação
        loginCandidato: false,
        loginEmpresa: false,
        loginAdmin: false
      },
      errors: [],
      recommendations: []
    };

    // 1. Teste de conexão básica
    try {
      console.log('🔗 Testando conexão básica...');
      const response = await fetch('http://localhost:3000', {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      });
      
      result.connection = {
        success: response.ok,
        status: response.status,
        message: response.ok ? 'Conexão estabelecida' : `Erro HTTP: ${response.status} - ${response.statusText}`,
        url: 'http://localhost:3000'
      };
      
      result.routes.base = response.ok;
      
      if (!response.ok) {
        result.errors.push(`Conexão falhou: ${response.status} ${response.statusText}`);
        result.recommendations.push('🔧 Verifique se o servidor está rodando na porta 3000');
      }
    } catch (error) {
      result.connection = {
        success: false,
        status: 0,
        message: `Erro de conexão: ${error instanceof Error ? error.message : 'Erro desconhecido'}`,
        url: 'http://localhost:3000'
      };
      result.errors.push(`Erro de conexão: ${error}`);
      result.recommendations.push('🔧 Verifique se o servidor está rodando na porta 3000');
    }

    // 2. Teste de rotas específicas baseadas na documentação da API
    const routesToTest = [
      // Rotas de vagas
      { name: 'getVagas', url: '/getVagas', method: 'GET' },
      { name: 'getVagaById', url: '/getVagaById/1', method: 'GET' },
      { name: 'createVaga', url: '/createVaga/EMP-123456', method: 'POST', body: { titulo: 'Teste', descricao: 'Teste', requisitos: 'Teste', salario: 1000, localizacao: 'Teste', tipo_contrato: 'CLT', status: true } },
      { name: 'updateVaga', url: '/updateVaga/1', method: 'PUT', body: { titulo: 'Teste Atualizado' } },
      { name: 'deleteVaga', url: '/deleteVaga/1', method: 'DELETE' },
      
      // Rotas de candidatos
      { name: 'getCandidatos', url: '/getCanditado', method: 'GET' },
      { name: 'getCandidatoById', url: '/getCanditadoById/1', method: 'GET' },
      { name: 'createCandidato', url: '/createCanditado', method: 'POST', body: { name: 'Teste', email: 'teste@teste.com', confirme_email: 'teste@teste.com', senha: 'Teste123!', confirme_senha: 'Teste123!', telefone: '11999999999', cpf: '12345678901', data_nascimento: '1990-01-01', def_motora: false, def_auditiva: false, def_visual: false } },
      { name: 'updateCandidato', url: '/updateCanditado/1', method: 'PUT', body: { name: 'Teste Atualizado' } },
      { name: 'deleteCandidato', url: '/deleteCanditado/1', method: 'DELETE' },
      { name: 'candidatarVaga', url: '/registerVaga/1', method: 'POST', body: { id_vaga: '1' } },
      
      // Rotas de contratantes
      { name: 'getContratantes', url: '/getContratante', method: 'GET' },
      { name: 'getContratanteById', url: '/getContratanteById/1', method: 'GET' },
      { name: 'createContratante', url: '/createContratante', method: 'POST', body: { nome_fantasia: 'Teste', razao_social: 'Teste LTDA', email: 'teste@teste.com', confirme_email: 'teste@teste.com', senha: 'Teste123!', confirme_senha: 'Teste123!', cnpj: '12345678000195', telefone: '11999999999' } },
      { name: 'updateContratante', url: '/updateContratante/1', method: 'PUT', body: { nome_fantasia: 'Teste Atualizado' } },
      { name: 'deleteContratante', url: '/deleteContratante/1', method: 'DELETE' },
      { name: 'createColaborador', url: '/createColaborador/1', method: 'POST', body: { name: 'Colaborador', email: 'colab@teste.com', senha: 'Teste123!', setor: 'RH' } },
      { name: 'getColaboradores', url: '/getColaborador/1', method: 'GET' },
      
      // Rotas de eventos
      { name: 'createEvento', url: '/createEvento/CAL-123456', method: 'POST', body: { titulo: 'Evento Teste', descricao: 'Descrição', data: '2024-01-01', hora_inicio: '09:00', hora_fim: '17:00', id_candidato: '1' } },
      { name: 'getEventos', url: '/getEvento/CAL-123456', method: 'GET' },
      { name: 'deleteEvento', url: '/deleteEvento/1', method: 'DELETE' },
      
      // Rotas de calendário
      { name: 'createCalendario', url: '/createCalendario/1', method: 'POST' },
      { name: 'getCalendario', url: '/getCalendario/1', method: 'GET' },
      
      // Rotas de autenticação (se existirem)
      { name: 'loginCandidato', url: '/loginCandidato', method: 'POST', body: { email: 'teste@teste.com', senha: 'Teste123!' } },
      { name: 'loginEmpresa', url: '/loginEmpresa', method: 'POST', body: { email: 'teste@teste.com', senha: 'Teste123!' } },
      { name: 'loginAdmin', url: '/loginAdmin', method: 'POST', body: { email: 'admin@teste.com', senha: 'Admin123!' } }
    ];

    for (const route of routesToTest) {
      try {
        console.log(`🔍 Testando rota: ${route.name}`);
        const response = await fetch(`http://localhost:3000${route.url}`, {
          method: route.method,
          headers: { 'Content-Type': 'application/json' },
          body: route.body ? JSON.stringify(route.body) : undefined
        });
        
        const isSuccess = response.ok;
        result.routes[route.name as keyof typeof result.routes] = isSuccess;
        
        if (!isSuccess) {
          result.errors.push(`Rota ${route.name} falhou: ${response.status} ${response.statusText}`);
          result.recommendations.push(`🔧 Verifique se a rota ${route.url} está configurada no backend`);
        }
      } catch (error) {
        result.errors.push(`Erro na rota ${route.name}: ${error}`);
        result.recommendations.push(`🔧 Verifique se a rota ${route.url} está configurada no backend`);
      }
    }

    // 3. Determinar status geral
    const successfulRoutes = Object.values(result.routes).filter(Boolean).length;
    result.overall = result.connection.success && successfulRoutes > 0;

    // 4. Adicionar recomendações baseadas nos resultados
    if (!result.connection.success) {
      result.recommendations.push('🚀 Inicie o servidor backend com: npm start ou node server.js');
    }
    
    if (successfulRoutes === 0) {
      result.recommendations.push('📚 Verifique a documentação da API para as rotas corretas');
    }
    
    if (result.errors.length > 0) {
      result.recommendations.push('🔍 Verifique os logs do servidor para mais detalhes');
    }

    console.log('✅ Diagnóstico completo:', result);
    return result;
  },

  /**
   * Testa uma rota específica
   */
  async testRoute(url: string, method: string = 'GET', body?: unknown): Promise<{
    success: boolean;
    status: number;
    message: string;
    data?: unknown;
  }> {
    try {
      const response = await fetch(`http://localhost:3000${url}`, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: body ? JSON.stringify(body) : undefined
      });
      
      let data: unknown;
      try {
        data = await response.json();
      } catch {
        data = await response.text();
      }
      
      return {
        success: response.ok,
        status: response.status,
        message: response.ok ? 'Sucesso' : `Erro: ${response.status} ${response.statusText}`,
        data
      };
    } catch (error) {
      return {
        success: false,
        status: 0,
        message: `Erro de conexão: ${error instanceof Error ? error.message : 'Erro desconhecido'}`
      };
    }
  },

  /**
   * Verifica se a API está rodando
   */
  async isApiRunning(): Promise<boolean> {
    try {
      const response = await fetch('http://localhost:3000', {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      });
      return response.ok;
    } catch {
      return false;
    }
  }
};
