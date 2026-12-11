# 🔌 IoT Control

Aplicativo móvel desenvolvido com **React Native**, **Expo** e **Supabase**, projetado para servir como base estrutural e segura para futuras soluções de gerenciamento e monitoramento de dispositivos Internet das Coisas (IoT).

---

## 📋 Apresentação e Objetivo

O **IoT Control** é um aplicativo mobile multiplataforma (Android e iOS) concebido para oferecer uma arquitetura corporativa e segura. Nesta fase do projeto, o foco reside exclusivamente na camada de **fundação de software**, englobando:

- **Autenticação robusta** (cadastro, login, logout e recuperação de senha).
- **Gestão de perfil de usuário** sincronizada via banco de dados relacional.
- **Navegação protegida por guardas de rota** (redirecionamento inteligente baseado no estado da sessão).
- **Painel estrutural (Dashboard)** pronto para acomodar futuros módulos.

> [!NOTE]
> **Aviso de Escopo:** Nesta fase inicial, **nenhuma lógica de hardware, protocolos de comunicação física (MQTT, CoAP, BLE) ou sensores está implementada**. O objetivo primordial é garantir segurança de ponta a ponta, governança de credenciais, validação de entradas e conformidade com as melhores práticas de engenharia de software mobile.

---

## 🛠️ Tecnologias Utilizadas

A tabela a seguir detalha a stack tecnológica empregada no ecossistema do IoT Control:

| Camada | Tecnologia | Versão / Padrão | Finalidade |
| :--- | :--- | :--- | :--- |
| **Mobile Core** | React Native | 0.76+ | Framework base para desenvolvimento de interfaces nativas multiplataforma. |
| **Mobile Runtime** | Expo SDK | SDK 52 | Plataforma de desenvolvimento gerenciada com acesso a módulos nativos modernos. |
| **Linguagem** | TypeScript | 5.3+ | Tipagem estática em tempo de compilação, prevenindo erros de execução. |
| **Roteamento** | Expo Router | v4 | Navegação baseada em sistema de arquivos, suporte nativo a layouts aninhados e deep links. |
| **Auth & DB** | Supabase | PostgreSQL 15 | Backend-as-a-Service com PostgreSQL, Supabase Auth e Row Level Security (RLS). |
| **Sessão Segura** | expo-secure-store | Módulo Expo | Armazenamento criptografado no Keychain (iOS) e KeyStore / SharedPreferences (Android). |
| **Validação** | Zod | 3.23+ | Definição de esquemas tipados e validação estrita de entradas em formulários. |
| **Backend (Opcional)** | Node.js + Express | Express 4.x / TS | API auxiliar para orquestração de microsserviços e tarefas administrativas seguras. |
| **Segurança Backend** | Helmet, CORS, Rate Limit | Padrão OWASP | Cabeçalhos de segurança HTTP, restrição de origens e prevenção contra ataques de força bruta. |

---

## 📁 Estrutura de Diretórios

O projeto adota uma arquitetura modular e escalável, separando responsabilidades entre interface, lógica de negócios, tipos e serviços externos:

