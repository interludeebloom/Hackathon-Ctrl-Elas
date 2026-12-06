<div align="center">

<img src="public/logo-acessa-elas.png" alt="Logo do Acessa Elas" width="112" />

# Acessa Elas

### *"Acessibilidade é o começo. O protagonismo de mulheres com deficiência é o destino."*

**Plataforma digital de inclusão profissional para mulheres e mulheres com deficiência (PcD) que conecta vagas sem solicitação de diagnóstico, transparência real sobre empresas, rede de madrinhas e acompanhamento pós-contratação.**

[![Next.js](https://img.shields.io/badge/Next.js-16.4.6-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3.1-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Payload CMS](https://img.shields.io/badge/Payload_CMS-4.0_beta-243247?style=for-the-badge&logo=payloadcms&logoColor=white)](https://payloadcms.com/)
[![Acessibilidade](https://img.shields.io/badge/WCAG_2.2-AA%2FAAA-87445F?style=for-the-badge&logo=accessibility&logoColor=white)](#acessibilidade-nativa-em-todo-o-site)

<p>
  <a href="#-o-problema-e-a-solução">O Problema e a Solução</a> ·
  <a href="#-demonstração-visual">Demonstração Visual</a> ·
  <a href="#-arquitetura-e-stack">Arquitetura e Stack</a> ·
  <a href="#-guia-de-instalação-e-execução">Instalação</a> ·
  <a href="#-roteiro-de-avaliação-em-2-minutos">Roteiro de Avaliação</a> ·
  <a href="#-próximos-passos-roadmap">Roadmap</a> ·
  <a href="#-equipe--ctrlelas">Equipe</a>
</p>

> Desenvolvido durante o **Hackathon Conectadas em Brasília** (04/12 a 06/12/2026) pela equipe **Ctrl+Elas**.

| 🌐 Site publicado | 🎤 Apresentação (pitch) | 💻 Repositório |
| :---: | :---: | :---: |
| [hackathonctrl-elas.vercel.app](https://hackathonctrl-elas.vercel.app) | [hackathonctrl-elas.vercel.app/pitch](https://hackathonctrl-elas.vercel.app/pitch) | [github.com/interludeebloom/Hackathon-Ctrl-Elas](https://github.com/interludeebloom/Hackathon-Ctrl-Elas) |

> ⚠️ **Todos os dados exibidos na plataforma são fictícios** (empresas, avaliações, selos, vagas, perfis, publicações e conversas). Veja [Dados fictícios e limitações](#-dados-fictícios-e-limitações-do-protótipo).

</div>

---

## 🎯 Identidade e Gancho

O **Acessa Elas** não é apenas mais um portal de vagas. É um **ecossistema completo de inclusão profissional** desenhado especificamente para que mulheres — especialmente mulheres com deficiência (PcD) — encontrem empresas preparadas, avaliem ambientes reais de trabalho antes de se candidatar, contem com apoio humano na adaptação e compartilhem trajetórias com segurança e autonomia.

---

## 💡 O Problema e a Solução

### O Problema

No mercado de trabalho brasileiro, mulheres com deficiência enfrentam uma **dupla barreira estrutural**:

1. **Barreira de acesso opaca**: processos seletivos tradicionais raramente informam com clareza quais adaptações razoáveis existem no dia a dia, e muitas plataformas expõem ou exigem dados sensíveis de diagnóstico já na triagem.
2. **Barreira de permanência sem escuta**: mesmo após a contratação, falhas de acessibilidade digital, falta de legendas, metas incompatíveis ou ausência de acolhimento fazem com que talentos abandonem vagas logo nos primeiros 90 dias.
3. **Ausência de inteligência comunitária**: não há visibilidade confiável sobre *como as empresas realmente tratam mulheres PcD* na rotina, além do discurso institucional.

### A Solução na Prática

O **Acessa Elas** resolve essas três lacunas em uma jornada conectada de ponta a ponta:

| Pilar | Como funciona na prática | Arquivo principal |
| :--- | :--- | :--- |
| **1. Explorar Empresas & Selo Good to Work** | Páginas detalhadas de empresas com avaliações de mulheres PcD, indicadores de acessibilidade e critérios verificáveis do selo **Good to Work** (validade de 12 meses e direito de contestação). | [`Companies.tsx`](src/app/(frontend)/Companies.tsx) · [`SealPage.tsx`](src/app/(frontend)/SealPage.tsx) |
| **2. Oportunidades Sem Pedido de Diagnóstico** | Vagas e fluxo de candidatura em 2 passos claros que destacam **adaptações garantidas**, **forma de comunicação** e exigências reais — **nunca pedem laudo ou diagnóstico**. Empresas também podem publicar vagas inclusivas direto na plataforma. | [`Opportunities.tsx`](src/app/(frontend)/Opportunities.tsx) |
| **3. Comunidade & Carrossel na Home** | Feed temático interativo com busca e filtros por categoria (`#Conquista`, `#Dúvida`, `#Projeto`, `#Publicação`), publicações com mídia, carrossel automático acessível na tela inicial e bloqueio automático contra exposição acidental de dados pessoais (e-mail, CPF, telefone, @ de rede social e código CID de diagnóstico). | [`Feed.tsx`](src/app/(frontend)/Feed.tsx) · [`CommunityCarousel.tsx`](src/app/(frontend)/CommunityCarousel.tsx) |
| **4. Perfil Profissional com Privacidade LGPD** | Perfil completo com capa, habilidades, experiências, portfólio, selos de conquista, histórico de publicações na comunidade e **controle granular de consentimento**: informações sobre deficiência e recursos de acessibilidade vêm protegidas por padrão e podem ser ocultadas ou removidas a qualquer momento. | [`ProfilePage.tsx`](src/app/(frontend)/ProfilePage.tsx) · [`Signup.tsx`](src/app/(frontend)/Signup.tsx) |
| **5. Rede de Madrinhas (Chat em Mockup)** | Cada mulher conta com **duas madrinhas**: uma **Madrinha da empresa** (apoio interno para acessos e adaptações práticas) e uma **Madrinha da comunidade** (escuta sigilosa independente), acessíveis por um chat interativo em mockup de smartphone diretamente do perfil ou do acompanhamento. | [`Mentorship.tsx`](src/app/(frontend)/Mentorship.tsx) |
| **6. Acompanhamento Pós-Contratação (90 dias)** | Painel dedicado aos primeiros 90 dias com barra de progresso (`Semana 1`, `Mês 1`, `Mês 3`), check-ins privados confidenciais sobre adaptação e acolhimento, histórico cronológico e validação de privacidade nas anotações. | [`FollowUp.tsx`](src/app/(frontend)/FollowUp.tsx) |

<details id="acessibilidade-nativa-em-todo-o-site">
<summary><strong>♿ Clique para explorar o Painel Nativo de Acessibilidade (9 perfis prontos + 30 controles)</strong></summary>

<br />

Inspirado em boas práticas de tecnologia assistiva, o componente [`Accessibility.tsx`](src/app/(frontend)/Accessibility.tsx) oferece atalhos flutuantes persistentes na lateral da tela (**Acessibilidade**, **Libras** e **Navegação por Face**), além de suporte a **leitura por voz e ditado** (`Web Speech API`) e **atalhos de teclado (`Alt+Shift+1/2/3`)**:

- **9 Perfis Assistivos com 1 clique**:
  - `👁️ Usuário cego (leitor de tela)` · `🔍 Baixa visão` · `✋ Distúrbio de habilidades motoras` · `🎨 Daltonismo` · `⚡ Epilepsia` · `🎯 TDAH` · `🔤 Dislexia` · `🦻 Deficiência auditiva` · `🌀 Sensibilidade a movimentos`
- **Texto e Leitura**: 4 opções de fonte, fonte específica para dislexia (3 níveis), espaçamento entre parágrafos/palavras, largura de coluna, modo de leitura, máscara e guia de leitura.
- **Cores e Contraste**: temas claro, escuro, alto contraste, monocromático, alta/baixa saturação, inversão de cores e modo daltonismo (3 níveis), preservados via CSS Custom Properties em [`styles.css`](src/app/(frontend)/styles.css).
- **Navegação e Movimento**: foco reforçado, cursores ampliados (4 opções), zoom no conteúdo, teclado virtual, bloqueio completo de animações (`prefers-reduced-motion` + modo manual `still`) e simplificação visual.

</details>

<details>
<summary><strong>🏅 Critérios do Selo Good to Work — Acessa Elas</strong></summary>

<br />

Uma nota alta isolada **não** concede o selo. Em [`SealPage.tsx`](src/app/(frontend)/SealPage.tsx), o processo combina evidências documentais e análise humana em 8 pilares:

1. Acessibilidade física
2. Acessibilidade digital
3. Processo seletivo inclusivo
4. Políticas de inclusão
5. Adaptações razoáveis
6. Acolhimento
7. Crescimento na carreira
8. Boas avaliações da comunidade

O selo tem **validade de 12 meses** e garante **direito de contestação e revisão** tanto para empresas quanto para a comunidade.

</details>

---

## 📸 Demonstração Visual

<div align="center">

[![Site publicado](https://img.shields.io/badge/🚀_Site_publicado-Acessar-315F86?style=for-the-badge)](https://hackathonctrl-elas.vercel.app)
[![Pitch](https://img.shields.io/badge/🎤_Pitch-Ver_apresentação-87445F?style=for-the-badge)](https://hackathonctrl-elas.vercel.app/pitch)

</div>

### Prévia de Identidade Visual e Recursos do Produto

| Banner do Perfil & Inclusão | Selo Good to Work | Comunidade & Oficinas Acessíveis |
| :---: | :---: | :---: |
| <img src="public/banner-perfil.jpg" alt="Banner ilustrativo do perfil Acessa Elas em tons rosa e azul" width="320" /> | <img src="public/selo-good-to-work.png" alt="Selo Good to Work Acessa Elas" width="160" /> | <img src="public/post-oficina-acessibilidade.jpg" alt="Oficina prática de acessibilidade digital com designer e colegas" width="320" /> |


### Fluxo da Usuária na Plataforma

```mermaid
flowchart LR
    A["Início / Cadastro LGPD"] --> B["Explorar Empresas e Selo Good to Work"]
    A --> C["Oportunidades (Vagas sem diagnóstico)"]
    A --> D["Comunidade Acessa Elas"]
    B --> C
    C --> E["Candidatura em 2 Passos"]
    E --> F["Contratação Confirmada"]
    F --> G["Acompanhamento 90 Dias (Semana 1 · Mês 1 · Mês 3)"]
    G --> H["Check-in Privado e Sigiloso"]
    G --> I["Madrinha da Empresa + Madrinha da Comunidade (Chat Modal)"]
    D --> J["Meu Perfil e Conquistas"]
    J --> I
    A -. "Perfil empresa" .-> K["Painel da Empresa"]
    K --> L["Publicar Vaga Inclusiva"]
    L --> C
```

---

## 🏗️ Arquitetura e Stack

### Visão Arquitetural

A aplicação utiliza o **Next.js App Router** dividido em dois grupos de rotas desacoplados: a experiência interativa da plataforma em `(frontend)` e a camada administrativa/API do **Payload CMS** em `(payload)` (com suporte nativo a REST, GraphQL e plugin MCP).

```mermaid
flowchart TD
    User["Usuária / Empresa / Jurado (Navegador)"] --> Access["Acessibilidade Transversal (Accessibility.tsx + styles.css)"]
    User --> Shell["Orquestrador da Plataforma (Platform.tsx)"]

    subgraph Frontend["Grupo (frontend) — Next.js App Router + React 19"]
        Shell --> Home["Início · Intro · HowItWorks · CommunityCarousel"]
        Shell --> Biz["Empresas · CompanyPage · SealPage"]
        Shell --> Jobs["Opportunities · Candidatura 2 Passos · Publicar Vaga"]
        Shell --> Social["Feed · Signup LGPD · ProfilePage"]
        Shell --> Care["Mentorship (MentorPhone) · FollowUp (90 dias)"]
    end

    subgraph Privacy["Camada de Privacidade e UI"]
        UI["ui.ts (personalData regex · WCAG helpers · share)"]
        Social --> UI
        Care --> UI
    end

    subgraph Backend["Grupo (payload) — Payload CMS 4 + Next Server"]
        Config["payload.config.ts (i18n PT · MCP Plugin)"]
        Cols["Collections: Admins · Media · Folders · Tags"]
        APIs["Rotas /admin · /api/[...slug] · /api/graphql"]
        Config --> Cols
        Config --> APIs
    end
```

### Stack Tecnológica e Justificativa

| Tecnologia | Versão | Por que foi escolhida |
| :--- | :--- | :--- |
| **Next.js (App Router)** | `16.4.6` | Renderização híbrida, roteamento modular entre plataforma pública `(frontend)` e painel administrativo `(payload)`, além de build `standalone` pronto para deploy. |
| **React** | `19.3.1` | Componentização reativa fluida para navegação sem recarregamento, modais nativos (`<dialog>`), carrossel controlado e estado em tempo real dos check-ins. |
| **TypeScript** | `6.0.3` | Tipagem estrita de ponta a ponta entre perfis, vagas, empresas, avaliações e mensagens de mentoria, reduzindo erros em tempo de desenvolvimento. |
| **Tailwind CSS** | `^4.0.0` | Estilização utilitária combinada a CSS Custom Properties em [`styles.css`](src/app/(frontend)/styles.css), permitindo troca instantânea de temas (Claro, Escuro, Alto Contraste, Daltonismo). |
| **Payload CMS** | `4.0.0-beta.11` | CMS headless integrado diretamente ao projeto com painel administrativo em português (`@payloadcms/translations`), gestão de mídia/tags, API REST, GraphQL e `@payloadcms/plugin-mcp`. |
| **Web APIs Nativas** | Browser | `<dialog>` nativo para trap de foco acessível no chat das madrinhas, `prefers-reduced-motion` e `Web Speech API` para leitura e preenchimento por voz sem peso extra de bundle. |
| **oxfmt** | `^0.73.0` | Formatação ultrarrápida para manter padronização de código entre todas as integrantes da equipe durante o hackathon. |

<details>
<summary><strong>📂 Estrutura de Pastas do Projeto (clique para expandir)</strong></summary>

```text
Hackathon-Ctrl-Elas/
├── public/                              # Ativos estáticos (logos, selo, banners, fotos da comunidade)
├── src/
│   ├── payload.config.ts                # Configuração do Payload CMS (i18n pt, plugins e coleções)
│   ├── payload-types.ts                 # Tipos gerados pelo Payload
│   ├── collections/
│   │   ├── Admins.ts                    # Usuárias administradoras do CMS
│   │   ├── Media.ts                     # Upload e armazenamento de mídia
│   │   ├── Folders.ts                   # Organização de pastas de mídia
│   │   └── Tags.ts                      # Taxonomia e marcações
│   ├── lib/
│   │   ├── payload.ts                   # Cliente Payload e helpers server-side
│   │   ├── make-site-settings.ts        # Configurações globais do site
│   │   └── make-custom-code.tsx         # Suporte a blocos customizados
│   └── app/
│       ├── (frontend)/                  # Interface principal do Acessa Elas
│       │   ├── page.tsx                 # Ponto de entrada renderizando Platform
│       │   ├── Platform.tsx             # Shell principal, navegação e estado da jornada
│       │   ├── Accessibility.tsx        # Barra flutuante + painel com 9 perfis e 30+ controles
│       │   ├── Companies.tsx            # Listagem e filtros de empresas inclusivas
│       │   ├── CompanyPage.tsx          # Detalhes da empresa, indicadores e envio de avaliações
│       │   ├── SealPage.tsx             # Regras, critérios e validade do Selo Good to Work
│       │   ├── Opportunities.tsx        # Vagas, filtros e compatibilidade com perfil
│       │   ├── Feed.tsx                 # Comunidade com busca, filtros e proteção LGPD
│       │   ├── CommunityCarousel.tsx    # Carrossel acessível de publicações na Home
│       │   ├── ProfilePage.tsx          # Perfil completo, conquistas e abertura do chat modal
│       │   ├── Mentorship.tsx           # Diretório de madrinhas + MentorPhone (chat em mockup)
│       │   ├── FollowUp.tsx             # Página de acompanhamento pós-contratação (90 dias)
│       │   ├── Signup.tsx               # Cadastro acessível para mulheres PcD e empresas
│       │   ├── HowItWorks.tsx           # Seção explicativa da jornada na Home
│       │   ├── Intro.tsx                # Animação de abertura respeitando still/reduced-motion
│       │   ├── data.ts & people.ts      # Dados estruturados de empresas, vagas, perfis e madrinhas
│       │   ├── ui.ts                    # Classes utilitárias e filtro personalData() (anti-vazamento)
│       │   └── styles.css               # Tokens de tema, contraste e regras de acessibilidade
│       └── (payload)/                   # Painel /admin, API REST e GraphQL do Payload CMS
├── BRIEFING.md                          # Documento de conceito e identidade visual do projeto
├── next.config.ts                       # Configuração Next.js + withPayload
└── package.json                         # Dependências e scripts
```

</details>

---

## 🚀 Guia de Instalação e Execução

Siga os passos abaixo para rodar o **Acessa Elas** localmente em menos de 3 minutos.

### 1. Pré-requisitos

Verifique se possui as versões compatíveis (conforme `engines` do [`package.json`](package.json)):

- **Node.js**: `^24.22.3` ou `>=26.13.1`
- **pnpm**: `^9`, `^10` ou `^11` (`npm install -g pnpm`)
- **Git**

### 2. Clonar o repositório e instalar dependências

```bash
git clone https://github.com/interludeebloom/Hackathon-Ctrl-Elas.git
cd Hackathon-Ctrl-Elas
pnpm install
```

### 3. Configurar variáveis de ambiente (`.env`)

Crie um arquivo `.env.local` na raiz do projeto (ou ajuste conforme seu ambiente se utilizar o painel `/admin` do Payload CMS):

```env
# Porta do servidor Next.js (padrão: 3000)
PORT=3000

# Chave secreta usada pelo Payload CMS caso inicialize o painel /admin
PAYLOAD_SECRET=troque-por-uma-chave-segura-aleatoria

# String de conexão de banco (se configurar adapter persistente no Payload)
# DATABASE_URL=mongodb://127.0.0.1/acessa-elas

# Opcional: URL pública de preview (usada em allowedDevOrigins / Server Actions)
# FIGMA_PUBLIC_URL=https://sua-url-de-preview.example
```

<details>
<summary><strong>ℹ️ Detalhes sobre as variáveis de ambiente</strong></summary>

| Variável | Obrigatória para o Frontend? | Descrição |
| :--- | :---: | :--- |
| `PORT` | Não | Porta onde o Next.js sobe localmente (padrão `3000`). |
| `PAYLOAD_SECRET` | Apenas ao usar `/admin` | Segredo criptográfico para assinatura de tokens e sessões do Payload CMS. |
| `DATABASE_URL` | Apenas com banco externo | Conexão de banco quando o Payload CMS é conectado a um banco persistente. |
| `FIGMA_PUBLIC_URL` | Não | Origem adicional permitida para HMR/Server Actions em proxies de preview (`next.config.ts`). |

</details>

### 4. Subir o projeto localmente

```bash
# Modo desenvolvimento (Next.js)
pnpm dev
```

Depois de iniciar, acesse no navegador:

- **Plataforma Acessa Elas**: [http://localhost:3000](http://localhost:3000)
- **Painel CMS (Payload Admin)**: [http://localhost:3000/admin](http://localhost:3000/admin)

**Atalho no Windows:** dê dois cliques em [`run-site.bat`](run-site.bat). O script confere se o Node.js está instalado, instala as dependências na primeira vez (`corepack pnpm@10 install`) e inicia o site em `http://localhost:3000`.

> As variáveis de ambiente do passo 3 **não são necessárias para navegar no protótipo**; elas só importam para quem quiser ativar o painel `/admin` do Payload com banco próprio. Para avaliar, o caminho mais rápido é o [site publicado](https://hackathonctrl-elas.vercel.app).

### 5. Outros comandos úteis

```bash
# Verificar tipagem TypeScript sem emitir arquivos
npx tsc --noEmit -p .

# Build de produção (Payload + Next.js standalone)
pnpm build

# Subir build de produção
pnpm start

# Formatar código com oxfmt
pnpm format
```

---

## 🧭 Roteiro de Avaliação em 2 Minutos

Sem instalar nada, acesse o [site publicado](https://hackathonctrl-elas.vercel.app) e siga estes passos:

1. **Acessibilidade:** clique no botão flutuante **Acessibilidade**, na lateral da tela, e ative o perfil **Baixa visão**. O site inteiro se ajusta na hora.
2. **Vaga sem diagnóstico:** no menu, abra **Oportunidades**, escolha uma vaga e veja a seção **Acessibilidade e adaptações**. Clique em **Candidatar-se**: em nenhum momento é pedido laudo ou diagnóstico.
3. **Madrinhas:** abra **Meu perfil** e clique em **Conversar com madrinha** para ver o chat no mockup de celular.
4. **Proteção de dados:** em **Comunidade**, tente publicar um texto com um e-mail ou um número como `123.456.789-00`. A publicação é bloqueada com um aviso de privacidade.
5. **Empresas e selo:** em **Explorar empresas**, abra uma empresa para ver as avaliações, os indicadores de acessibilidade e os critérios do Selo Good to Work.

A apresentação do projeto está em [/pitch](https://hackathonctrl-elas.vercel.app/pitch).

---

## 🔒 Dados Fictícios e Limitações do Protótipo

**Todos os dados exibidos são fictícios**, criados apenas para demonstrar o protótipo: empresas, avaliações, certificações, vagas, perfis, publicações e conversas. Nenhum dado real ou sensível de pessoas é coletado ou armazenado.

Para deixar claro o que é funcional e o que é demonstração:

- **Sem login e sem banco de dados real:** cadastro, candidaturas, publicações e check-ins ficam só na memória do navegador e somem ao recarregar a página.
- **Chat das madrinhas simulado:** as conversas são um mockup; não há pessoas reais respondendo.
- **Libras e Navegação por face:** os botões existem, mas os recursos aparecem como "em breve". A integração com o VLibras e com reconhecimento facial está no roadmap.
- **Selo Good to Work:** os critérios e o processo estão descritos, mas não há fluxo real de auditoria; os selos exibidos são fictícios.
- **Filtro de dados pessoais:** reconhece padrões comuns (e-mail, CPF, telefone, @ de rede social e código CID), não todos os casos possíveis.

---

## 🗺️ Próximos Passos (Roadmap)

O que planejamos evoluir após as horas intensas do hackathon para levar o **Acessa Elas** a escala nacional:

### Curto Prazo (Pós-Hackathon)
- [ ] **Persistência completa no Payload CMS + Autenticação**: migrar perfis, candidaturas, vagas, posts da comunidade e histórico de check-ins de 90 dias do estado em memória para coleções persistentes com login seguro.
- [ ] **Integração oficial VLibras & Navegação por Face**: conectar o botão flutuante de Libras ao widget oficial VLibras e integrar reconhecimento facial via MediaPipe no atalho de Navegação por Face.
- [ ] **Moderação humana + fila de auditoria do Selo Good to Work**: fluxo administrativo para empresas anexarem evidências e para o comitê registrar pareceres públicos de concessão ou contestação.

### Médio Prazo
- [ ] **Dashboard B2B de Inclusão para Empresas**: indicadores agregados e anonimizados de retenção nos primeiros 90 dias, cumprimento de adaptações e feedback sem violar o sigilo das colaboradoras.
- [ ] **Matching ético por necessidades de acessibilidade**: ranqueamento de vagas baseado exclusivamente em compatibilidade profissional + recursos reais oferecidos pela empresa (sem expor dados médicos).
- [ ] **Notificações acessíveis multicanal**: lembretes de check-ins e mensagens de madrinhas por e-mail acessível, texto ou resumo semanal configurável.

### Longo Prazo
- [ ] **Aplicativo PWA offline-first**: suporte completo para baixa conectividade e uso fluido em leitores de tela móveis (TalkBack e VoiceOver).
- [ ] **Parcerias institucionais e ONGs**: integração com redes de apoio, institutos de tecnologia assistiva e secretarias de inclusão para ampliar a base de empresas certificadas.

---

## 👩‍💻 Equipe — Ctrl+Elas

Projeto idealizado e desenvolvido no **Hackathon Conectadas Brasília** pela equipe **Ctrl+Elas**:

| Integrante | Papel no Projeto | Links |
| :--- | :--- | :--- |
| **Amanda Weiler** | Desenvolvimento Full-Stack, Arquitetura e Acessibilidade (`Platform`, `Companies`, `Accessibility`, `Payload`) | [![GitHub](https://img.shields.io/badge/GitHub-interludeebloom-181717?style=flat-square&logo=github)](https://github.com/interludeebloom) |
| **Grazielly Sabino** | Desenvolvimento Front-end, Comunidade, Perfil, Chat de Madrinhas e Pós-Contratação (`Feed`, `ProfilePage`, `FollowUp`) | [![GitHub](https://img.shields.io/badge/GitHub-sabinograzielly-181717?style=flat-square&logo=github)](https://github.com/sabinograzielly) |
| **Ana Júlia Alemar de Souza** | Desenvolvimento Front-end, Fluxo de Oportunidades e Experiência de Vagas (`Opportunities`) | [![GitHub](https://img.shields.io/badge/GitHub-Ynajooje-181717?style=flat-square&logo=github)](https://github.com/Ynajooje) |
| **Ramyne Fernandes** | Ideação, documentos de entrega e pitch | |

---

## 🤖 Declaração de Uso de Inteligência Artificial

A equipe utilizou ferramentas de IA generativa como apoio: **Claude** e **Claude Code** (Anthropic), **Gemini** (Google) e **Antigravity** (Google). Elas apoiaram a ideação, a escrita e revisão de código, a redação de textos e documentação (incluindo este README) e a preparação do pitch. Todo o conteúdo gerado com apoio de IA foi revisado, ajustado e validado pela equipe, que é responsável pelas decisões e pela entrega final.

---

<div align="center">

**Acessa Elas** · *Mais oportunidades. Mais conexões. Mais autonomia.*

Feito com propósito para o **Hackathon Conectadas Brasília** (04/12 a 06/12/2026)

</div>
