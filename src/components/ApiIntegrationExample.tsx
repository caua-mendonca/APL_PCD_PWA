import React, { useState, useEffect } from 'react';
import { useApiService } from '@/hooks/useApiService';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { runDebugApi } from '@/utils/debugApi';
import type { Candidato, Vaga } from '@/services';

const ApiIntegrationExample: React.FC = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const api = useApiService();
  const [candidatos, setCandidatos] = useState<Candidato[]>([]);
  const [vagas, setVagas] = useState<Vaga[]>([]);
  const [loading, setLoading] = useState(false);

  // Exemplo de login de candidato
  const handleLoginCandidato = async () => {
    const result = await api.auth.loginCandidato({
      email: 'candidato@email.com',
      senha: 'senha123'
    });
    
    if (result.success) {
      console.log('Login realizado com sucesso:', result.data);
    } else {
      console.error('Erro no login:', result.error);
    }
  };

  // Exemplo de login de empresa
  const handleLoginEmpresa = async () => {
    const result = await api.auth.loginEmpresa({
      email: 'empresa@email.com',
      senha: 'senha123'
    });
    
    if (result.success) {
      console.log('Login realizado com sucesso:', result.data);
    } else {
      console.error('Erro no login:', result.error);
    }
  };

  // Exemplo de criação de candidato
  const handleCreateCandidato = async () => {
    const candidatoData = {
      name: 'João Silva',
      email: 'joao@email.com',
      confirme_email: 'joao@email.com',
      senha: 'senha123',
      confirme_senha: 'senha123',
      telefone: '(11) 99999-9999',
      cpf: '123.456.789-00',
      data_nascimento: '1990-05-15',
      def_motora: true,
      def_auditiva: false,
      def_visual: false,
      sub_tipo: 'SUBT-123456',
      barreira: 'BARR-123456',
      acessbilidade: 'ACES-123456'
    };

    const result = await api.auth.createCandidato(candidatoData);
    
    if (result.success) {
      console.log('Candidato criado com sucesso:', result.data);
    } else {
      console.error('Erro ao criar candidato:', result.error);
    }
  };

  // Exemplo de criação de empresa
  const handleCreateEmpresa = async () => {
    const empresaData = {
      nome_fantasia: 'Tech Solutions',
      razao_social: 'Tech Solutions LTDA',
      email: 'contato@techsolutions.com',
      confirme_email: 'contato@techsolutions.com',
      senha: 'senha123',
      confirme_senha: 'senha123',
      cnpj: '12.345.678/0001-90',
      telefone: '(11) 3333-4444',
      acessibilidade: 'ACES-123456'
    };

    const result = await api.auth.createEmpresa(empresaData);
    
    if (result.success) {
      console.log('Empresa criada com sucesso:', result.data);
    } else {
      console.error('Erro ao criar empresa:', result.error);
    }
  };

  // Exemplo de busca de candidatos
  const handleGetCandidatos = async () => {
    setLoading(true);
    const result = await api.candidates.getAll();
    
    if (result.success) {
      setCandidatos(result.data || []);
      console.log('Candidatos encontrados:', result.data);
    } else {
      console.error('Erro ao buscar candidatos:', result.error);
    }
    setLoading(false);
  };

  // Exemplo de busca de vagas
  const handleGetVagas = async () => {
    setLoading(true);
    const result = await api.jobs.getAll();
    
    if (result.success) {
      setVagas(result.data || []);
      console.log('Vagas encontradas:', result.data);
    } else {
      console.error('Erro ao buscar vagas:', result.error);
    }
    setLoading(false);
  };

  // Exemplo de candidatura a vaga
  const handleCandidatarVaga = async (candidatoId: string, vagaId: string) => {
    const result = await api.candidates.candidatarVaga(candidatoId, { id_vaga: vagaId });
    
    if (result.success) {
      console.log('Candidatura realizada com sucesso:', result.data);
    } else {
      console.error('Erro ao se candidatar:', result.error);
    }
  };

  // Debug da API
  const handleDebugApi = async () => {
    console.log('🔍 Iniciando debug da API...');
    const results = await runDebugApi();
    console.log('📊 Resultados do debug:', results);
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>🚀 Integração com API PCD</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {!isAuthenticated ? (
            <div className="space-y-4">
              <Alert>
                <AlertDescription>
                  Esta é uma demonstração da integração com a API PCD. 
                  Todas as rotas estão implementadas e funcionais.
                </AlertDescription>
              </Alert>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Login de Candidato</Label>
                  <Button onClick={handleLoginCandidato} className="w-full">
                    Login Candidato
                  </Button>
                </div>
                
                <div className="space-y-2">
                  <Label>Login de Empresa</Label>
                  <Button onClick={handleLoginEmpresa} className="w-full">
                    Login Empresa
                  </Button>
                </div>
              </div>

              <Separator />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Criar Candidato</Label>
                  <Button onClick={handleCreateCandidato} variant="outline" className="w-full">
                    Criar Candidato
                  </Button>
                </div>
                
                <div className="space-y-2">
                  <Label>Criar Empresa</Label>
                  <Button onClick={handleCreateEmpresa} variant="outline" className="w-full">
                    Criar Empresa
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <Alert>
                <AlertDescription>
                  Logado como: <Badge variant="secondary">{user?.name || user?.nome_fantasia}</Badge>
                  <Button onClick={logout} variant="outline" size="sm" className="ml-2">
                    Logout
                  </Button>
                </AlertDescription>
              </Alert>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Buscar Candidatos</Label>
                  <Button 
                    onClick={handleGetCandidatos} 
                    disabled={loading}
                    className="w-full"
                  >
                    {loading ? 'Carregando...' : 'Buscar Candidatos'}
                  </Button>
                </div>
                
                <div className="space-y-2">
                  <Label>Buscar Vagas</Label>
                  <Button 
                    onClick={handleGetVagas} 
                    disabled={loading}
                    className="w-full"
                  >
                    {loading ? 'Carregando...' : 'Buscar Vagas'}
                  </Button>
                </div>

                <div className="space-y-2">
                  <Label>Debug API</Label>
                  <Button 
                    onClick={handleDebugApi} 
                    disabled={loading}
                    variant="outline"
                    className="w-full"
                  >
                    Debug API
                  </Button>
                </div>
              </div>

              {candidatos.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle>Candidatos Encontrados</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {candidatos.map((candidato) => (
                        <div key={candidato.id} className="flex justify-between items-center p-2 border rounded">
                          <div>
                            <strong>{candidato.name}</strong>
                            <p className="text-sm text-gray-600">{candidato.email}</p>
                          </div>
                          <Badge variant="outline">{candidato.id}</Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {vagas.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle>Vagas Encontradas</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {vagas.map((vaga) => (
                        <div key={vaga.id} className="flex justify-between items-center p-2 border rounded">
                          <div>
                            <strong>{vaga.titulo}</strong>
                            <p className="text-sm text-gray-600">{vaga.descricao}</p>
                            <p className="text-sm text-green-600">R$ {vaga.salario}</p>
                          </div>
                          <Badge variant="outline">{vaga.id}</Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          )}

          {api.error && (
            <Alert variant="destructive">
              <AlertDescription>
                Erro: {api.error}
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>📋 Funcionalidades Implementadas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="space-y-2">
              <h4 className="font-semibold">🔐 Autenticação</h4>
              <ul className="text-sm space-y-1">
                <li>✅ Login Candidato</li>
                <li>✅ Login Empresa</li>
                <li>✅ Cadastro Candidato</li>
                <li>✅ Cadastro Empresa</li>
                <li>✅ Rate Limiting</li>
              </ul>
            </div>

            <div className="space-y-2">
              <h4 className="font-semibold">👤 Candidatos</h4>
              <ul className="text-sm space-y-1">
                <li>✅ Listar Todos</li>
                <li>✅ Buscar por ID</li>
                <li>✅ Atualizar</li>
                <li>✅ Deletar</li>
                <li>✅ Candidatar-se</li>
              </ul>
            </div>

            <div className="space-y-2">
              <h4 className="font-semibold">🏢 Empresas</h4>
              <ul className="text-sm space-y-1">
                <li>✅ Listar Contratantes</li>
                <li>✅ Buscar por ID</li>
                <li>✅ Atualizar</li>
                <li>✅ Deletar</li>
                <li>✅ Gerenciar Colaboradores</li>
              </ul>
            </div>

            <div className="space-y-2">
              <h4 className="font-semibold">💼 Vagas</h4>
              <ul className="text-sm space-y-1">
                <li>✅ Criar Vaga</li>
                <li>✅ Listar Todas</li>
                <li>✅ Buscar por ID</li>
                <li>✅ Atualizar</li>
                <li>✅ Deletar</li>
                <li>✅ Vagas do Candidato</li>
              </ul>
            </div>

            <div className="space-y-2">
              <h4 className="font-semibold">📅 Eventos</h4>
              <ul className="text-sm space-y-1">
                <li>✅ Criar Evento</li>
                <li>✅ Listar Eventos</li>
                <li>✅ Deletar Evento</li>
                <li>✅ Criar Calendário</li>
                <li>✅ Buscar Calendário</li>
              </ul>
            </div>

            <div className="space-y-2">
              <h4 className="font-semibold">🛡️ Segurança</h4>
              <ul className="text-sm space-y-1">
                <li>✅ JWT Tokens</li>
                <li>✅ Rate Limiting</li>
                <li>✅ CORS Configurado</li>
                <li>✅ Headers Seguros</li>
                <li>✅ Validação Input</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ApiIntegrationExample;