```
IoTControl/
├── app/                                # Rotas e telas (Expo Router v4)
│   ├── _layout.tsx                     # Layout raiz com provedores globais (Auth, SafeArea)
│   ├── index.tsx                       # Ponto de entrada com verificação inicial de sessão
│   ├── (auth)/                         # Grupo de rotas públicas / autenticação
│   │   ├── _layout.tsx                 # Layout para telas de autenticação
│   │   ├── login.tsx                   # Tela de Login com validação Zod
│   │   ├── register.tsx                # Tela de Cadastro com criação de conta
│   │   ├── forgot-password.tsx         # Tela de Solicitação de Recuperação de Senha
│   │   └── reset-password.tsx          # Tela de Redefinição de Senha (Deep Link)
│   └── (app)/                          # Grupo de rotas protegidas (Requer autenticação)
│       ├── _layout.tsx                 # Layout protegido (Guarda de rota ativa)
│       └── dashboard.tsx               # Painel principal do usuário autenticado
├── src/                                # Código-fonte modular reutilizável
│   ├── components/                     # Componentes de interface do usuário
│   │   ├── ui/                         # Componentes atômicos e genéricos
│   │   │   ├── Button.tsx              # Botão reutilizável com estados (loading, disabled)
│   │   │   ├── Input.tsx               # Campo de entrada de texto com feedback de erro
│   │   │   └── Loading.tsx             # Indicador visual de carregamento centralizado
│   │   └── layout/                     # Componentes de layout e estrutura
│   │       └── SafeContainer.tsx       # Contêiner seguro para tratamento de SafeArea
│   ├── constants/                      # Constantes de configuração e design system
│   │   └── theme.ts                    # Paleta de cores, tipografia, espaçamentos e sombras
│   ├── contexts/                       # Contextos React para gerenciamento de estado global
│   │   └── AuthContext.tsx             # Gerenciamento de sessão, login, cadastro e logout
│   ├── hooks/                          # Custom hooks utilitários
│   │   └── useAuth.ts                  # Hook de conveniência para consumo do AuthContext
│   ├── lib/                            # Clientes e instâncias de bibliotecas externas
│   │   └── supabase.ts                 # Inicialização do Supabase Client com SecureStore
│   ├── services/                       # Camada de integração com APIs e serviços externos
│   │   └── authService.ts              # Funções de autenticação e comunicação com Supabase
│   ├── types/                          # Definições de tipos e interfaces TypeScript
│   │   └── auth.ts                     # Tipos de Sessão, Usuário, Perfil e Respostas de Auth
│   └── validation/                     # Esquemas de validação de dados
│       └── authSchemas.ts              # Schemas Zod para login, cadastro e redefinição de senha
├── backend/                            # Servidor Node.js opcional (Microsserviço de suporte)
│   ├── src/
│   │   ├── index.ts                    # Inicialização do servidor Express com middlewares
│   │   ├── config/
│   │   │   └── env.ts                  # Validação de variáveis de ambiente do backend
│   │   ├── middleware/
│   │   │   ├── auth.ts                 # Middleware para validação de JWT Bearer do Supabase
│   │   │   └── rateLimiter.ts          # Middleware para mitigação de ataques de força bruta
│   │   └── routes/
│   │       └── health.ts               # Rota de verificação de integridade operacional (Health Check)
│   ├── package.json                    # Dependências do backend
│   ├── tsconfig.json                   # Configurações TypeScript do servidor
│   └── .env.example                    # Modelo de variáveis de ambiente do servidor
├── supabase/                           # Scripts de infraestrutura e migrações do banco
│   └── setup.sql                       # Script de DDL, RLS, triggers e índices do PostgreSQL
├── package.json                        # Dependências e scripts do aplicativo mobile
├── app.json                            # Configurações do Expo (Schema deep link, ícones, splash)
├── tsconfig.json                       # Configurações TypeScript do projeto mobile
├── babel.config.js                     # Configurações do compilador Babel
├── .env.example                        # Modelo de variáveis de ambiente para o app mobile
├── .gitignore                          # Arquivos e pastas desconsiderados pelo Git
└── README.md                           # Documentação técnica e operacional do projeto
```

---

## 🗄️ Configuração do Supabase

O Supabase gerencia a camada de autenticação, sessões e persistência de dados. Para configurar o ambiente, siga as etapas abaixo:

