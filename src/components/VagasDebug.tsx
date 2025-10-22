import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { jobsService } from '@/services';
import { debugApi } from '@/utils/debugApi';
import { apiHealth } from '@/utils/apiHealth';
import { apiDiagnostic } from '@/utils/apiDiagnostic';

interface DebugResult {
  success?: boolean;
  data?: unknown;
  error?: string;
  structure?: string;
  connection?: {
    success: boolean;
    message: string;
  };
  authEmpresa?: {
    success: boolean;
    token?: string;
    error?: string;
  };
  getVagasWithAuth?: {
    success: boolean;
    data?: unknown;
    error?: string;
  };
  getVagas?: {
    success: boolean;
    data?: unknown;
    error?: string;
    structure?: string;
  };
  authCandidato?: {
    success: boolean;
    token?: string;
    error?: string;
  };
  health?: {
    isRunning: boolean;
    message: string;
    url?: string;
  };
  routes?: {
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
  recommendations?: string[];
}

const VagasDebug: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<DebugResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const testGetVagas = async () => {
    setLoading(true);
    setError(null);
    
    try {
      console.log('🔍 Testando getVagas...');
      const result = await debugApi.testGetVagas();
      setResults(result as DebugResult);
      console.log('Resultado:', result);
    } catch (err) {
      setError(`Erro: ${err}`);
      console.error('Erro ao testar getVagas:', err);
    } finally {
      setLoading(false);
    }
  };

  const testGetVagasWithService = async () => {
    setLoading(true);
    setError(null);
    
    try {
      console.log('🔍 Testando getVagas com serviço...');
      const vagas = await jobsService.getAllVagas();
      setResults({ 
        success: true, 
        data: vagas, 
        structure: 'Array direto do serviço' 
      } as DebugResult);
      console.log('Vagas encontradas:', vagas);
    } catch (err) {
      setError(`Erro: ${err}`);
      console.error('Erro ao testar getVagas com serviço:', err);
    } finally {
      setLoading(false);
    }
  };

  const testFullDebug = async () => {
    setLoading(true);
    setError(null);
    
    try {
      console.log('🔍 Executando debug completo...');
      const debugResults = await debugApi.runAllTests();
      setResults(debugResults as DebugResult);
      console.log('Debug completo:', debugResults);
    } catch (err) {
      setError(`Erro: ${err}`);
      console.error('Erro no debug completo:', err);
    } finally {
      setLoading(false);
    }
  };

