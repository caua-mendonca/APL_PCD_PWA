import { useState, useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Search, MapPin, Clock, Building2, Users, ArrowLeft, Home, Filter, RefreshCw, AlertCircle, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { useApi } from "@/hooks/useApi";
import { jobsService } from "@/services";
import { Vaga } from "@/services/jobs";
import { VagaCard } from "@/components/VagaCard";

// Schema de validação para candidatura
const candidaturaSchema = z.object({
  rua: z.string().min(1, "Rua é obrigatória"),
  numero: z.string().min(1, "Número da casa é obrigatório"),
  cep: z.string().min(8, "CEP deve ter 8 dígitos").max(9, "CEP inválido"),
  endereco: z.string().min(1, "Endereço completo é obrigatório"),
});

const Vagas = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterLocation, setFilterLocation] = useState("all");
  const [filterType, setFilterType] = useState("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedVaga, setSelectedVaga] = useState<Vaga | null>(null);

  // API hook para carregar vagas
  const vagasApi = useApi<Vaga[]>();

  // Carregar vagas na inicialização
  useEffect(() => {
    vagasApi.execute(() => jobsService.getAllVagas());
  }, [vagasApi]);

  const candidaturaForm = useForm<z.infer<typeof candidaturaSchema>>({
    resolver: zodResolver(candidaturaSchema),
    defaultValues: {
      rua: "",
      numero: "",
      cep: "",
      endereco: "",
    },
  });

  // Filtrar vagas baseado nos filtros aplicados
  const vagasFiltradas = useMemo(() => {
    if (!vagasApi.data) return [];
    
    return vagasApi.data.filter(vaga => {
      // Filtro por termo de busca
      if (searchTerm && !vaga.titulo?.toLowerCase().includes(searchTerm.toLowerCase()) && 
          !vaga.descricao?.toLowerCase().includes(searchTerm.toLowerCase())) {
        return false;
      }
      
      // Filtro por localização
      if (filterLocation !== "all" && !vaga.localidade?.toLowerCase().includes(filterLocation.toLowerCase())) {
        return false;
      }
      
      // Filtro por tipo (implementar quando tiver campo tipo na API)
      // Por enquanto, retorna todas as vagas que passaram nos outros filtros
      return true;
    });
  }, [vagasApi.data, searchTerm, filterLocation, filterType]);

  const onCandidatar = (values: z.infer<typeof candidaturaSchema>) => {
    console.log("Candidatura:", values);
    toast.success("Candidatura realizada com sucesso!");
    setIsModalOpen(false);
    candidaturaForm.reset();
  };

  const handleVagaClick = (vaga: Vaga) => {
    setSelectedVaga(vaga);
    setIsModalOpen(true);
  };

  const handleAtualizarVagas = () => {
    vagasApi.execute(() => jobsService.getAllVagas());
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" asChild>
                <Link to="/" className="flex items-center gap-2">
                  <ArrowLeft className="w-4 h-4" />
                  Voltar
                </Link>
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Vagas Disponíveis</h1>
                <p className="text-muted-foreground">Encontre oportunidades inclusivas</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                size="sm"
                onClick={handleAtualizarVagas}
                disabled={vagasApi.loading}
                className="gap-2"
              >
                <RefreshCw className={`w-4 h-4 ${vagasApi.loading ? 'animate-spin' : ''}`} />
                {vagasApi.loading ? "Carregando..." : "Atualizar"}
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        {/* Filtros */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="w-5 h-5" />
              Filtros
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar por título ou descrição..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <Select value={filterLocation} onValueChange={setFilterLocation}>
                <SelectTrigger>
                  <SelectValue placeholder="Localização" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas as localizações</SelectItem>
                  <SelectItem value="são paulo">São Paulo, SP</SelectItem>
                  <SelectItem value="rio de janeiro">Rio de Janeiro, RJ</SelectItem>
                  <SelectItem value="belo horizonte">Belo Horizonte, MG</SelectItem>
                  <SelectItem value="porto alegre">Porto Alegre, RS</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger>
                  <SelectValue placeholder="Tipo de vaga" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os tipos</SelectItem>
                  <SelectItem value="CLT">CLT</SelectItem>
                  <SelectItem value="PJ">PJ</SelectItem>
                  <SelectItem value="Estágio">Estágio</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Lista de Vagas */}
        <div className="space-y-4">
          {vagasApi.loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-primary" />
                <p className="text-muted-foreground">Carregando vagas...</p>
              </div>
            </div>
          ) : vagasApi.error ? (
            <div className="text-center py-12">
              <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
              <p className="text-red-500 mb-2">Erro ao carregar vagas</p>
              <p className="text-sm text-muted-foreground mb-4">{vagasApi.error}</p>
              <Button variant="outline" onClick={handleAtualizarVagas}>
                Tentar novamente
              </Button>
            </div>
          ) : (
            <>
              {vagasFiltradas.length > 0 ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground">
                      {vagasFiltradas.length} vaga{vagasFiltradas.length !== 1 ? 's' : ''} encontrada{vagasFiltradas.length !== 1 ? 's' : ''}
                    </p>
                  </div>
                  
                  {vagasFiltradas.map((vaga) => (
                    <VagaCard
                      key={vaga.id}
                      vaga={vaga}
                      onCandidatar={() => handleVagaClick(vaga)}
                      onVisualizar={() => handleVagaClick(vaga)}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Building2 className="w-12 h-12 mx-auto mb-4 text-muted-foreground opacity-50" />
                  <p className="text-muted-foreground mb-2">
                    {searchTerm || filterLocation !== "all" || filterType !== "all" 
                      ? "Nenhuma vaga encontrada com os filtros aplicados" 
                      : "Nenhuma vaga disponível no momento"
                    }
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {searchTerm || filterLocation !== "all" || filterType !== "all" 
                      ? "Tente ajustar os filtros para ver mais resultados" 
                      : "Volte mais tarde para ver novas oportunidades"
                    }
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Modal de Candidatura */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Candidatar-se à Vaga</DialogTitle>
            <DialogDescription>
              {selectedVaga && `Preencha seus dados para se candidatar à vaga: ${selectedVaga.titulo}`}
            </DialogDescription>
          </DialogHeader>
          
          <Form {...candidaturaForm}>
            <form onSubmit={candidaturaForm.handleSubmit(onCandidatar)} className="space-y-4">
              <FormField
                control={candidaturaForm.control}
                name="rua"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Rua</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Nome da rua" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={candidaturaForm.control}
                name="numero"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Número</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Número da casa" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={candidaturaForm.control}
                name="cep"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>CEP</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="00000-000" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={candidaturaForm.control}
                name="endereco"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Endereço Completo</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Endereço completo" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>
                  Cancelar
                </Button>
                <Button type="submit">
                  Candidatar-se
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Vagas;