### 1. Criação do Projeto
1. Acesse [supabase.com](https://supabase.com) e autentique-se no painel.
2. Clique em **"New Project"**, selecione sua organização e defina o nome do projeto (ex.: `IoTControl`).
3. Escolha uma senha segura para o banco de dados e selecione a região mais próxima (ex.: `sa-east-1` - São Paulo).

### 2. Execução do Script SQL
1. No menu lateral do dashboard do Supabase, acesse **SQL Editor**.
2. Abra o arquivo [`supabase/setup.sql`](file:///c:/Users/kauan/Desktop/Dispositiveis%20Moveis%20IOT/IoTControl/supabase/setup.sql) deste repositório, copie seu conteúdo e cole-o no editor.
3. Clique em **"Run"** para executar o script.

### 3. O que o Script SQL Realiza
- **Criação da tabela `public.profiles`:** Armazena dados cadastrais complementares (`name`, `email`, `created_at`) referenciando `auth.users(id)` com integridade referencial `ON DELETE CASCADE`.
- **Habilitação de Row Level Security (RLS):** Bloqueia qualquer acesso irrestrito às tabelas públicas por padrão.
- **Criação de Políticas RLS Estritas:**
  - `SELECT`: Usuários autenticados podem visualizar **exclusivamente** seu próprio registro (`auth.uid() = id`).
  - `UPDATE`: Usuários podem alterar apenas suas próprias informações (`auth.uid() = id`).
  - `INSERT`: Inserções são autorizadas estritamente se o identificador coincidir com o usuário autenticado.
- **Função e Trigger `handle_new_user()`:** Executada com privilégios `SECURITY DEFINER` imediatamente após um novo registro ser criado em `auth.users`, populando automaticamente a tabela `public.profiles` com o nome extraído dos metadados e o e-mail.
- **Índice Otimizado:** Criação do índice `idx_profiles_email` para acelerar operações de busca.

### 4. Configuração de Templates de E-mail
1. No painel do Supabase, navegue até **Authentication** > **Email Templates**.
2. Selecione o template **"Reset Password"**.
3. No corpo do e-mail, garanta que o link de redirecionamento direcione para o deep link do aplicativo:
   ```html
   <h2>Recuperação de Senha - IoT Control</h2>
   <p>Você solicitou a redefinição de sua senha. Clique no link abaixo para prosseguir:</p>
   <p><a href="{{ .ConfirmationURL }}">Redefinir Minha Senha</a></p>
   ```

### 5. Configuração de Redirect URLs (Deep Linking)
1. No painel do Supabase, acesse **Authentication** > **URL Configuration**.
2. No campo **Site URL**, informe:
   ```
   iotcontrol://
   ```
3. Na seção **Redirect URLs**, clique em **Add URL** e adicione:
   ```
   iotcontrol://reset-password
   iotcontrol://*
   ```
4. Salve as alterações.

---

## 🔐 Variáveis de Ambiente

O projeto utiliza isolamento estrito de variáveis de ambiente. Nenhum segredo ou chave mestra é embutido no código-fonte.

### 📱 Variáveis do Mobile (`IoTControl/.env`)

Crie o arquivo `.env` na raiz do projeto mobile copiando o arquivo `.env.example`:

```bash
cp .env.example .env
```

| Variável | Obrigatória | Descrição | Exemplo |
| :--- | :---: | :--- | :--- |
| `EXPO_PUBLIC_SUPABASE_URL` | Sim | URL base da API REST/GraphQL do seu projeto no Supabase. | `https://xyzprojectid.supabase.co` |
| `EXPO_PUBLIC_SUPABASE_ANON_KEY` | Sim | Chave pública anônima do Supabase (segura para exposição no cliente com RLS ativo). | `eyJhbGciOiJIUzI1NiIsInR5c...` |

> [!WARNING]
> **Atenção:** Variáveis que iniciam com o prefixo `EXPO_PUBLIC_` são embutidas no pacote JavaScript do aplicativo durante o build. **Nunca** insira a chave `service_role` nessas variáveis.

### 🖥️ Variáveis do Backend (`IoTControl/backend/.env`)

Para executar o servidor backend auxiliar, configure o arquivo `backend/.env`:

```bash
cp backend/.env.example backend/.env
```

| Variável | Obrigatória | Descrição | Exemplo |
| :--- | :---: | :--- | :--- |
| `PORT` | Não | Porta TCP na qual o servidor Express escutará conexões (padrão: 3001). | `3001` |
| `NODE_ENV` | Sim | Ambiente de execução (`development`, `production` ou `test`). | `development` |
| `SUPABASE_URL` | Sim | URL base do seu projeto Supabase. | `https://xyzprojectid.supabase.co` |
| `SUPABASE_SERVICE_ROLE_KEY` | Sim | Chave mestra de serviço (ignora RLS, uso restrito ao servidor seguro). | `eyJhbGciOiJIUzI1NiIsInR5c...` |
| `CORS_ORIGIN` | Sim | Origens autorizadas a realizar requisições Cross-Origin ao servidor. | `*` ou `http://localhost:8081` |

---

## 🚀 Instruções de Instalação e Execução

### 📱 Aplicativo Mobile

#### Pré-requisitos
- **Node.js** (versão 18.x LTS ou 20.x LTS recomendada).
- **npm** ou **yarn**.
- Dispositivo físico com o aplicativo **Expo Go** instalado (disponível na Google Play Store e Apple App Store) **OU** emuladores configurados (Android Studio / Xcode).

#### Passo a Passo

1. **Navegue até o diretório do projeto e instale as dependências:**
   ```bash
   cd IoTControl
   npm install
   ```

2. **Configure o arquivo de variáveis de ambiente:**
   ```bash
   cp .env.example .env
   ```
   Abra o arquivo `.env` e preencha com as credenciais obtidas no painel do Supabase (**Project Settings** > **API**).

3. **Inicie o servidor de desenvolvimento do Expo:**
   ```bash
   npx expo start
   ```

4. **Execução no dispositivo ou emulador:**
   - **Android Emulador:** Pressione a tecla `a` no terminal (ou execute `npm run android`).
   - **iOS Simulador (macOS):** Pressione a tecla `i` no terminal (ou execute `npm run ios`).
   - **Dispositivo Físico via Expo Go:** Escaneie o QR Code exibido no terminal:
     - No **Android**: Abra o aplicativo Expo Go e use o recurso "Scan QR Code".
     - No **iOS**: Abra o aplicativo nativo da Câmera e toque no banner de notificação.

---

### 🖥️ Servidor Backend (Opcional)

O backend em Express é um módulo complementar para cenários onde regras de negócio privilegiadas precisem ser executadas fora do dispositivo móvel.

#### Passo a Passo

1. **Acesse o diretório do backend e instale as dependências:**
   ```bash
   cd IoTControl/backend
   npm install
   ```

2. **Configure as variáveis de ambiente:**
   ```bash
   cp .env.example .env
   ```
   Preencha os valores de `SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY`.

3. **Inicie o servidor em modo de desenvolvimento (hot-reload com `tsx`):**
   ```bash
   npm run dev
   ```

4. **Compilação e Execução para Produção:**
   ```bash
   npm run build
   npm start
   ```

5. **Verificação de Integridade:**
   Acesse no navegador ou cliente HTTP:
   ```
   GET http://localhost:3001/health
   ```
   Resposta esperada:
   ```json
   {
     "status": "ok",
     "timestamp": "2026-11-18T23:20:00.000Z",
     "service": "iot-control-backend"
   }
   ```

---

## 🔑 Arquitetura de Autenticação e Recuperação de Senha

O fluxo de gerenciamento de estado e autenticação baseia-se no cliente oficial `@supabase/supabase-js`, configurado com persistência assíncrona baseada em `expo-secure-store`.

### 🔄 Diagrama de Fluxos de Autenticação

```mermaid
sequenceDiagram
    autonumber
    actor Usuario as Usuário
    participant App as Aplicativo Mobile
    participant SecureStore as SecureStore (Criptografado)
    participant Supabase as Supabase Auth & PostgreSQL

    Note over Usuario,Supabase: 1. Fluxo de Cadastro (Sign Up)
    Usuario->>App: Preenche nome, e-mail e senha
    App->>App: Validação de formulário via Zod
    App->>Supabase: supabase.auth.signUp(email, password, { data: { name } })
    Supabase->>Supabase: Cria registro em auth.users
    Supabase->>Supabase: Trigger on_auth_user_created -> Insere em public.profiles
    Supabase-->>App: Retorna sessão e tokens (Access & Refresh)
    App->>SecureStore: Persiste tokens com criptografia nativa
    App->>Usuario: Redireciona para o Dashboard

    Note over Usuario,Supabase: 2. Fluxo de Login (Sign In)
    Usuario->>App: Preenche credenciais
    App->>App: Validação via Zod
    App->>Supabase: supabase.auth.signInWithPassword(email, password)
    Supabase-->>App: Retorna Session válida
    App->>SecureStore: Atualiza tokens salvos
    App->>Usuario: Redireciona para rota protegida (app)/dashboard

    Note over Usuario,Supabase: 3. Fluxo de Recuperação de Senha (Deep Link)
    Usuario->>App: Solicita recuperação informando e-mail
    App->>Supabase: supabase.auth.resetPasswordForEmail(email, { redirectTo: 'iotcontrol://reset-password' })
    Supabase-->>Usuario: Dispara e-mail com link contendo tokens
    Usuario->>App: Clica no link do e-mail no dispositivo móvel
    Note over App: OS intercepta iotcontrol://reset-password#access_token=...
    App->>Supabase: Supabase processa hash e dispara evento PASSWORD_RECOVERY
    App->>Usuario: Exibe tela (auth)/reset-password
    Usuario->>App: Digita nova senha e confirma
    App->>Supabase: supabase.auth.updateUser({ password: novaSenha })
    Supabase-->>App: Confirmação de senha atualizada
    App->>Usuario: Redireciona com mensagem de sucesso
```

### 🔗 Configuração de Deep Linking

O esquema de links profundos permite que o sistema operacional abra o aplicativo diretamente na tela de redefinição de senha:

1. **Definição do Scheme no `app.json`:**
   ```json
   {
     "expo": {
       "name": "IoTControl",
       "slug": "iot-control",
       "scheme": "iotcontrol"
     }
   }
   ```
2. **Tratamento no Expo Router:**
   A rota [`app/(auth)/reset-password.tsx`](file:///c:/Users/kauan/Desktop/Dispositiveis%20Moveis%20IOT/IoTControl/app/\(auth\)/reset-password.tsx) é associada ao caminho `/reset-password`. Quando a URL `iotcontrol://reset-password` é disparada, o roteador navega automaticamente para a tela correspondente.
3. **Produção (Universal Links & App Links):**
   Para publicação comercial em lojas de aplicativos, recomenda-se configurar **Universal Links** (iOS - `apple-app-site-association`) e **Android App Links** (`assetlinks.json`) para que links HTTPS padrão (`https://seudominio.com/reset-password`) abram o aplicativo sem alertas do navegador.

---

## 🛡️ Medidas de Segurança

O projeto segue rigorosos critérios de proteção contra vulnerabilidades descritas no OWASP Mobile Top 10 e OWASP API Security Top 10:

1. **Exposição Zero de Segredos:**
   - Nenhum token mestre, credencial estática de banco ou segredo administrativo reside no código versionado ou no bundle cliente.
   - Apenas variáveis públicas prefixadas com `EXPO_PUBLIC_` são fornecidas ao app, as quais contam com permissões estritamente restritas no Supabase.

2. **Armazenamento Criptografado de Sessão:**
   - A biblioteca `expo-secure-store` é integrada como adaptador customizado de armazenamento do Supabase Client. As chaves de acesso são gravadas no **iOS Keychain** e no **Android KeyStore**, impedindo extração de tokens em dispositivos não-modificados.

3. **Criptografia e Autenticação Delegadas:**
   - Eliminação de rotinas artesanais de hashing de senha (`bcrypt` manual) ou geração manual de tokens JWT no frontend. Toda a criptografia, renovação de tokens e gerenciamento de expiração são delegados ao motor testado e auditado do Supabase Auth.

4. **Políticas RLS (Row Level Security) em Nível de Banco de Dados:**
   - A tabela `public.profiles` possui políticas granulares que garantem que, mesmo que um invasor tente forjar requisições diretas via Postman ou cURL usando a anon key, o banco só retornará os dados onde `auth.uid() = id`.

5. **Isolamento da Chave `service_role`:**
   - A chave com poderes administrativos de bypass de RLS reside unicamente nas variáveis de ambiente do backend Node.js (`backend/.env`), nunca trafegando pelo aplicativo do cliente.

6. **Comunicação Segura por Padrão (HTTPS/TLS):**
   - Todas as requisições para a API e o banco são realizadas exclusivamente sob túneis criptografados TLS/HTTPS.

7. **Tratamento e Não-Persistência de Logs:**
   - O aplicativo não emite `console.log` de senhas, hashes ou tokens de recuperação de sessão em produção, prevenindo vazamentos por monitoramento de logcat/syslog.

8. **Prevenção contra Enumeração de Usuários:**
   - As mensagens de erro em telas de login e recuperação de senha são genéricas (ex.: *"Credenciais inválidas"* ou *"Caso o e-mail esteja cadastrado, você receberá um link de redefinição"*), impedindo que atores mal-intencionados descubram se uma conta existe na plataforma.

9. **Segurança no Backend Auxiliar:**
   - **Helmet:** Aplicação de cabeçalhos HTTP protetivos (HSTS, Content-Security-Policy, anti-clickjacking).
   - **CORS Estrito:** Restrição de chamadas de origens cruzadas.
   - **Rate Limiting:** Proteção de endpoints contra brute force e negação de serviço distribuída (DoS).
   - **Validação de Token:** Middleware que inspeciona e valida a assinatura dos tokens JWT da requisição contra a chave pública do Supabase.

10. **Validação Estrita de Entrada de Dados com Zod:**
    - Todas as submissões de formulário passam por esquemas estritos que validam formatos de e-mail, comprimento mínimo de senha e caracteres permitidos antes de enviar dados pela rede.

---

## 📱 Compatibilidade

O IoT Control foi desenvolvido sob a premissa de responsividade visual total:

- **Smartphones Android:** Testado em resoluções padrão (desde telas compactas de 4.7" até telas de 6.8", compatível com Android 8.0 Oreo ou superior - API 26+).
- **Smartphones iOS:** Compatível com iPhone SE, telas com entalhe (Notch) e Dynamic Island (iOS 15.0+).
- **Tablets e iPads:** Layout adaptativo com tratamento de áreas seguras (`SafeAreaProvider` e `react-native-safe-area-context`) e contêineres com limitação de largura máxima, garantindo legibilidade e ergonomia sem esticamento excessivo dos campos de entrada.

---

## ✅ Checklist de Revisão

Consulte a lista abaixo para verificar a conformidade dos requisitos do projeto:

### 🗄️ Banco de Dados e Supabase
- [x] Tabela `public.profiles` criada com relacionamento à tabela `auth.users(id)` com `ON DELETE CASCADE`.
- [x] Row Level Security (RLS) habilitado na tabela `profiles`.
- [x] Políticas de RLS criadas para operações de `SELECT`, `UPDATE` e `INSERT`.
- [x] Função e trigger `handle_new_user()` configuradas para auto-criação de perfil no cadastro.
- [x] Índice `idx_profiles_email` criado para otimização de consultas.
- [x] URLs de redirecionamento configuradas no painel do Supabase (`iotcontrol://*`).

### 📱 Aplicativo Mobile & Autenticação
- [x] Configuração centralizada do Supabase Client com adaptador `expo-secure-store`.
- [x] `AuthContext` e `useAuth` provendo estado global (`user`, `session`, `profile`, `isLoading`).
- [x] Tela de Login implementada com validação Zod e feedback de erro amigável.
- [x] Tela de Cadastro implementada com salvamento de nome nos metadados do usuário.
- [x] Tela de Solicitação de Recuperação de Senha via e-mail configurada.
- [x] Tela de Redefinição de Senha funcional com suporte a deep link (`iotcontrol://reset-password`).
- [x] Dashboard estruturado com exibição de dados do usuário autenticado e botão de logout.
- [x] Guardas de rota ativas: usuários não autenticados são impedidos de acessar `(app)/dashboard`.
- [x] Usuários já autenticados são impedidos de acessar `(auth)/login` ou `(auth)/register`.

### 🛡️ Boas Práticas e Segurança
- [x] Chave `service_role` restrita exclusivamente ao ambiente backend.
- [x] Credenciais sensíveis mantidas em arquivos `.env` desconsiderados pelo versionamento Git.
- [x] Mensagens de erro de autenticação genéricas para evitar enumeração de contas.
- [x] Formulários e campos de entrada validados com esquemas Zod robustos.
- [x] Adaptação visual responsiva para diferentes densidades e orientações de tela.

### 🖥️ Backend Opcional
- [x] Projeto estruturado em TypeScript com Express.
- [x] Middlewares de proteção configurados (`helmet`, `cors`, `express-rate-limit`).
- [x] Middleware de autenticação JWT validando tokens emitidos pelo Supabase.
- [x] Rota de diagnóstico de saúde (`/health`) em operação.
