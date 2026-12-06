# Acessa Elas — Manual Técnico Mínimo

**Equipe:** Ctrl+Elas · **Evento:** Hackathon Conectadas em Brasília (04 a 06/12/2026)

## 1. O que é o projeto

O **Acessa Elas** é um protótipo navegável de plataforma de inclusão profissional para mulheres e mulheres com deficiência (PcD). Ele reúne: exploração de empresas com o selo *Good to Work*, vagas que não pedem laudo nem diagnóstico, comunidade, perfil com controle de privacidade (LGPD), rede de madrinhas (chat em mockup), acompanhamento dos primeiros 90 dias após a contratação e um painel próprio de acessibilidade.

## 2. Links

| Item | Link |
| :--- | :--- |
| Repositório (código-fonte) | https://github.com/interludeebloom/Hackathon-Ctrl-Elas |
| Site publicado | https://hackathonctrl-elas.vercel.app |
| Apresentação (pitch) | https://hackathonctrl-elas.vercel.app/pitch |

> A rota `/pitch` está no código da branch `aba/pitch` do repositório (`src/app/(frontend)/pitch/`).

## 3. Tecnologias

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS 4** para estilos
- **Payload CMS 4 (beta)** incluído no template, com painel em `/admin` (não é necessário para usar o protótipo)
- Hospedagem do site publicado: **Vercel** (configuração em `vercel.json`)

## 4. Requisitos

- **Node.js** `^24.22.3` ou `>=26.13.1` (conforme `engines` do `package.json`)
- **pnpm** 9, 10 ou 11 (ou `corepack`, que já vem com o Node.js)
- **Git**

## 5. Como executar localmente

```bash
git clone https://github.com/interludeebloom/Hackathon-Ctrl-Elas.git
cd Hackathon-Ctrl-Elas
pnpm install
pnpm dev
```

Depois abra **http://localhost:3000** no navegador.

**Atalho no Windows:** dê dois cliques em `run-site.bat`. O script confere se o Node.js está instalado, instala as dependências na primeira vez (`corepack pnpm@10 install`) e inicia o site em `http://localhost:3000`.

**Outros comandos (definidos no `package.json`):**

| Comando | Para que serve |
| :--- | :--- |
| `pnpm build` | Gera o build de produção |
| `pnpm start` | Sobe o build de produção |
| `pnpm format` | Formata o código |

## 6. Como usar (sem instalar nada)

Acesse o site publicado e navegue pelas abas do menu: **Início**, **Explorar empresas**, **Oportunidades**, **Comunidade** e **Meu perfil** (onde também ficam as madrinhas e o acompanhamento). O botão flutuante de **Acessibilidade**, na lateral da tela, abre os perfis assistivos e os ajustes de leitura, cor e movimento.

## 7. Estrutura básica de pastas

```
Hackathon-Ctrl-Elas/
├── public/                 imagens, logo e ícones
├── src/
│   ├── app/
│   │   ├── (frontend)/     páginas e componentes do site (Platform.tsx, Companies.tsx,
│   │   │                   Opportunities.tsx, Feed.tsx, ProfilePage.tsx, Mentorship.tsx,
│   │   │                   FollowUp.tsx, Accessibility.tsx, data.ts, styles.css)
│   │   └── (payload)/      painel /admin e API do Payload (gerado pelo template)
│   ├── collections/        coleções do Payload (Admins, Media, Tags, Folders)
│   └── payload.config.ts   configuração do Payload
├── package.json            dependências e scripts
├── run-site.bat / .ps1     atalho para rodar no Windows
├── vercel.json             configuração do deploy
└── README.md               documentação completa do projeto
```

## 8. Dados fictícios

**Todos os dados exibidos são fictícios**, criados apenas para demonstrar o protótipo: empresas, avaliações, certificações, vagas, perfis, publicações e conversas. Nenhum dado real ou sensível de pessoas é coletado ou armazenado. As informações digitadas durante a navegação ficam apenas na memória do navegador e não são enviadas a nenhum servidor.

## 9. Declaração de uso de Inteligência Artificial

A equipe utilizou ferramentas de IA generativa (**Claude** e **Claude Code**, da Anthropic) como apoio na ideação, na escrita e revisão de código, na redação de textos e documentação (incluindo este manual) e na preparação do pitch. Todo o conteúdo gerado com apoio de IA foi revisado, ajustado e validado pela equipe, que é responsável pelas decisões e pela entrega final.
