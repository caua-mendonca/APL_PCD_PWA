import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MaskedInput } from "@/components/ui/masked-input";
import { PasswordInput } from "@/components/ui/password-input";
import { NameInput } from "@/components/ui/name-input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Checkbox } from "@/components/ui/checkbox";
import { Users, Building2, Mail, Lock, Phone, IdCard, Calendar } from "lucide-react";

// Schema para cadastro de PCD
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

// Schema para cadastro de empresa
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

type PcdSignupFormData = z.infer<typeof pcdSignupSchema>;
type EmpresaSignupFormData = z.infer<typeof empresaSignupSchema>;

interface PcdSignupFormProps {
  onSubmit: (data: PcdSignupFormData) => Promise<void>;
  isLoading?: boolean;
}

interface EmpresaSignupFormProps {
  onSubmit: (data: EmpresaSignupFormData) => Promise<void>;
  isLoading?: boolean;
}

// Componente para cadastro de PCD
export function PcdSignupForm({ onSubmit, isLoading = false }: PcdSignupFormProps) {
  const form = useForm<PcdSignupFormData>({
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

  const handleSubmit = async (data: PcdSignupFormData) => {
    await onSubmit(data);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nome completo</FormLabel>
              <FormControl>
                <NameInput
                  {...field}
                  placeholder="Seu nome completo"
                  icon={<Users className="w-4 h-4" />}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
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
            control={form.control}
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
          control={form.control}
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
          control={form.control}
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
          control={form.control}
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

        {/* Seção de tipos de deficiência */}
        <div className="space-y-3">
          <FormLabel>Tipo de deficiência</FormLabel>
          <div className="space-y-3">
            {/* Deficiência Motora */}
            <div className="space-y-2">
              <FormField
                control={form.control}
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
              {form.watch("deficiencyTypes.motora") && (
                <div className="ml-6 pl-4 border-l-2 border-border">
                  <FormField
                    control={form.control}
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
                control={form.control}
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
              {form.watch("deficiencyTypes.auditiva") && (
                <div className="ml-6 pl-4 border-l-2 border-border">
                  <FormField
                    control={form.control}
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
                control={form.control}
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
              {form.watch("deficiencyTypes.visual") && (
                <div className="ml-6 pl-4 border-l-2 border-border">
                  <FormField
                    control={form.control}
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
            control={form.control}
            name="deficiencyTypes"
            render={() => (
              <FormItem>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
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
          control={form.control}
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

        <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
          <Users className="w-4 h-4 mr-2" />
          {isLoading ? "Criando conta..." : "Criar conta PCD"}
        </Button>
      </form>
    </Form>
  );
}

// Componente para cadastro de empresa
export function EmpresaSignupForm({ onSubmit, isLoading = false }: EmpresaSignupFormProps) {
  const form = useForm<EmpresaSignupFormData>({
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

  const handleSubmit = async (data: EmpresaSignupFormData) => {
    await onSubmit(data);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
        <FormField
          control={form.control}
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
          control={form.control}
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
          control={form.control}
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
          control={form.control}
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
          control={form.control}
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

        {/* Seção de acessibilidade */}
        <div className="space-y-3">
          <FormLabel>Acessibilidade oferecida</FormLabel>
          <div className="space-y-2 border rounded-lg p-4 bg-muted/30">
            <FormField
              control={form.control}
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
              control={form.control}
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
              control={form.control}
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
              control={form.control}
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
              control={form.control}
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
              control={form.control}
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
              control={form.control}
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
          control={form.control}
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
          control={form.control}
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
        
        <Button type="submit" className="w-full" size="lg" variant="secondary" disabled={isLoading}>
          <Building2 className="w-4 h-4 mr-2" />
          {isLoading ? "Cadastrando..." : "Cadastrar empresa"}
        </Button>
      </form>
    </Form>
  );
}
