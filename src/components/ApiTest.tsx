import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import api from '@/services/api';

interface ApiError {
  message?: string;
  response?: {
    status: number;
    data: unknown;
    headers: Record<string, string>;
  };
  request?: unknown;
}

const ApiTest: React.FC = () => {
  const [result, setResult] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const testLoginCandidato = async () => {
    setLoading(true);
    setResult('');

    try {
      console.log('🔍 Testando loginCandidato...');
      
      // Dados de teste
      const testData = {
        email: 'test@example.com',
        senha: '123456'
      };

      console.log('📤 Enviando dados:', testData);
      console.log('🌐 URL da API:', api.defaults.baseURL);
      console.log('📋 Headers:', api.defaults.headers);

      const response = await api.post('/loginCandidato', testData);
      
      console.log('✅ Resposta recebida:', response);
      setResult(`✅ Sucesso! Status: ${response.status}\nDados: ${JSON.stringify(response.data, null, 2)}`);
      
    } catch (error: unknown) {
      console.error('❌ Erro na requisição:', error);
      
      const apiError = error as ApiError;
      let errorMessage = `❌ Erro: ${apiError.message || 'Erro desconhecido'}\n`;
      
      if (apiError.response) {
        errorMessage += `Status: ${apiError.response.status}\n`;
        errorMessage += `Dados: ${JSON.stringify(apiError.response.data, null, 2)}\n`;
        errorMessage += `Headers: ${JSON.stringify(apiError.response.headers, null, 2)}`;
      } else if (apiError.request) {
        errorMessage += `Requisição enviada mas sem resposta\n`;
        errorMessage += `Request: ${JSON.stringify(apiError.request, null, 2)}`;
      } else {
        errorMessage += `Erro na configuração: ${apiError.message || 'Erro desconhecido'}`;
      }
      
      setResult(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const testApiHealth = async () => {
    setLoading(true);
    setResult('');

    try {
      console.log('🔍 Testando saúde da API...');
      
      const response = await api.get('/');
      console.log('✅ API está respondendo:', response);
      setResult(`✅ API está funcionando! Status: ${response.status}\nDados: ${JSON.stringify(response.data, null, 2)}`);
      
    } catch (error: unknown) {
      console.error('❌ Erro na API:', error);
      
      const apiError = error as ApiError;
      let errorMessage = `❌ API não está respondendo: ${apiError.message || 'Erro desconhecido'}\n`;
      
      if (apiError.response) {
        errorMessage += `Status: ${apiError.response.status}\n`;
        errorMessage += `Dados: ${JSON.stringify(apiError.response.data, null, 2)}`;
      } else if (apiError.request) {
        errorMessage += `Sem resposta do servidor`;
      }
      
      setResult(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const testDifferentUrls = async () => {
    setLoading(true);
    setResult('');

    const urls = [
      '/loginCandidato',
      '/api/loginCandidato',
      '/v1/loginCandidato',
      '/auth/loginCandidato',
      '/login-candidato',
      '/candidato/login'
    ];

    const testData = {
      email: 'test@example.com',
      senha: '123456'
    };

    let results = '🔍 Testando diferentes URLs:\n\n';

    for (const url of urls) {
      try {
        console.log(`Testando: ${url}`);
        const response = await api.post(url, testData);
        results += `✅ ${url}: Status ${response.status}\n`;
      } catch (error: unknown) {
        const apiError = error as ApiError;
        const status = apiError.response?.status || 'Erro';
        results += `❌ ${url}: Status ${status}\n`;
      }
    }

    setResult(results);
    setLoading(false);
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>🔧 Teste da API</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-4 flex-wrap">
            <Button 
              onClick={testApiHealth} 
              disabled={loading}
              variant="outline"
            >
              {loading ? 'Testando...' : 'Testar API Base'}
            </Button>
            
            <Button 
              onClick={testLoginCandidato} 
              disabled={loading}
            >
              {loading ? 'Testando...' : 'Testar loginCandidato'}
            </Button>

            <Button 
              onClick={testDifferentUrls} 
              disabled={loading}
              variant="secondary"
            >
              {loading ? 'Testando...' : 'Testar URLs Diferentes'}
            </Button>
          </div>

          {result && (
            <Alert>
              <AlertDescription>
                <pre className="whitespace-pre-wrap text-sm">{result}</pre>
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default ApiTest;
