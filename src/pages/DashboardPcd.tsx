import { useState, useEffect, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { 
  Briefcase,
  Calendar,
  LogOut,
  RefreshCw,
  AlertCircle,
  Filter
} from "lucide-react";
import { ProfileEditModal } from "@/components/ProfileEditModal";
import { VagaCard } from "@/components/VagaCard";
import { CandidaturaCard } from "@/components/CandidaturaCard";
import { PerfilResumo } from "@/components/PerfilResumo";
import { FiltrosRapidos, FiltrosState } from "@/components/FiltrosRapidos";
import { useAuth } from "@/hooks/useAuth";
import { useApi } from "@/hooks/useApi";
import { jobsService, candidatesService } from "@/services";
import { Vaga } from "@/services/jobs";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

// Interface estendida para o usuário
interface UserExtended {
  id: string;
  name: string;
  email: string;
  profissao?: string;
  localizacao?: string;
  nivel_experiencia?: string;
  completude_perfil?: number;
}

const DashboardPcd = () => {
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [filtros, setFiltros] = useState<FiltrosState>({
    localizacao: "",
    tiposVaga: []
  });
  const [vagasCandidatadas, setVagasCandidatadas] = useState<Set<string>>(new Set());
  
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  
  // Estados para dados da API
  const vagasApi = useApi<Vaga[]>();
  const candidaturasApi = useApi<Vaga[]>();

  // Carregar dados iniciais
  useEffect(() => {
    const carregarDados = async () => {
      if (!user?.id) return;
      
      try {
        // Carregar vagas disponíveis
        await vagasApi.execute(() => jobsService.getAllVagas());
        
        // Carregar candidaturas do usuário
        await candidaturasApi.execute(() => jobsService.getVagasByCandidato(user.id));
        
        // Atualizar lista de vagas candidatadas
        if (candidaturasApi.data) {
          const candidaturasIds = new Set(candidaturasApi.data.map(c => c.id));
          setVagasCandidatadas(candidaturasIds);
        }
      } catch (error) {
        console.error("Erro ao carregar dados:", error);
      }
    };

    if (user?.id) {
      carregarDados();
    }
  }, [user?.id, vagasApi, candidaturasApi]);

  // Função para candidatar-se a uma vaga
  const candidatarVaga = async (vagaId: string) => {
    if (!user?.id) return;
    
    try {
      await candidatesService.candidatarVaga(user.id, { id_vaga: vagaId });
      toast.success("Candidatura realizada com sucesso!");
      
      // Atualizar estado local
      setVagasCandidatadas(prev => new Set([...prev, vagaId]));
      
      // Recarregar candidaturas
      candidaturasApi.execute(() => jobsService.getVagasByCandidato(user.id));
    } catch (error: unknown) {
      const errorMessage = error instanceof Error && 'response' in error 
        ? (error as { response?: { data?: { message?: string } } }).response?.data?.message 
        : "Erro ao se candidatar";
      toast.error(errorMessage);
    }
  };

  // Função para logout
  const handleLogout = () => {
    logout();
    navigate("/");
  };

  // Dados do perfil com fallbacks
  const userExtended = user as UserExtended;
  const perfilResumo = {
    nome: userExtended?.name || "Usuário",
    profissao: userExtended?.profissao || "Profissão não informada",
    localizacao: userExtended?.localizacao || "Local não informado",
    nivelExperiencia: userExtended?.nivel_experiencia || "Não informado",
    completude: userExtended?.completude_perfil || 0
  };

  // Filtrar vagas baseado nos filtros aplicados
  const vagasFiltradas = useMemo(() => {
    if (!vagasApi.data) return [];
    
    return vagasApi.data.filter(vaga => {
      // Filtro por localização
      if (filtros.localizacao && !vaga.localidade?.toLowerCase().includes(filtros.localizacao.toLowerCase())) {
        return false;
      }
      
      // Filtro por tipo de vaga (implementar quando tiver campo tipo na API)
      // Por enquanto, retorna todas as vagas que passaram no filtro de localização
      return true;
    });
  }, [vagasApi.data, filtros]);

  // Função para aplicar filtros
  const handleAplicarFiltros = (novosFiltros: FiltrosState) => {
    setFiltros(novosFiltros);
  };

  // Função para atualizar dados
  const handleAtualizarDados = async () => {
    if (!user?.id) return;
    
    try {
      // Carregar vagas disponíveis
      await vagasApi.execute(() => jobsService.getAllVagas());
      
      // Carregar candidaturas do usuário
      await candidaturasApi.execute(() => jobsService.getVagasByCandidato(user.id));
      
      // Atualizar lista de vagas candidatadas
      if (candidaturasApi.data) {
        const candidaturasIds = new Set(candidaturasApi.data.map(c => c.id));
        setVagasCandidatadas(candidaturasIds);
      }
    } catch (error) {
      console.error("Erro ao carregar dados:", error);
    }
  };


  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Dashboard PCD</h1>
              <p className="text-muted-foreground">Encontre oportunidades inclusivas</p>
            </div>
            <div className="flex items-center gap-3">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleAtualizarDados}
                disabled={vagasApi.loading || candidaturasApi.loading}
                className="gap-2"
              >
                <RefreshCw className={`w-4 h-4 ${(vagasApi.loading || candidaturasApi.loading) ? 'animate-spin' : ''}`} />
                Atualizar
              </Button>
              <Avatar>
                <AvatarImage src="/placeholder-avatar.jpg" alt={perfilResumo.nome} />
                <AvatarFallback>{perfilResumo.nome.charAt(0).toUpperCase()}</AvatarFallback>
              </Avatar>
              <div className="text-right">
                <p className="font-medium text-foreground">{perfilResumo.nome}</p>
                <p className="text-sm text-muted-foreground">{perfilResumo.profissao}</p>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleLogout}
                className="gap-2"
              >
                <LogOut className="w-4 h-4" />
                Sair
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Painel Lateral */}
          <aside className="lg:col-span-1 space-y-4">
            {/* Resumo do Perfil */}
            <PerfilResumo
              nome={perfilResumo.nome}
              profissao={perfilResumo.profissao}
              localizacao={perfilResumo.localizacao}
              nivelExperiencia={perfilResumo.nivelExperiencia}
              completude={perfilResumo.completude}
              onEditProfile={() => setIsProfileModalOpen(true)}
            />

            {/* Filtros Rápidos */}
            <FiltrosRapidos
              onAplicarFiltros={handleAplicarFiltros}
              isLoading={vagasApi.loading}
            />
          </aside>

          {/* Conteúdo Principal */}
          <main className="lg:col-span-3 space-y-6">
            {/* Vagas Disponíveis */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Briefcase className="w-5 h-5" />
                    Vagas Disponíveis
                    {vagasFiltradas.length > 0 && (
                      <span className="text-sm text-muted-foreground">
                        ({vagasFiltradas.length} vaga{vagasFiltradas.length !== 1 ? 's' : ''})
                      </span>
                    )}
                  </CardTitle>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={handleAtualizarDados}
                    disabled={vagasApi.loading}
                    className="gap-2"
                  >
                    <RefreshCw className={`w-4 h-4 ${vagasApi.loading ? 'animate-spin' : ''}`} />
                    {vagasApi.loading ? "Carregando..." : "Atualizar"}
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {vagasApi.loading ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                    <span className="ml-2">Carregando vagas...</span>
                  </div>
                ) : vagasApi.error ? (
                  <div className="text-center py-8">
                    <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
                    <p className="text-red-500 mb-2">Erro ao carregar vagas</p>
                    <p className="text-sm text-muted-foreground mb-4">{vagasApi.error}</p>
                    <Button variant="outline" onClick={handleAtualizarDados}>
                      Tentar novamente
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {vagasFiltradas.map((vaga) => (
                      <VagaCard
                        key={vaga.id}
                        vaga={vaga}
                        onCandidatar={candidatarVaga}
                        isCandidatado={vagasCandidatadas.has(vaga.id)}
                        isLoading={vagasApi.loading}
                      />
                    ))}
                    {vagasFiltradas.length === 0 && vagasApi.data && vagasApi.data.length > 0 && (
                      <div className="text-center py-8 text-muted-foreground">
                        <Filter className="w-12 h-12 mx-auto mb-4 opacity-50" />
                        <p>Nenhuma vaga encontrada com os filtros aplicados</p>
                        <p className="text-sm">Tente ajustar os filtros para ver mais resultados</p>
                      </div>
                    )}
                    {vagasApi.data?.length === 0 && (
                      <div className="text-center py-8 text-muted-foreground">
                        <Briefcase className="w-12 h-12 mx-auto mb-4 opacity-50" />
                        <p>Nenhuma vaga disponível no momento</p>
                        <p className="text-sm">Volte mais tarde para ver novas oportunidades</p>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Histórico de Candidaturas */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    Minhas Candidaturas
                    {candidaturasApi.data && candidaturasApi.data.length > 0 && (
                      <span className="text-sm text-muted-foreground">
                        ({candidaturasApi.data.length} candidatura{candidaturasApi.data.length !== 1 ? 's' : ''})
                      </span>
                    )}
                  </CardTitle>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={handleAtualizarDados}
                    disabled={candidaturasApi.loading}
                    className="gap-2"
                  >
                    <RefreshCw className={`w-4 h-4 ${candidaturasApi.loading ? 'animate-spin' : ''}`} />
                    {candidaturasApi.loading ? "Carregando..." : "Atualizar"}
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {candidaturasApi.loading ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                    <span className="ml-2">Carregando candidaturas...</span>
                  </div>
                ) : candidaturasApi.error ? (
                  <div className="text-center py-8">
                    <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
                    <p className="text-red-500 mb-2">Erro ao carregar candidaturas</p>
                    <p className="text-sm text-muted-foreground mb-4">{candidaturasApi.error}</p>
                    <Button variant="outline" onClick={handleAtualizarDados}>
                      Tentar novamente
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {candidaturasApi.data?.map((candidatura) => (
                      <CandidaturaCard
                        key={candidatura.id}
                        candidatura={candidatura}
                      />
                    ))}
                    {candidaturasApi.data?.length === 0 && (
                      <div className="text-center py-8 text-muted-foreground">
                        <Calendar className="w-12 h-12 mx-auto mb-4 opacity-50" />
                        <p>Você ainda não se candidatou a nenhuma vaga</p>
                        <p className="text-sm">Explore as vagas disponíveis acima para começar</p>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </main>
        </div>
      </div>

      <ProfileEditModal 
        open={isProfileModalOpen}
        onOpenChange={setIsProfileModalOpen}
      />
    </div>
  );
};

export default DashboardPcd;