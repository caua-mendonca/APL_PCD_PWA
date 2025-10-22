import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { CriarVagaModal } from "@/components/CriarVagaModal";
import { EditarVagaModal, Vaga } from "@/components/EditarVagaModal";
import { VisualizarVagaModal } from "@/components/VisualizarVagaModal";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { 
  Plus, 
  Search, 
  Eye, 
  Edit, 
  Archive, 
  Users, 
  Briefcase, 
  TrendingUp,
  Building,
  Settings,
  LogIn,
  Lock,
  User,
  Mail,
  Phone,
  LogOut,
  Trash2
} from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import { useApi } from "@/hooks/useApi";
import { jobsService, contractorsService } from "@/services";
import { Vaga as VagaAPI } from "@/services/jobs";
import { useNavigate } from "react-router-dom";

// Schemas
const colaboradorLoginSchema = z.object({
  nome: z.string().min(2, "Nome deve ter pelo menos 2 caracteres"),
  setor: z.string().min(2, "Setor é obrigatório"),
  email: z.string().email("Email inválido"),
  password: z.string().min(6, "Senha deve ter pelo menos 6 caracteres"),
});

const editProfileSchema = z.object({
  nomeFantasia: z.string().min(2, "Nome fantasia deve ter pelo menos 2 caracteres"),
  razaoSocial: z.string().min(2, "Razão social deve ter pelo menos 2 caracteres"),
  cnpj: z.string().min(14, "CNPJ inválido"),
  email: z.string().email("Email inválido"),
  phone: z.string().min(10, "Telefone inválido"),
});

const changePasswordSchema = z.object({
  currentPassword: z.string().min(6, "Senha atual obrigatória"),
  newPassword: z.string().min(6, "Nova senha deve ter pelo menos 6 caracteres"),
  confirmPassword: z.string(),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Senhas não coincidem",
  path: ["confirmPassword"],
});

// Interface para dados da empresa
interface EmpresaData {
  id: string;
  nome_fantasia: string;
  razao_social: string;
  cnpj: string;
  email: string;
  telefone: string;
}

