import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { testIntegration } from '@/utils/testIntegration';
import { Bug, CheckCircle, XCircle, Loader2 } from 'lucide-react';

interface TestResult {
  connection: boolean;
  auth: boolean;
  jobs: boolean;
  candidates: boolean;
  companies: boolean;
  overall: boolean;
}

export const DebugPanel = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [results, setResults] = useState<TestResult | null>(null);

  const runTests = async () => {
    setIsRunning(true);
    try {
      const testResults = await testIntegration.runAllTests();
      setResults(testResults);
    } catch (error) {
      console.error('Erro ao executar testes:', error);
    } finally {
      setIsRunning(false);
    }
  };

  const getStatusIcon = (status: boolean) => {
    return status ? (
      <CheckCircle className="w-4 h-4 text-green-500" />
    ) : (
      <XCircle className="w-4 h-4 text-red-500" />
    );
  };

  const getStatusBadge = (status: boolean) => {
    return (
      <Badge variant={status ? "default" : "destructive"}>
        {status ? "OK" : "Falha"}
      </Badge>
    );
  };

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bug className="w-5 h-5" />
          Painel de Debug - Integração API
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-4">
          <Button 
            onClick={runTests} 
            disabled={isRunning}
            className="flex items-center gap-2"
          >
            {isRunning ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Bug className="w-4 h-4" />
            )}
            {isRunning ? "Executando..." : "Executar Testes"}
          </Button>
          
          {results && (
            <Badge variant={results.overall ? "default" : "destructive"}>
              {results.overall ? "Todos os testes passaram" : "Alguns testes falharam"}
            </Badge>
          )}
        </div>

        {results && (
          <div className="space-y-3">
            <h3 className="font-semibold">Resultados dos Testes:</h3>
            
            <div className="grid grid-cols-1 gap-2">
              <div className="flex items-center justify-between p-2 border rounded">
                <div className="flex items-center gap-2">
                  {getStatusIcon(results.connection)}
                  <span>Conexão com API</span>
                </div>
                {getStatusBadge(results.connection)}
              </div>
              
              <div className="flex items-center justify-between p-2 border rounded">
                <div className="flex items-center gap-2">
                  {getStatusIcon(results.auth)}
                  <span>Autenticação</span>
                </div>
                {getStatusBadge(results.auth)}
              </div>
              
              <div className="flex items-center justify-between p-2 border rounded">
                <div className="flex items-center gap-2">
                  {getStatusIcon(results.jobs)}
                  <span>Serviços de Vagas</span>
                </div>
                {getStatusBadge(results.jobs)}
              </div>
              
              <div className="flex items-center justify-between p-2 border rounded">
                <div className="flex items-center gap-2">
                  {getStatusIcon(results.candidates)}
                  <span>Serviços de Candidatos</span>
                </div>
                {getStatusBadge(results.candidates)}
              </div>
              
              <div className="flex items-center justify-between p-2 border rounded">
                <div className="flex items-center gap-2">
                  {getStatusIcon(results.companies)}
                  <span>Serviços de Empresas</span>
                </div>
                {getStatusBadge(results.companies)}
              </div>
            </div>
          </div>
        )}

        <div className="text-sm text-muted-foreground">
          <p><strong>Como usar:</strong></p>
          <ul className="list-disc list-inside space-y-1 mt-2">
            <li>Certifique-se de que o back-end está rodando na porta 3000</li>
            <li>Execute os testes para verificar a integração</li>
            <li>Verifique o console para logs detalhados</li>
            <li>Se algum teste falhar, verifique a configuração da API</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
};
