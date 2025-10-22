// Utilitário para testar a integração com a API
import { authService, jobsService, candidatesService, contractorsService, eventsService } from '@/services';

export const testIntegration = {
  // Testar conexão com a API
  async testConnection(): Promise<boolean> {
    try {
      // Tentar fazer uma requisição simples
      const response = await fetch('http://localhost:3000', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      return response.ok;
    } catch (error) {
      console.error('Erro ao conectar com a API:', error);
      return false;
    }
  },

  // Testar autenticação
  async testAuth(): Promise<boolean> {
    try {
      // Testar login de candidato (dados de teste)
      const result = await authService.loginCandidato({
        email: 'test@example.com',
        senha: 'test123'
      });
      return !!result.token;
    } catch (error) {
      console.error('Erro no teste de autenticação:', error);
      return false;
    }
  },

  // Testar serviços de vagas
  async testJobs(): Promise<boolean> {
    try {
      // Testar listagem de vagas
      const vagas = await jobsService.getAllVagas();
      return Array.isArray(vagas);
    } catch (error) {
      console.error('Erro no teste de vagas:', error);
      return false;
    }
  },

  // Testar serviços de candidatos
  async testCandidates(): Promise<boolean> {
    try {
      // Testar listagem de candidatos
      const candidatos = await candidatesService.getAllCandidatos();
      return Array.isArray(candidatos);
    } catch (error) {
      console.error('Erro no teste de candidatos:', error);
      return false;
    }
  },

  // Testar serviços de empresas
  async testCompanies(): Promise<boolean> {
    try {
      // Testar listagem de empresas
      const empresas = await contractorsService.getAllContratantes();
      return Array.isArray(empresas);
    } catch (error) {
      console.error('Erro no teste de empresas:', error);
      return false;
    }
  },

  // Testar serviços de eventos
  async testEvents(): Promise<boolean> {
    try {
      // Testar busca de eventos
      const eventos = await eventsService.getEventos('EMP-123456');
      return Array.isArray(eventos);
    } catch (error) {
      console.error('Erro no teste de eventos:', error);
      return false;
    }
  },

  // Executar todos os testes
  async runAllTests(): Promise<{
    connection: boolean;
    auth: boolean;
    jobs: boolean;
    candidates: boolean;
    companies: boolean;
    events: boolean;
    overall: boolean;
  }> {
    console.log('🧪 Iniciando testes de integração...');
    
    const connection = await this.testConnection();
    const auth = await this.testAuth();
    const jobs = await this.testJobs();
    const candidates = await this.testCandidates();
    const companies = await this.testCompanies();
    const events = await this.testEvents();
    
    const overall = connection && auth && jobs && candidates && companies && events;
    
    const results = {
      connection,
      auth,
      jobs,
      candidates,
      companies,
      events,
      overall
    };
    
    console.log('📊 Resultados dos testes:', results);
    
    if (overall) {
      console.log('✅ Todos os testes passaram! Integração funcionando corretamente.');
    } else {
      console.log('❌ Alguns testes falharam. Verifique a configuração da API.');
    }
    
    return results;
  }
};

// Função para executar testes no console do navegador
export const runIntegrationTests = () => {
  console.log('🚀 Executando testes de integração...');
  return testIntegration.runAllTests();
};
