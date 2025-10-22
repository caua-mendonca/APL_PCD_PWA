import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { MaskedInput } from '@/components/ui/masked-input';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { User, Phone, Mail, IdCard, Building2, CheckCircle, AlertCircle, Code, FileText } from 'lucide-react';
import { toast } from 'sonner';

// Schema de validação melhorado
const formularioSchema = z.object({
  nome: z.string()
    .min(2, "Nome deve ter pelo menos 2 caracteres")
    .regex(/^[A-Za-zÀ-ÿ\s]+$/, "Nome deve conter apenas letras"),
  telefone: z.string()
    .min(1, "Telefone é obrigatório")
    .refine((val) => {
      const numbers = val.replace(/\D/g, '');
      return numbers.length === 10 || numbers.length === 11;
    }, "Telefone deve ter 10 ou 11 dígitos"),
  email: z.string().email("Email inválido"),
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
});

type FormularioData = z.infer<typeof formularioSchema>;

const FormularioRefatorado: React.FC = () => {
  const [dadosEnviados, setDadosEnviados] = useState<FormularioData | null>(null);

  const form = useForm<FormularioData>({
    resolver: zodResolver(formularioSchema),
    defaultValues: {
      nome: '',
      telefone: '',
      email: '',
      cpf: '',
    },
  });

  const onSubmit = (data: FormularioData) => {
    setDadosEnviados(data);
    toast.success("Formulário enviado com sucesso!");
    console.log('Dados do formulário:', data);
  };

  const resetForm = () => {
    form.reset();
    setDadosEnviados(null);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Code className="w-5 h-5" />
            Formulário Refatorado - Componente Limpo
          </CardTitle>
          <CardDescription>
            Demonstração das melhorias implementadas no componente de formulário
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Formulário */}
            <div>
              <h3 className="font-semibold mb-4">Formulário com Máscaras</h3>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="nome"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-2">
                          <User className="w-4 h-4" />
                          Nome Completo
                        </FormLabel>
                        <FormControl>
                          <MaskedInput
                            {...field}
                            mask="name"
                            placeholder="Digite seu nome completo"
                            validate={true}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="telefone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-2">
                          <Phone className="w-4 h-4" />
                          Telefone/Celular
                        </FormLabel>
                        <FormControl>
                          <MaskedInput
                            {...field}
                            mask="phone"
                            placeholder="(11) 99999-9999"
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
                        <FormLabel className="flex items-center gap-2">
                          <Mail className="w-4 h-4" />
                          Email
                        </FormLabel>
                        <FormControl>
                          <MaskedInput
                            {...field}
                            mask="email"
                            type="email"
                            placeholder="seu.email@exemplo.com"
                            validate={true}
                          />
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
                        <FormLabel className="flex items-center gap-2">
                          <IdCard className="w-4 h-4" />
                          CPF
                        </FormLabel>
                        <FormControl>
                          <MaskedInput
                            {...field}
                            mask="cpf"
                            placeholder="000.000.000-00"
                            validate={true}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="flex gap-4">
                    <Button type="submit" className="flex-1">
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Enviar
                    </Button>
                    <Button type="button" variant="outline" onClick={resetForm}>
                      Limpar
                    </Button>
                  </div>
                </form>
              </Form>
            </div>

            {/* Melhorias Implementadas */}
            <div>
              <h3 className="font-semibold mb-4">Melhorias Implementadas</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    Estrutura do Código
                  </h4>
                  <ul className="space-y-1 text-sm text-gray-600">
                    <li>• <Badge variant="secondary">Organização</Badge> Código dividido em seções claras</li>
                    <li>• <Badge variant="secondary">Comentários</Badge> Documentação completa</li>
                    <li>• <Badge variant="secondary">Tipos</Badge> TypeScript bem definido</li>
                    <li>• <Badge variant="secondary">Separação</Badge> Hooks e utilitários separados</li>
                  </ul>
                </div>

                <Separator />

                <div>
                  <h4 className="font-semibold mb-2">🎭 Máscaras Automáticas</h4>
                  <ul className="space-y-1 text-sm text-gray-600">
                    <li>• <Badge variant="secondary">Telefone</Badge> (11) 99999-9999</li>
                    <li>• <Badge variant="secondary">CPF</Badge> 000.000.000-00</li>
                    <li>• <Badge variant="secondary">Nome</Badge> Apenas letras</li>
                    <li>• <Badge variant="secondary">Email</Badge> Sanitização automática</li>
                  </ul>
                </div>

                <Separator />

                <div>
                  <h4 className="font-semibold mb-2">✅ Validações Robustas</h4>
                  <ul className="space-y-1 text-sm text-gray-600">
                    <li>• <Badge variant="secondary">CPF</Badge> Validação matemática</li>
                    <li>• <Badge variant="secondary">Telefone</Badge> 10 ou 11 dígitos</li>
                    <li>• <Badge variant="secondary">Email</Badge> Formato válido</li>
                    <li>• <Badge variant="secondary">Nome</Badge> Apenas letras</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Resultado */}
      {dadosEnviados && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-green-600">
              <CheckCircle className="w-5 h-5" />
              Dados Enviados com Sucesso!
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-500">Nome:</label>
                <p className="text-sm">{dadosEnviados.nome}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Telefone:</label>
                <p className="text-sm">{dadosEnviados.telefone}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Email:</label>
                <p className="text-sm">{dadosEnviados.email}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">CPF:</label>
                <p className="text-sm">{dadosEnviados.cpf}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Arquitetura */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5" />
            Arquitetura Refatorada
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3">📁 Estrutura de Arquivos</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <Badge variant="outline">src/components/ui/form.tsx</Badge>
                  <span className="text-gray-600">Componente principal</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline">src/hooks/useFormField.ts</Badge>
                  <span className="text-gray-600">Hook customizado</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline">src/types/form.ts</Badge>
                  <span className="text-gray-600">Tipos TypeScript</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline">src/utils/formUtils.ts</Badge>
                  <span className="text-gray-600">Utilitários</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline">src/utils/masks.ts</Badge>
                  <span className="text-gray-600">Máscaras de input</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-3">🔧 Melhorias Técnicas</h4>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>• <Badge variant="secondary">Separação de Responsabilidades</Badge></li>
                <li>• <Badge variant="secondary">Reutilização de Código</Badge></li>
                <li>• <Badge variant="secondary">Manutenibilidade</Badge></li>
                <li>• <Badge variant="secondary">Performance</Badge></li>
                <li>• <Badge variant="secondary">Acessibilidade</Badge></li>
                <li>• <Badge variant="secondary">TypeScript</Badge></li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default FormularioRefatorado;
