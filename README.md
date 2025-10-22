# APL PCD PWA

Uma aplicação web progressiva (PWA) para inclusão de pessoas com deficiência no mercado de trabalho.

## 📋 Sobre o Projeto

Este projeto é uma plataforma web que conecta pessoas com deficiência (PCD) a oportunidades de emprego, facilitando o processo de candidatura e recrutamento de forma acessível e inclusiva.

## 🚀 Tecnologias Utilizadas

- **Vite** - Build tool e bundler
- **TypeScript** - Linguagem de programação
- **React** - Biblioteca para interface de usuário
- **shadcn-ui** - Componentes de UI
- **Tailwind CSS** - Framework CSS
- **PWA** - Progressive Web App

## 🛠️ Como Executar o Projeto

### Pré-requisitos

- Node.js (versão 18 ou superior)
- npm ou yarn

### Instalação

```bash
# Clone o repositório
git clone <URL_DO_REPOSITORIO>

# Navegue até o diretório do projeto
cd APL_PCD_PWA

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

### Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview

# Linting
npm run lint
```

## 📁 Estrutura do Projeto

```
src/
├── components/          # Componentes React
│   ├── ui/             # Componentes de UI reutilizáveis
│   └── ...             # Outros componentes
├── pages/              # Páginas da aplicação
├── hooks/              # Custom hooks
├── services/           # Serviços e integrações
├── types/              # Definições de tipos TypeScript
├── utils/              # Utilitários
└── config/             # Configurações
```

## 🎯 Funcionalidades

- **Dashboard para PCD**: Visualização de vagas e candidaturas
- **Dashboard para Empresas**: Gestão de vagas e candidatos
- **Dashboard Administrativo**: Controle geral da plataforma
- **Sistema de Autenticação**: Login seguro
- **Acessibilidade**: Interface adaptada para diferentes necessidades
- **PWA**: Funcionalidade offline e instalação como app

## 🔧 Configuração

### Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto com as seguintes variáveis:

```env
VITE_API_URL=your_api_url_here
VITE_APP_NAME=APL PCD PWA
```

## 📱 PWA

Este projeto é uma Progressive Web App, permitindo:

- Instalação como aplicativo nativo
- Funcionamento offline
- Notificações push
- Acesso rápido através de ícone na tela inicial

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 📞 Suporte

Para suporte, entre em contato através dos canais oficiais do projeto.