  const testApiHealth = async () => {
    setLoading(true);
    setError(null);
    
    try {
      console.log('🔍 Verificando saúde da API...');
      const diagnostic = await apiDiagnostic.runFullDiagnostic();
      
      // Converter o resultado para o formato esperado
      const result: DebugResult = {
        success: diagnostic.overall,
        connection: {
          success: diagnostic.connection.success,
          message: diagnostic.connection.message
        },
        routes: diagnostic.routes,
        health: {
          isRunning: diagnostic.connection.success,
          message: diagnostic.connection.message,
          url: diagnostic.connection.url
        },
        recommendations: diagnostic.recommendations,
        error: diagnostic.errors.length > 0 ? diagnostic.errors.join('; ') : undefined
      };
      
      setResults(result);
      console.log('Diagnóstico da API:', diagnostic);
    } catch (err) {
      setError(`Erro: ${err}`);
      console.error('Erro ao verificar saúde da API:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>🔍 Debug de Vagas</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button 
              onClick={testApiHealth} 
              disabled={loading}
              variant="default"
            >
              {loading ? 'Verificando...' : 'Verificar API'}
            </Button>
            
            <Button 
              onClick={testGetVagas} 
              disabled={loading}
              variant="outline"
            >
              {loading ? 'Testando...' : 'Testar getVagas'}
            </Button>
            
            <Button 
              onClick={testGetVagasWithService} 
              disabled={loading}
              variant="outline"
            >
              {loading ? 'Testando...' : 'Testar com Serviço'}
            </Button>
            
            <Button 
              onClick={testFullDebug} 
              disabled={loading}
              variant="secondary"
            >
              {loading ? 'Debug...' : 'Debug Completo'}
            </Button>
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {results && (
            <div className="space-y-4">
              <Alert>
                <AlertDescription>
                  <strong>Status:</strong> {results.success !== false ? '✅ Sucesso' : '❌ Erro'}
                </AlertDescription>
              </Alert>

              {results.structure && (
                <div>
                  <strong>Estrutura da Resposta:</strong> 
                  <Badge variant="secondary" className="ml-2">{results.structure}</Badge>
                </div>
              )}

              {results.data && (
                <div>
                  <strong>Dados Recebidos:</strong>
                  <pre className="mt-2 p-4 bg-gray-100 rounded text-sm overflow-auto max-h-64">
                    {JSON.stringify(results.data, null, 2)}
                  </pre>
                </div>
              )}

              {results.error && (
                <div>
                  <strong>Erro:</strong>
                  <Alert variant="destructive" className="mt-2">
                    <AlertDescription>{results.error}</AlertDescription>
                  </Alert>
                </div>
              )}

              {results.connection && (
                <div>
                  <strong>Conexão:</strong>
                  <Badge variant={results.connection.success ? "default" : "destructive"} className="ml-2">
                    {results.connection.success ? '✅ OK' : '❌ Falha'}
                  </Badge>
                  <p className="text-sm text-gray-600 mt-1">{results.connection.message}</p>
                </div>
              )}

              {results.authEmpresa && (
                <div>
                  <strong>Auth Empresa:</strong>
                  <Badge variant={results.authEmpresa.success ? "default" : "destructive"} className="ml-2">
                    {results.authEmpresa.success ? '✅ OK' : '❌ Falha'}
                  </Badge>
                  {results.authEmpresa.error && (
                    <p className="text-sm text-red-600 mt-1">{results.authEmpresa.error}</p>
                  )}
                </div>
              )}

              {results.getVagasWithAuth && (
                <div>
                  <strong>getVagas com Auth:</strong>
                  <Badge variant={results.getVagasWithAuth.success ? "default" : "destructive"} className="ml-2">
                    {results.getVagasWithAuth.success ? '✅ OK' : '❌ Falha'}
                  </Badge>
                  {results.getVagasWithAuth.error && (
                    <p className="text-sm text-red-600 mt-1">{results.getVagasWithAuth.error}</p>
                  )}
                </div>
              )}

              {results.getVagas && (
                <div>
                  <strong>getVagas:</strong>
                  <Badge variant={results.getVagas.success ? "default" : "destructive"} className="ml-2">
                    {results.getVagas.success ? '✅ OK' : '❌ Falha'}
                  </Badge>
                  {results.getVagas.error && (
                    <p className="text-sm text-red-600 mt-1">{results.getVagas.error}</p>
                  )}
                  {results.getVagas.structure && (
                    <p className="text-sm text-gray-600 mt-1">Estrutura: {results.getVagas.structure}</p>
                  )}
                </div>
              )}

              {results.authCandidato && (
                <div>
                  <strong>Auth Candidato:</strong>
                  <Badge variant={results.authCandidato.success ? "default" : "destructive"} className="ml-2">
                    {results.authCandidato.success ? '✅ OK' : '❌ Falha'}
                  </Badge>
                  {results.authCandidato.error && (
                    <p className="text-sm text-red-600 mt-1">{results.authCandidato.error}</p>
                  )}
                </div>
              )}

              {results.health && (
                <div>
                  <strong>Status da API:</strong>
                  <Badge variant={results.health.isRunning ? "default" : "destructive"} className="ml-2">
                    {results.health.isRunning ? '✅ Rodando' : '❌ Parada'}
                  </Badge>
                  <p className="text-sm text-gray-600 mt-1">{results.health.message}</p>
                  {results.health.url && (
                    <p className="text-sm text-blue-600 mt-1">URL: {results.health.url}</p>
                  )}
                </div>
              )}

              {results.routes && (
                <div>
                  <strong>Rotas da API:</strong>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    {/* Conexão Base */}
                    <div className="flex items-center space-x-2">
                      <Badge variant={results.routes.base ? "default" : "destructive"}>
                        {results.routes.base ? '✅' : '❌'}
                      </Badge>
                      <span className="text-sm">Base</span>
                    </div>
                    
                    {/* Rotas de Vagas */}
                    <div className="flex items-center space-x-2">
                      <Badge variant={results.routes.getVagas ? "default" : "destructive"}>
                        {results.routes.getVagas ? '✅' : '❌'}
                      </Badge>
                      <span className="text-sm">getVagas</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={results.routes.getVagaById ? "default" : "destructive"}>
                        {results.routes.getVagaById ? '✅' : '❌'}
                      </Badge>
                      <span className="text-sm">getVagaById</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={results.routes.createVaga ? "default" : "destructive"}>
                        {results.routes.createVaga ? '✅' : '❌'}
                      </Badge>
                      <span className="text-sm">createVaga</span>
                    </div>
                    
                    {/* Rotas de Candidatos */}
                    <div className="flex items-center space-x-2">
                      <Badge variant={results.routes.getCandidatos ? "default" : "destructive"}>
                        {results.routes.getCandidatos ? '✅' : '❌'}
                      </Badge>
                      <span className="text-sm">getCandidatos</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={results.routes.createCandidato ? "default" : "destructive"}>
                        {results.routes.createCandidato ? '✅' : '❌'}
                      </Badge>
                      <span className="text-sm">createCandidato</span>
                    </div>
                    
                    {/* Rotas de Contratantes */}
                    <div className="flex items-center space-x-2">
                      <Badge variant={results.routes.getContratantes ? "default" : "destructive"}>
                        {results.routes.getContratantes ? '✅' : '❌'}
                      </Badge>
                      <span className="text-sm">getContratantes</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={results.routes.createContratante ? "default" : "destructive"}>
                        {results.routes.createContratante ? '✅' : '❌'}
                      </Badge>
                      <span className="text-sm">createContratante</span>
                    </div>
                    
                    {/* Rotas de Autenticação */}
                    <div className="flex items-center space-x-2">
                      <Badge variant={results.routes.loginCandidato ? "default" : "destructive"}>
                        {results.routes.loginCandidato ? '✅' : '❌'}
                      </Badge>
                      <span className="text-sm">Login Candidato</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={results.routes.loginEmpresa ? "default" : "destructive"}>
                        {results.routes.loginEmpresa ? '✅' : '❌'}
                      </Badge>
                      <span className="text-sm">Login Empresa</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={results.routes.loginAdmin ? "default" : "destructive"}>
                        {results.routes.loginAdmin ? '✅' : '❌'}
                      </Badge>
                      <span className="text-sm">Login Admin</span>
                    </div>
                  </div>
                </div>
              )}

              {results.recommendations && results.recommendations.length > 0 && (
                <div>
                  <strong>Recomendações:</strong>
                  <ul className="mt-2 space-y-1">
                    {results.recommendations.map((rec, index) => (
                      <li key={index} className="text-sm">
                        {rec}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default VagasDebug;