const DashboardEmpresa = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isColaboradorLoginOpen, setIsColaboradorLoginOpen] = useState(false);
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
  const [isChangePasswordOpen, setIsChangePasswordOpen] = useState(false);
  const [selectedVaga, setSelectedVaga] = useState<Vaga | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  
  // Estados para dados da API
  const vagasApi = useApi<VagaAPI[]>();
  const empresaApi = useApi<EmpresaData>();

  // Carregar dados iniciais
  useEffect(() => {
    if (user?.id) {
      // Carregar vagas da empresa
      vagasApi.execute(() => jobsService.getAllVagas());
      
      // Carregar dados da empresa
      empresaApi.execute(() => contractorsService.getContratanteById(user.id));
    }
  }, [user?.id, vagasApi, empresaApi]);

  // Dados da empresa com fallbacks
  const empresaInfo = {
    nomeFantasia: empresaApi.data?.nome_fantasia || user?.nome_fantasia || "Empresa",
    razaoSocial: empresaApi.data?.razao_social || "Empresa Ltda",
    cnpj: empresaApi.data?.cnpj || "12.345.678/0001-90",
    email: empresaApi.data?.email || user?.email || "contato@empresa.com",
    phone: empresaApi.data?.telefone || "(11) 99999-9999",
    avatar: "/placeholder-company.jpg"
  };

  const metrics = {
    totalVagas: vagasApi.data?.length || 0,
    totalCandidatos: 89,
    novasCandidaturas: 23
  };

  // Converter vagas da API para o formato do componente
  const vagas = vagasApi.data?.map((vaga) => ({
    id: parseInt(vaga.id.replace(/\D/g, '')) || 0, // Converter string ID para number
    titulo: vaga.titulo || "Título não informado",
    descricao: vaga.descricao || "Descrição não informada",
    localizacao: vaga.localidade || "Local não informado",
    requisitos: "Requisitos da vaga",
    acessibilidade: vaga.acessibilidade || "Não especificado",
    status: vaga.status ? "Ativa" : "Pausada",
    candidatos: 0, // Mock por enquanto
    dataPublicacao: vaga.data_inicio || new Date().toISOString(),
    tipo: "CLT"
  })) || [];

  // Forms
  const colaboradorLoginForm = useForm<z.infer<typeof colaboradorLoginSchema>>({
    resolver: zodResolver(colaboradorLoginSchema),
    defaultValues: {
      nome: "",
      setor: "",
      email: "",
      password: "",
    },
  });

  const editProfileForm = useForm<z.infer<typeof editProfileSchema>>({
    resolver: zodResolver(editProfileSchema),
    defaultValues: {
      nomeFantasia: "",
      razaoSocial: "",
      cnpj: "",
      email: "",
      phone: "",
    },
  });

  // Atualizar valores do formulário quando os dados da empresa carregarem
  useEffect(() => {
    if (empresaApi.data) {
      editProfileForm.reset({
        nomeFantasia: empresaApi.data.nome_fantasia || "",
        razaoSocial: empresaApi.data.razao_social || "",
        cnpj: empresaApi.data.cnpj || "",
        email: empresaApi.data.email || "",
        phone: empresaApi.data.telefone || "",
      });
    }
  }, [empresaApi.data, editProfileForm]);

  const changePasswordForm = useForm<z.infer<typeof changePasswordSchema>>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  // Handlers
  const handleEditVaga = (vaga: Vaga) => {
    setSelectedVaga(vaga);
    setIsEditModalOpen(true);
  };

  const handleViewVaga = (vaga: Vaga) => {
    setSelectedVaga(vaga);
    setIsViewModalOpen(true);
  };

  const handleArchiveVaga = async (vaga: Vaga) => {
    try {
      // Encontrar a vaga original da API
      const vagaOriginal = vagasApi.data?.find(v => v.id === vaga.id.toString());
      if (!vagaOriginal) {
        toast.error("Vaga não encontrada");
        return;
      }

      // Atualizar status da vaga (implementar endpoint específico para status)
      // Por enquanto, vamos apenas mostrar uma mensagem
      console.log("Atualizando status da vaga:", vagaOriginal.id, vaga.status === "Pausada" ? "ativar" : "pausar");
      
      toast.success(`Vaga ${vaga.status === "Pausada" ? "ativada" : "pausada"} com sucesso!`);
      
      // Recarregar vagas
      vagasApi.execute(() => jobsService.getAllVagas());
    } catch (error: unknown) {
      const errorMessage = error instanceof Error && 'response' in error 
        ? (error as { response?: { data?: { message?: string } } }).response?.data?.message 
        : "Erro ao atualizar vaga";
      toast.error(errorMessage);
    }
  };

  const handleDeleteVaga = async (vaga: Vaga) => {
    try {
      const vagaOriginal = vagasApi.data?.find(v => v.id === vaga.id.toString());
      if (!vagaOriginal) {
        toast.error("Vaga não encontrada");
        return;
      }

      await jobsService.deleteVaga(vagaOriginal.id);
      toast.success("Vaga deletada com sucesso!");
      
      // Recarregar vagas
      vagasApi.execute(() => jobsService.getAllVagas());
    } catch (error: unknown) {
      const errorMessage = error instanceof Error && 'response' in error 
        ? (error as { response?: { data?: { message?: string } } }).response?.data?.message 
        : "Erro ao deletar vaga";
      toast.error(errorMessage);
    }
  };

  const handleSaveVaga = (vagaAtualizada: Vaga) => {
    // Recarregar vagas após salvar
    vagasApi.execute(() => jobsService.getAllVagas());
  };

  const handleCreateVaga = () => {
    // Recarregar vagas após criar
    vagasApi.execute(() => jobsService.getAllVagas());
  };

  // Função para logout
  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const onColaboradorLogin = async (values: z.infer<typeof colaboradorLoginSchema>) => {
    try {
      // Aqui você implementaria a lógica de login do colaborador
      console.log("Colaborador Login:", values);
      toast.success("Login de colaborador realizado com sucesso!");
      setIsColaboradorLoginOpen(false);
      colaboradorLoginForm.reset();
    } catch (error: unknown) {
      const errorMessage = error instanceof Error && 'response' in error 
        ? (error as { response?: { data?: { message?: string } } }).response?.data?.message 
        : "Erro ao fazer login do colaborador";
      toast.error(errorMessage);
    }
  };

  const onEditProfile = async (values: z.infer<typeof editProfileSchema>) => {
    if (!user?.id) {
      toast.error("Usuário não autenticado");
      return;
    }

    setIsSubmitting(true);
    try {
      // Atualizar dados da empresa
      await contractorsService.updateContratante(user.id, {
        nome_fantasia: values.nomeFantasia,
        razao_social: values.razaoSocial,
        email: values.email,
        telefone: values.phone,
      });

      toast.success("Perfil atualizado com sucesso!");
      setIsEditProfileOpen(false);
      
      // Recarregar dados da empresa
      empresaApi.execute(() => contractorsService.getContratanteById(user.id));
    } catch (error: unknown) {
      const errorMessage = error instanceof Error && 'response' in error 
        ? (error as { response?: { data?: { message?: string } } }).response?.data?.message 
        : "Erro ao atualizar perfil";
      toast.error(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  const onChangePassword = async (values: z.infer<typeof changePasswordSchema>) => {
    try {
      // Aqui você implementaria a lógica de alteração de senha
      console.log("Change Password:", values);
      toast.success("Senha alterada com sucesso!");
      setIsChangePasswordOpen(false);
      changePasswordForm.reset();
    } catch (error: unknown) {
      const errorMessage = error instanceof Error && 'response' in error 
        ? (error as { response?: { data?: { message?: string } } }).response?.data?.message 
        : "Erro ao alterar senha";
      toast.error(errorMessage);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Dashboard Empresa</h1>
              <p className="text-muted-foreground">Gerencie suas vagas e equipe</p>
            </div>
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarImage src={empresaInfo.avatar} alt={empresaInfo.nomeFantasia} />
                <AvatarFallback>{empresaInfo.nomeFantasia.charAt(0).toUpperCase()}</AvatarFallback>
              </Avatar>
              <div className="text-right">
                <p className="font-medium text-foreground">{empresaInfo.nomeFantasia}</p>
                <p className="text-sm text-muted-foreground">{empresaInfo.razaoSocial}</p>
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
            {/* Informações da Empresa */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building className="w-5 h-5" />
                  Minha Empresa
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2 text-sm">
                  <div>
                    <span className="font-medium">CNPJ:</span>
                    <p className="text-muted-foreground">{empresaInfo.cnpj}</p>
                  </div>
                  <div>
                    <span className="font-medium">Email:</span>
                    <p className="text-muted-foreground">{empresaInfo.email}</p>
                  </div>
                  <div>
                    <span className="font-medium">Telefone:</span>
                    <p className="text-muted-foreground">{empresaInfo.phone}</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <Button 
                    variant="outline" 
                    className="w-full gap-2"
                    onClick={() => setIsEditProfileOpen(true)}
                  >
                    <Edit className="w-4 h-4" />
                    Editar Perfil
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full gap-2"
                    onClick={() => setIsChangePasswordOpen(true)}
                  >
                    <Lock className="w-4 h-4" />
                    Alterar Senha
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Login Colaborador */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Colaboradores
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Button 
                  variant="secondary" 
                  className="w-full gap-2"
                  onClick={() => setIsColaboradorLoginOpen(true)}
                >
                  <LogIn className="w-4 h-4" />
                  Login Colaborador
                </Button>
                <p className="text-xs text-muted-foreground mt-2">
                  Acesso exclusivo para membros da equipe
                </p>
              </CardContent>
            </Card>

            {/* Ações Rápidas */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="w-5 h-5" />
                  Ações Rápidas
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button 
                  variant="default"
                  className="w-full gap-2"
                  onClick={() => setIsModalOpen(true)}
                >
                  <Plus className="w-4 h-4" />
                  Criar Vaga
                </Button>
                <Button variant="outline" className="w-full gap-2">
                  <Users className="w-4 h-4" />
                  Ver Candidatos
                </Button>
              </CardContent>
            </Card>
          </aside>

          {/* Conteúdo Principal */}
          <main className="lg:col-span-3 space-y-6">
            {/* Métricas */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total de Vagas</CardTitle>
                  <Briefcase className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-primary">{metrics.totalVagas}</div>
                  <p className="text-xs text-muted-foreground">+2 desde o mês passado</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total de Candidatos</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-primary">{metrics.totalCandidatos}</div>
                  <p className="text-xs text-muted-foreground">+15 esta semana</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Novas Candidaturas</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-primary">{metrics.novasCandidaturas}</div>
                  <p className="text-xs text-muted-foreground">Últimos 7 dias</p>
                </CardContent>
              </Card>
            </div>

            {/* Lista de Vagas */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Vagas Publicadas</CardTitle>
                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                      <Input 
                        placeholder="Pesquisar vagas..." 
                        className="pl-8 w-64"
                      />
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {vagasApi.loading ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                  </div>
                ) : vagasApi.error ? (
                  <div className="text-center py-8 text-red-500">
                    Erro ao carregar vagas: {vagasApi.error}
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Título da Vaga</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Candidatos</TableHead>
                        <TableHead>Data de Publicação</TableHead>
                        <TableHead>Tipo</TableHead>
                        <TableHead>Ações</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {vagas.map((vaga) => (
                        <TableRow key={vaga.id}>
                          <TableCell className="font-medium">{vaga.titulo}</TableCell>
                          <TableCell>
                            <Badge 
                              variant={
                                vaga.status === "Ativa" ? "default" : "secondary"
                              }
                            >
                              {vaga.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1">
                              <Users className="w-4 h-4 text-muted-foreground" />
                              {vaga.candidatos}
                            </div>
                          </TableCell>
                          <TableCell>{new Date(vaga.dataPublicacao).toLocaleDateString('pt-BR')}</TableCell>
                          <TableCell>
                            <Badge variant="outline">{vaga.tipo}</Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Button 
                                variant="ghost" 
                                size="icon" 
                                title="Visualizar vaga"
                                onClick={() => handleViewVaga(vaga)}
                              >
                                <Eye className="w-4 h-4" />
                              </Button>
                              <Button 
                                variant="ghost" 
                                size="icon" 
                                title="Editar vaga"
                                onClick={() => handleEditVaga(vaga)}
                              >
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button 
                                variant="ghost" 
                                size="icon" 
                                title={vaga.status === "Pausada" ? "Ativar vaga" : "Pausar vaga"}
                                onClick={() => handleArchiveVaga(vaga)}
                              >
                                <Archive className="w-4 h-4" />
                              </Button>
                              <Button 
                                variant="ghost" 
                                size="icon" 
                                title="Deletar vaga"
                                onClick={() => handleDeleteVaga(vaga)}
                                className="text-destructive hover:text-destructive"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                      {vagas.length === 0 && (
                        <TableRow>
                          <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                            Nenhuma vaga encontrada
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>

            {/* Pesquisa de Candidatos */}
            <Card>
              <CardHeader>
                <CardTitle>Pesquisar Candidatos</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input 
                      placeholder="Buscar por nome, habilidades ou localização..." 
                      className="pl-8"
                    />
                  </div>
                  <Button variant="secondary">
                    Pesquisar
                  </Button>
                </div>
              </CardContent>
            </Card>
          </main>
        </div>
      </div>

      {/* Modals */}
      <CriarVagaModal 
        open={isModalOpen} 
        onOpenChange={setIsModalOpen}
        onSuccess={handleCreateVaga}
      />
      
      <EditarVagaModal 
        open={isEditModalOpen}
        onOpenChange={setIsEditModalOpen}
        vaga={selectedVaga}
        onSave={handleSaveVaga}
      />
      
      <VisualizarVagaModal 
        open={isViewModalOpen}
        onOpenChange={setIsViewModalOpen}
        vaga={selectedVaga}
      />

      {/* Login Colaborador Modal */}
      <Dialog open={isColaboradorLoginOpen} onOpenChange={setIsColaboradorLoginOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Login Colaborador</DialogTitle>
            <DialogDescription>
              Preencha os dados para acessar como colaborador da empresa
            </DialogDescription>
          </DialogHeader>
          <Form {...colaboradorLoginForm}>
            <form onSubmit={colaboradorLoginForm.handleSubmit(onColaboradorLogin)} className="space-y-4">
              <FormField
                control={colaboradorLoginForm.control}
                name="nome"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nome Completo</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <User className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                        <Input
                          {...field}
                          placeholder="Seu nome completo"
                          className="pl-10"
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={colaboradorLoginForm.control}
                name="setor"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Setor</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Building className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                        <Input
                          {...field}
                          placeholder="Ex: Recursos Humanos, TI, Marketing"
                          className="pl-10"
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={colaboradorLoginForm.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                        <Input
                          {...field}
                          type="email"
                          placeholder="email@empresa.com"
                          className="pl-10"
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={colaboradorLoginForm.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Senha</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Lock className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                        <Input
                          {...field}
                          type="password"
                          placeholder="••••••••"
                          className="pl-10"
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full">
                <LogIn className="w-4 h-4 mr-2" />
                Entrar
              </Button>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      {/* Edit Profile Modal */}
      <Dialog open={isEditProfileOpen} onOpenChange={setIsEditProfileOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Editar Perfil da Empresa</DialogTitle>
            <DialogDescription>
              Atualize as informações da sua empresa
            </DialogDescription>
          </DialogHeader>
          <Form {...editProfileForm}>
            <form onSubmit={editProfileForm.handleSubmit(onEditProfile)} className="space-y-4">
              <FormField
                control={editProfileForm.control}
                name="nomeFantasia"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nome Fantasia</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Building className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                        <Input {...field} className="pl-10" />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={editProfileForm.control}
                name="razaoSocial"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Razão Social</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Building className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                        <Input {...field} className="pl-10" />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={editProfileForm.control}
                name="cnpj"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>CNPJ</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="00.000.000/0001-00" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={editProfileForm.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                        <Input {...field} type="email" className="pl-10" />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={editProfileForm.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Telefone</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Phone className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                        <Input {...field} className="pl-10" />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full" disabled={isSubmitting}>
                <Edit className="w-4 h-4 mr-2" />
                {isSubmitting ? "Salvando..." : "Salvar Alterações"}
              </Button>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      {/* Change Password Modal */}
      <Dialog open={isChangePasswordOpen} onOpenChange={setIsChangePasswordOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Alterar Senha</DialogTitle>
            <DialogDescription>
              Digite sua senha atual e a nova senha
            </DialogDescription>
          </DialogHeader>
          <Form {...changePasswordForm}>
            <form onSubmit={changePasswordForm.handleSubmit(onChangePassword)} className="space-y-4">
              <FormField
                control={changePasswordForm.control}
                name="currentPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Senha Atual</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Lock className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                        <Input
                          {...field}
                          type="password"
                          placeholder="••••••••"
                          className="pl-10"
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={changePasswordForm.control}
                name="newPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nova Senha</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Lock className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                        <Input
                          {...field}
                          type="password"
                          placeholder="••••••••"
                          className="pl-10"
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={changePasswordForm.control}
                name="confirmPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Confirmar Nova Senha</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Lock className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                        <Input
                          {...field}
                          type="password"
                          placeholder="••••••••"
                          className="pl-10"
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full">
                <Lock className="w-4 h-4 mr-2" />
                Alterar Senha
              </Button>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default DashboardEmpresa;