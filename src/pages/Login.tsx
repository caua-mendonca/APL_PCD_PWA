import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MaskedInput } from "@/components/ui/masked-input";
import { PasswordInput } from "@/components/ui/password-input";
import { NameInput } from "@/components/ui/name-input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { Users, Building2, ArrowLeft, Mail, Lock, User, MapPin, Phone, Calendar, IdCard, Eye } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useColorblindMode } from "@/hooks/use-colorblind-mode";
import { useAuth } from "@/hooks/useAuth";

// Schemas de validação
const loginSchema = z.object({
  email: z.string().email("Email inválido"),
  password: z.string().min(6, "Senha deve ter pelo menos 6 caracteres"),
});

const pcdSignupSchema = z.object({
  name: z.string()
    .min(2, "Nome deve ter pelo menos 2 caracteres")
    .regex(/^[A-Za-zÀ-ÿ\s]+$/, "Nome deve conter apenas letras e espaços"),
  email: z.string().email("Email inválido"),
  confirmEmail: z.string().email("Email inválido"),
  phone: z.string()
    .min(1, "Telefone é obrigatório")
    .refine((val) => {
      const numbers = val.replace(/\D/g, '');
      return numbers.length === 10 || numbers.length === 11;
    }, "Telefone deve ter 10 ou 11 dígitos"),
  cpf: z.string()
    .min(1, "CPF é obrigatório")
    .refine((val) => {
      const numbers = val.replace(/\D/g, '');
      if (numbers.length !== 11) return false;
      if (/^(\d)\1{10}$/.test(numbers)) return false;
      
      // Validação do CPF
      let sum = 0;
      for (let i = 0; i < 9; i++) {
        sum += parseInt(numbers[i]) * (10 - i);
      }
      let digit1 = 11 - (sum % 11);
      if (digit1 >= 10) digit1 = 0;
      
      if (parseInt(numbers[9]) !== digit1) return false;
      
      sum = 0;
      for (let i = 0; i < 10; i++) {
        sum += parseInt(numbers[i]) * (11 - i);
      }
      let digit2 = 11 - (sum % 11);
      if (digit2 >= 10) digit2 = 0;
      
      return parseInt(numbers[10]) === digit2;
    }, "CPF inválido"),
  birthDate: z.string().min(1, "Data de nascimento é obrigatória"),
  password: z.string()
    .min(8, "Senha deve ter pelo menos 8 caracteres")
    .refine((val) => /[A-Z]/.test(val), "Senha deve conter pelo menos uma letra maiúscula")
    .refine((val) => /[a-z]/.test(val), "Senha deve conter pelo menos uma letra minúscula")
    .refine((val) => /\d/.test(val), "Senha deve conter pelo menos um número")
    .refine((val) => /[@$!%*?&]/.test(val), "Senha deve conter pelo menos um caractere especial (@$!%*?&)"),
  confirmPassword: z.string(),
  deficiencyTypes: z.object({
    motora: z.boolean().default(false),
    auditiva: z.boolean().default(false),
    visual: z.boolean().default(false),
  }).refine((data) => data.motora || data.auditiva || data.visual, {
    message: "Selecione pelo menos um tipo de deficiência",
  }),
  deficiencySubtypes: z.object({
    amputacaoMie: z.boolean().default(false),
    usuarioLibras: z.boolean().default(false),
    baixaVisao: z.boolean().default(false),
  }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Senhas não coincidem",
  path: ["confirmPassword"],
}).refine((data) => data.email === data.confirmEmail, {
  message: "Emails não coincidem", 
  path: ["confirmEmail"],
});

const empresaSignupSchema = z.object({
  nomeFantasia: z.string()
    .min(2, "Nome fantasia deve ter pelo menos 2 caracteres")
    .regex(/^[A-Za-zÀ-ÿ\s]+$/, "Nome fantasia deve conter apenas letras"),
  razaoSocial: z.string()
    .min(2, "Razão social deve ter pelo menos 2 caracteres")
    .regex(/^[A-Za-zÀ-ÿ\s]+$/, "Razão social deve conter apenas letras"),
  cnpj: z.string()
    .min(1, "CNPJ é obrigatório")
    .refine((val) => {
      const numbers = val.replace(/\D/g, '');
      if (numbers.length !== 14) return false;
      if (/^(\d)\1{13}$/.test(numbers)) return false;
      
      // Validação do CNPJ
      const weights1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
      const weights2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
      
      let sum = 0;
      for (let i = 0; i < 12; i++) {
        sum += parseInt(numbers[i]) * weights1[i];
      }
      let digit1 = 11 - (sum % 11);
      if (digit1 >= 10) digit1 = 0;
      
      if (parseInt(numbers[12]) !== digit1) return false;
      
      sum = 0;
      for (let i = 0; i < 13; i++) {
        sum += parseInt(numbers[i]) * weights2[i];
      }
      let digit2 = 11 - (sum % 11);
      if (digit2 >= 10) digit2 = 0;
      
      return parseInt(numbers[13]) === digit2;
    }, "CNPJ inválido"),
  email: z.string().email("Email inválido"),
  password: z.string()
    .min(8, "Senha deve ter pelo menos 8 caracteres")
    .refine((val) => /[A-Z]/.test(val), "Senha deve conter pelo menos uma letra maiúscula")
    .refine((val) => /[a-z]/.test(val), "Senha deve conter pelo menos uma letra minúscula")
    .refine((val) => /\d/.test(val), "Senha deve conter pelo menos um número")
    .refine((val) => /[@$!%*?&]/.test(val), "Senha deve conter pelo menos um caractere especial (@$!%*?&)"),
  confirmPassword: z.string(),
  phone: z.string()
    .min(1, "Telefone é obrigatório")
    .refine((val) => {
      const numbers = val.replace(/\D/g, '');
      return numbers.length === 10 || numbers.length === 11;
    }, "Telefone deve ter 10 ou 11 dígitos"),
  acessibilidade: z.object({
    rampaInclinacao: z.boolean().default(false),
    pisoAntiderrapante: z.boolean().default(false),
    elevadorNivel: z.boolean().default(false),
    interpreteLibras: z.boolean().default(false),
    chatInterno: z.boolean().default(false),
    sinalizacaoContraste: z.boolean().default(false),
    pisoGuia: z.boolean().default(false),
  }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Senhas não coincidem",
  path: ["confirmPassword"],
});

const resetPasswordSchema = z.object({
  email: z.string().email("Email inválido"),
});

const Login = () => {
  const [activeTab, setActiveTab] = useState("pcd");
  const [mode, setMode] = useState<"login" | "signup" | "reset">("login");
  const { colorblindType } = useColorblindMode();
  const { loginCandidato, loginEmpresa, signupCandidato, signupEmpresa } = useAuth();
  const navigate = useNavigate();

  // Forms
  const pcdLoginForm = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
  });

  const empresaLoginForm = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
  });

  const pcdSignupForm = useForm<z.infer<typeof pcdSignupSchema>>({
    resolver: zodResolver(pcdSignupSchema),
    defaultValues: {
      deficiencyTypes: {
        motora: false,
        auditiva: false,
        visual: false,
      },
      deficiencySubtypes: {
        amputacaoMie: false,
        usuarioLibras: false,
        baixaVisao: false,
      },
    },
  });


  const empresaSignupForm = useForm<z.infer<typeof empresaSignupSchema>>({
    resolver: zodResolver(empresaSignupSchema),
    defaultValues: {
      acessibilidade: {
        rampaInclinacao: false,
        pisoAntiderrapante: false,
        elevadorNivel: false,
        interpreteLibras: false,
        chatInterno: false,
        sinalizacaoContraste: false,
        pisoGuia: false,
      },
    },
  });

  const resetPasswordForm = useForm<z.infer<typeof resetPasswordSchema>>({
    resolver: zodResolver(resetPasswordSchema),
  });

  // Handlers
  const onPcdLogin = async (values: z.infer<typeof loginSchema>) => {
    const result = await loginCandidato({
      email: values.email,
      senha: values.password
    });

    if (result.success) {
      toast.success("Login realizado com sucesso!");
      navigate("/dashboard-pcd");
    } else {
      toast.error(result.error || "Erro ao fazer login");
    }
  };

  const onEmpresaLogin = async (values: z.infer<typeof loginSchema>) => {
    const result = await loginEmpresa({
      email: values.email,
      senha: values.password
    });

    if (result.success) {
      toast.success("Login realizado com sucesso!");
      navigate("/dashboard-empresa");
    } else {
      toast.error(result.error || "Erro ao fazer login");
    }
  };

  const onPcdSignup = async (values: z.infer<typeof pcdSignupSchema>) => {
    const result = await signupCandidato({
      name: values.name,
      email: values.email,
      confirme_email: values.confirmEmail,
      senha: values.password,
      confirme_senha: values.confirmPassword,
      telefone: values.phone,
      cpf: values.cpf,
      data_nascimento: values.birthDate,
      def_motora: values.deficiencyTypes.motora,
      def_auditiva: values.deficiencyTypes.auditiva,
      def_visual: values.deficiencyTypes.visual,
      sub_tipo: values.deficiencySubtypes.amputacaoMie ? "SUBT-001" : undefined,
      barreira: values.deficiencySubtypes.usuarioLibras ? "BARR-001" : undefined,
      acessbilidade: values.deficiencySubtypes.baixaVisao ? "ACES-001" : undefined
    });

    if (result.success) {
      toast.success("Cadastro realizado com sucesso!");
      // Redirecionar para o dashboard do PCD após cadastro
      navigate("/dashboard-pcd");
    } else {
      toast.error(result.error || "Erro ao criar conta");
    }
  };

  const onEmpresaSignup = async (values: z.infer<typeof empresaSignupSchema>) => {
    const acessibilidadeArray = [];
    if (values.acessibilidade.rampaInclinacao) acessibilidadeArray.push("ACES-001");
    if (values.acessibilidade.pisoAntiderrapante) acessibilidadeArray.push("ACES-002");
    if (values.acessibilidade.elevadorNivel) acessibilidadeArray.push("ACES-003");
    if (values.acessibilidade.interpreteLibras) acessibilidadeArray.push("ACES-004");
    if (values.acessibilidade.chatInterno) acessibilidadeArray.push("ACES-005");
    if (values.acessibilidade.sinalizacaoContraste) acessibilidadeArray.push("ACES-006");
    if (values.acessibilidade.pisoGuia) acessibilidadeArray.push("ACES-007");

    const result = await signupEmpresa({
      nome_fantasia: values.nomeFantasia,
      razao_social: values.razaoSocial,
      email: values.email,
      confirme_email: values.email,
      senha: values.password,
      confirme_senha: values.confirmPassword,
      cnpj: values.cnpj,
      telefone: values.phone,
      acessibilidade: acessibilidadeArray.join(",")
    });

    if (result.success) {
      toast.success("Cadastro realizado com sucesso!");
      // Redirecionar para o dashboard da empresa após cadastro
      navigate("/dashboard-empresa");
    } else {
      toast.error(result.error || "Erro ao criar conta");
    }
  };

  const onResetPassword = (values: z.infer<typeof resetPasswordSchema>) => {
    console.log("Reset Password:", values);
    toast.success("E-mail de redefinição enviado com sucesso!");
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Back button */}
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar
        </Link>

        <Card className="shadow-elegant">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold">
              {mode === "login" ? "Fazer Login" : mode === "signup" ? "Criar Conta" : "Redefinir Senha"}
            </CardTitle>
            <CardDescription>
              {mode === "login" 
                ? "Escolha seu tipo de conta para continuar"
                : mode === "signup" 
                ? "Preencha os dados para criar sua conta"
                : "Digite seu email para receber as instruções"
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            {mode === "reset" ? (
              <div className="space-y-4">
                <Form {...resetPasswordForm}>
                  <form onSubmit={resetPasswordForm.handleSubmit(onResetPassword)} className="space-y-4">
                    <FormField
                      control={resetPasswordForm.control}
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
                                placeholder="seu.email@exemplo.com"
                                className="pl-10"
                              />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" className="w-full text-primary-foreground font-semibold shadow-soft hover:shadow-hover hover:scale-105 transition-all duration-300 border-0" size="lg" variant="hero">
                      <Mail className="w-4 h-4 mr-2" />
                      Enviar email de redefinição
                    </Button>
                  </form>
                </Form>
                
                <div className="text-center">
                  <span className="text-sm text-muted-foreground">
                    Lembrou da senha?{" "}
                    <button 
                      onClick={() => setMode("login")}
                      className="text-primary hover:text-primary/80 transition-colors font-medium"
                    >
                      Voltar ao login
                    </button>
                  </span>
                </div>
              </div>
            ) : (
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="pcd" className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    PCD
                  </TabsTrigger>
                  <TabsTrigger value="empresa" className="flex items-center gap-2">
                    <Building2 className="w-4 h-4" />
                    Empresa
                  </TabsTrigger>
                </TabsList>

              <TabsContent value="pcd" className="space-y-4 mt-6">
                {mode === "login" ? (
                  <Form {...pcdLoginForm}>
                    <form onSubmit={pcdLoginForm.handleSubmit(onPcdLogin)} className="space-y-4">
                      <FormField
                        control={pcdLoginForm.control}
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
                                  placeholder="seu.email@exemplo.com"
                                  className="pl-10"
                                />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={pcdLoginForm.control}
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
                      <Button type="submit" className="w-full text-primary-foreground font-semibold shadow-soft hover:shadow-hover hover:scale-105 transition-all duration-300 border-0" size="lg" variant="hero">
                        <Users className="w-4 h-4 mr-2" />
                        Entrar como PCD
                      </Button>
                    </form>
                  </Form>
                ) : (
                  <Form {...pcdSignupForm}>
                    <form onSubmit={pcdSignupForm.handleSubmit(onPcdSignup)} className="space-y-4">
                      <FormField
                        control={pcdSignupForm.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Nome completo</FormLabel>
                            <FormControl>
                              <NameInput
                                {...field}
                                placeholder="Seu nome completo"
                                icon={<User className="w-4 h-4" />}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <div className="grid grid-cols-2 gap-4">
                        <FormField
                          control={pcdSignupForm.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Telefone/Celular</FormLabel>
                              <FormControl>
                                <div className="relative">
                                  <Phone className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                                  <MaskedInput
                                    {...field}
                                    mask="phone"
                                    placeholder="(11) 99999-9999"
                                    className="pl-10"
                                    validate={true}
                                  />
                                </div>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={pcdSignupForm.control}
                          name="cpf"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>CPF</FormLabel>
                              <FormControl>
                               <div className="relative">
                                  <IdCard className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                                  <MaskedInput
                                    {...field}
                                    mask="cpf"
                                    placeholder="000.000.000-00"
                                    className="pl-10"
                                    validate={true}
                                  />
                                </div>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={pcdSignupForm.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <Mail className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                                <MaskedInput
                                  {...field}
                                  mask="email"
                                  type="email"
                                  placeholder="seu.email@exemplo.com"
                                  className="pl-10"
                                  validate={true}
                                />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={pcdSignupForm.control}
                        name="confirmEmail"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Confirmar email</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <Mail className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                                <MaskedInput
                                  {...field}
                                  mask="email"
                                  type="email"
                                  placeholder="Confirme seu email"
                                  className="pl-10"
                                  validate={true}
                                />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={pcdSignupForm.control}
                        name="birthDate"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Data de nascimento</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <Calendar className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                                <Input
                                  {...field}
                                  type="date"
                                  className="pl-10"
                                />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="space-y-3">
                        <FormLabel>Tipo de deficiência</FormLabel>
                        <div className="space-y-3">
                          {/* Deficiência Motora */}
                          <div className="space-y-2">
                            <FormField
                              control={pcdSignupForm.control}
                              name="deficiencyTypes.motora"
                              render={({ field }) => (
                                <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                                  <FormControl>
                                    <Checkbox
                                      checked={field.value}
                                      onCheckedChange={field.onChange}
                                    />
                                  </FormControl>
                                  <div className="space-y-1 leading-none">
                                    <FormLabel className="font-semibold">Deficiência motora</FormLabel>
                                  </div>
                                </FormItem>
                              )}
                            />
                            {pcdSignupForm.watch("deficiencyTypes.motora") && (
                              <div className="ml-6 pl-4 border-l-2 border-border">
                                <FormField
                                  control={pcdSignupForm.control}
                                  name="deficiencySubtypes.amputacaoMie"
                                  render={({ field }) => (
                                    <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                                      <FormControl>
                                        <Checkbox
                                          checked={field.value}
                                          onCheckedChange={field.onChange}
                                        />
                                      </FormControl>
                                      <div className="space-y-1 leading-none">
                                        <FormLabel className="text-sm font-normal">Amputação MIE com muleta</FormLabel>
                                      </div>
                                    </FormItem>
                                  )}
                                />
                              </div>
                            )}
                          </div>

                          {/* Deficiência Auditiva */}
                          <div className="space-y-2">
                            <FormField
                              control={pcdSignupForm.control}
                              name="deficiencyTypes.auditiva"
                              render={({ field }) => (
                                <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                                  <FormControl>
                                    <Checkbox
                                      checked={field.value}
                                      onCheckedChange={field.onChange}
                                    />
                                  </FormControl>
                                  <div className="space-y-1 leading-none">
                                    <FormLabel className="font-semibold">Deficiência auditiva</FormLabel>
                                  </div>
                                </FormItem>
                              )}
                            />
                            {pcdSignupForm.watch("deficiencyTypes.auditiva") && (
                              <div className="ml-6 pl-4 border-l-2 border-border">
                                <FormField
                                  control={pcdSignupForm.control}
                                  name="deficiencySubtypes.usuarioLibras"
                                  render={({ field }) => (
                                    <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                                      <FormControl>
                                        <Checkbox
                                          checked={field.value}
                                          onCheckedChange={field.onChange}
                                        />
                                      </FormControl>
                                      <div className="space-y-1 leading-none">
                                        <FormLabel className="text-sm font-normal">Usuário de Libras</FormLabel>
                                      </div>
                                    </FormItem>
                                  )}
                                />
                              </div>
                            )}
                          </div>

                          {/* Deficiência Visual */}
                          <div className="space-y-2">
                            <FormField
                              control={pcdSignupForm.control}
                              name="deficiencyTypes.visual"
                              render={({ field }) => (
                                <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                                  <FormControl>
                                    <Checkbox
                                      checked={field.value}
                                      onCheckedChange={field.onChange}
                                    />
                                  </FormControl>
                                  <div className="space-y-1 leading-none">
                                    <FormLabel className="font-semibold">Deficiência visual</FormLabel>
                                  </div>
                                </FormItem>
                              )}
                            />
                            {pcdSignupForm.watch("deficiencyTypes.visual") && (
                              <div className="ml-6 pl-4 border-l-2 border-border">
                                <FormField
                                  control={pcdSignupForm.control}
                                  name="deficiencySubtypes.baixaVisao"
                                  render={({ field }) => (
                                    <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                                      <FormControl>
                                        <Checkbox
                                          checked={field.value}
                                          onCheckedChange={field.onChange}
                                        />
                                      </FormControl>
                                      <div className="space-y-1 leading-none">
                                        <FormLabel className="text-sm font-normal">Baixa visão</FormLabel>
                                      </div>
                                    </FormItem>
                                  )}
                                />
                              </div>
                            )}
                          </div>
                        </div>
                        <FormField
                          control={pcdSignupForm.control}
                          name="deficiencyTypes"
                          render={() => (
                            <FormItem>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={pcdSignupForm.control}
                        name="password"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="flex items-center gap-2">
                              <Lock className="w-4 h-4" />
                              Senha
                            </FormLabel>
                            <FormControl>
                              <PasswordInput
                                {...field}
                                placeholder="Digite sua senha"
                                showStrength={true}
                                showRequirements={true}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={pcdSignupForm.control}
                        name="confirmPassword"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="flex items-center gap-2">
                              <Lock className="w-4 h-4" />
                              Confirmar senha
                            </FormLabel>
                            <FormControl>
                              <PasswordInput
                                {...field}
                                placeholder="Confirme sua senha"
                                showStrength={false}
                                showRequirements={false}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />


                      <Button type="submit" className="w-full" size="lg">
                        <Users className="w-4 h-4 mr-2" />
                        Criar conta PCD
                      </Button>
                    </form>
                  </Form>
                )}
                
                <div className="text-center">
                  <button 
                    onClick={() => setMode("reset")}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Esqueceu sua senha?
                  </button>
                </div>
                <div className="text-center">
                  <span className="text-sm text-muted-foreground">
                    {mode === "login" ? "Não tem conta?" : "Já tem conta?"}{" "}
                    <button 
                      onClick={() => setMode(mode === "login" ? "signup" : "login")}
                      className="text-primary hover:text-primary/80 transition-colors font-medium"
                    >
                      {mode === "login" ? "Cadastre-se" : "Fazer login"}
                    </button>
                  </span>
                </div>
              </TabsContent>

              <TabsContent value="empresa" className="space-y-4 mt-6">
                {mode === "login" ? (
                  <Form {...empresaLoginForm}>
                    <form onSubmit={empresaLoginForm.handleSubmit(onEmpresaLogin)} className="space-y-4">
                      <FormField
                        control={empresaLoginForm.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email corporativo</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <Mail className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                                <Input
                                  {...field}
                                  type="email"
                                  placeholder="contato@suaempresa.com"
                                  className="pl-10"
                                />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={empresaLoginForm.control}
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
                      <Button type="submit" className="w-full text-secondary-foreground font-semibold shadow-soft hover:shadow-hover hover:scale-105 transition-all duration-300 border-0" size="lg" variant="secondary">
                        <Building2 className="w-4 h-4 mr-2" />
                        Entrar como Empresa
                      </Button>
                    </form>
                  </Form>
                ) : (
                  <Form {...empresaSignupForm}>
                    <form onSubmit={empresaSignupForm.handleSubmit(onEmpresaSignup)} className="space-y-4">
                      <FormField
                        control={empresaSignupForm.control}
                        name="nomeFantasia"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Nome fantasia</FormLabel>
                            <FormControl>
                              <NameInput
                                {...field}
                                placeholder="Nome fantasia da empresa"
                                icon={<Building2 className="w-4 h-4" />}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={empresaSignupForm.control}
                        name="razaoSocial"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Razão social</FormLabel>
                            <FormControl>
                              <NameInput
                                {...field}
                                placeholder="Razão social da empresa"
                                icon={<Building2 className="w-4 h-4" />}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={empresaSignupForm.control}
                        name="cnpj"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>CNPJ</FormLabel>
                            <FormControl>
                              <MaskedInput
                                {...field}
                                mask="cnpj"
                                placeholder="00.000.000/0000-00"
                                validate={true}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={empresaSignupForm.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email corporativo</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <Mail className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                                <MaskedInput
                                  {...field}
                                  mask="email"
                                  type="email"
                                  placeholder="contato@suaempresa.com"
                                  className="pl-10"
                                  validate={true}
                                />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={empresaSignupForm.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Telefone/Celular</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <Phone className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                                <MaskedInput
                                  {...field}
                                  mask="phone"
                                  placeholder="(11) 99999-9999"
                                  className="pl-10"
                                  validate={true}
                                />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="space-y-3">
                        <FormLabel>Acessibilidade oferecida</FormLabel>
                        <div className="space-y-2 border rounded-lg p-4 bg-muted/30">
                          <FormField
                            control={empresaSignupForm.control}
                            name="acessibilidade.rampaInclinacao"
                            render={({ field }) => (
                              <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                                <FormControl>
                                  <Checkbox
                                    checked={field.value}
                                    onCheckedChange={field.onChange}
                                  />
                                </FormControl>
                                <div className="space-y-1 leading-none">
                                  <FormLabel className="text-sm font-normal">Rampa com inclinação adequada</FormLabel>
                                </div>
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={empresaSignupForm.control}
                            name="acessibilidade.pisoAntiderrapante"
                            render={({ field }) => (
                              <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                                <FormControl>
                                  <Checkbox
                                    checked={field.value}
                                    onCheckedChange={field.onChange}
                                  />
                                </FormControl>
                                <div className="space-y-1 leading-none">
                                  <FormLabel className="text-sm font-normal">Piso antiderrapante</FormLabel>
                                </div>
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={empresaSignupForm.control}
                            name="acessibilidade.elevadorNivel"
                            render={({ field }) => (
                              <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                                <FormControl>
                                  <Checkbox
                                    checked={field.value}
                                    onCheckedChange={field.onChange}
                                  />
                                </FormControl>
                                <div className="space-y-1 leading-none">
                                  <FormLabel className="text-sm font-normal">Elevador / Acesso em nível</FormLabel>
                                </div>
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={empresaSignupForm.control}
                            name="acessibilidade.interpreteLibras"
                            render={({ field }) => (
                              <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                                <FormControl>
                                  <Checkbox
                                    checked={field.value}
                                    onCheckedChange={field.onChange}
                                  />
                                </FormControl>
                                <div className="space-y-1 leading-none">
                                  <FormLabel className="text-sm font-normal">Intérprete de Libras</FormLabel>
                                </div>
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={empresaSignupForm.control}
                            name="acessibilidade.chatInterno"
                            render={({ field }) => (
                              <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                                <FormControl>
                                  <Checkbox
                                    checked={field.value}
                                    onCheckedChange={field.onChange}
                                  />
                                </FormControl>
                                <div className="space-y-1 leading-none">
                                  <FormLabel className="text-sm font-normal">Comunicação por chat interno</FormLabel>
                                </div>
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={empresaSignupForm.control}
                            name="acessibilidade.sinalizacaoContraste"
                            render={({ field }) => (
                              <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                                <FormControl>
                                  <Checkbox
                                    checked={field.value}
                                    onCheckedChange={field.onChange}
                                  />
                                </FormControl>
                                <div className="space-y-1 leading-none">
                                  <FormLabel className="text-sm font-normal">Sinalização de alto contraste</FormLabel>
                                </div>
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={empresaSignupForm.control}
                            name="acessibilidade.pisoGuia"
                            render={({ field }) => (
                              <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                                <FormControl>
                                  <Checkbox
                                    checked={field.value}
                                    onCheckedChange={field.onChange}
                                  />
                                </FormControl>
                                <div className="space-y-1 leading-none">
                                  <FormLabel className="text-sm font-normal">Piso guia / Sinalização tátil</FormLabel>
                                </div>
                              </FormItem>
                            )}
                          />
                        </div>
                      </div>
                      <FormField
                        control={empresaSignupForm.control}
                        name="password"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="flex items-center gap-2">
                              <Lock className="w-4 h-4" />
                              Senha
                            </FormLabel>
                            <FormControl>
                              <PasswordInput
                                {...field}
                                placeholder="Digite sua senha"
                                showStrength={true}
                                showRequirements={true}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={empresaSignupForm.control}
                        name="confirmPassword"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="flex items-center gap-2">
                              <Lock className="w-4 h-4" />
                              Confirmar senha
                            </FormLabel>
                            <FormControl>
                              <PasswordInput
                                {...field}
                                placeholder="Confirme sua senha"
                                showStrength={false}
                                showRequirements={false}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button type="submit" className="w-full" size="lg" variant="secondary">
                        <Building2 className="w-4 h-4 mr-2" />
                        Cadastrar empresa
                      </Button>
                    </form>
                  </Form>
                )}
                
                <div className="text-center">
                  <button 
                    onClick={() => setMode("reset")}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Esqueceu sua senha?
                  </button>
                </div>
                <div className="text-center">
                  <span className="text-sm text-muted-foreground">
                    {mode === "login" ? "Não tem conta empresarial?" : "Já tem conta?"}{" "}
                    <button 
                      onClick={() => setMode(mode === "login" ? "signup" : "login")}
                      className="text-primary hover:text-primary/80 transition-colors font-medium"
                    >
                      {mode === "login" ? "Cadastre sua empresa" : "Fazer login"}
                    </button>
                  </span>
                </div>
              </TabsContent>
            </Tabs>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Login;