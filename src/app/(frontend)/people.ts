// Pessoas, vagas e conteúdos fictícios, usados apenas para demonstrar o protótipo.
export type Job = { title:string; company:string; work:string; location:string; access:string; communication:string; area:string; mode:string; salary:string; requirements:string; date:string }

export const exampleJobs: Job[] = [
  { title:'Designer gráfica', company:'Ateliê Horizonte', work:'Criar materiais digitais e organizar arquivos de design.', location:'Brasil', mode:'Remoto', area:'Design', salary:'R$ 3.500 a R$ 4.500', requirements:'Identidade visual, portfólio', access:'Entrevista por texto ou vídeo com legendas.', communication:'Texto', date:'01/12/2026' },
  { title:'Redatora de conteúdo', company:'Estúdio Ipê', work:'Revisar textos e preparar materiais para redes sociais.', location:'São Paulo · SP', mode:'Híbrido', area:'Comunicação', salary:'', requirements:'Redação, revisão', access:'Seleção por texto e orientações por escrito.', communication:'Texto', date:'28/11/2026' },
  { title:'Assistente administrativa', company:'Coletivo Vereda', work:'Organizar agendas e atualizar planilhas.', location:'Brasília · DF', mode:'Híbrido', area:'Administração', salary:'R$ 2.200', requirements:'Planilhas, organização', access:'Entrada sem degraus e entrevista com intérprete mediante agendamento.', communication:'Libras', date:'20/11/2026' },
]

export type Profile = {
  name:string; title:string; about:string; company:string; city:string; area:string; skills:string; experience:string; education:string
  portfolio:string; achievements:string; interests:string; mode:string; contact:string; referrals:number; openTo:string[]; extra:{title:string;text:string}[]
  needs:string; useNeeds:boolean; disability:string; consent:boolean; showDisability:boolean; showName:boolean; showCity:boolean; photo:string; cover:string
}
export const exampleProfile: Profile = {
  name:'Larissa Monteiro', title:'Designer de Produto Sênior | Acessibilidade Digital (WCAG 2.2) | Pesquisa com Usuárias | Mentora de Carreira',
  about:'Sou designer de produto com mais de 6 anos de atuação desenhando experiências digitais acessíveis, claras e funcionais do rascunho à entrega.\n\nTenho baixa visão e levo essa vivência para pesquisas com usuárias reais, auditorias de contraste e navegação por teclado, além de mentorar mulheres PcD que estão entrando na área de produto e tecnologia.',
  company:'Estúdio Maré', city:'Brasília, Distrito Federal, Brasil', area:'Design',
  skills:'Design Systems Acessíveis, WCAG 2.2 AA/AAA, Pesquisa com Usuárias, Prototipagem no Figma, Testes com Leitor de Tela (NVDA e VoiceOver), Arquitetura da Informação, Design Critique Inclusivo, Facilitadora de Oficinas',
  experience:'Designer de Produto Sênior · Estúdio Maré · mar/2024 até hoje — Liderança de design system acessível, auditorias WCAG 2.2 AA e testes quinzenais com usuárias PcD.\nDesigner de Produto Plena · Coletivo Brisa Digital · fev/2022 a fev/2024 — Fluxos de onboarding acessíveis, prototipação no Figma e pesquisa qualitativa remota.\nConsultora de Acessibilidade Digital · Projetos Autônomos · 2020 a 2022 — Revisão de contraste, navegação por teclado e capacitação de times de produto.',
  education:'Pós-graduação em Design de Experiência e Acessibilidade Digital · Instituto Horizonte · 2023\nBacharelado em Design Gráfico e Digital · Universidade de Brasília (UnB) · 2019\nCertificação IAAP CPACC · Fundamentos de Acessibilidade · 2024',
  portfolio:'Sistema de Design Maré UI — Biblioteca de 42 componentes com contraste AA/AAA e foco visível\nGuia Prático de Contraste, Tipografia e Leitor de Tela para Pequenos Negócios\nRedesign Acessível de Aplicativo de Saúde e Agendamento (redução de 38% nos erros de preenchimento)\nKit de Pesquisa Inclusiva — Roteiros de entrevista adaptados para baixa visão e neurodivergência',
  achievements:'Prêmio Mulheres na Tecnologia Acessível · Destaque Comunidade (2025)\n8 mentorias concluídas com mulheres PcD em transição para Produto e UX\nOficina "Interfaces para Todas as Pessoas" ministrada para +120 participantes\nCertificação Internacional em Acessibilidade Web (WCAG 2.2)',
  interests:'Design inclusivo, Tecnologia assistiva, Design systems, Liderança feminina em produto, Comunicação acessível', mode:'Remoto', contact:'Texto', referrals:5,
  openTo:['Mentoria para iniciantes','Projetos de consultoria','Palestras e oficinas','Trocas sobre acessibilidade'],
  extra:[
    {
      title:'Idiomas e comunicação',
      text:'Português (nativo) · Inglês (avançado para leitura e documentação técnica) · Noções básicas de Libras (em formação)',
    },
    {
      title:'Publicações e palestras',
      text:'Artigo "Por que acessibilidade começa no rascunho" · Palestra no Encontro UX Brasília sobre testes com leitor de tela e autonomia de usuárias com baixa visão.',
    },
  ],
  needs:'legendas em reuniões, leitor de tela, alto contraste, materiais enviados com antecedência', useNeeds:true, disability:'baixa visão', consent:true, showDisability:true, showName:true, showCity:true,
  photo:'/foto-perfil.avif', cover:'/banner-perfil.jpg',
}

export type Mentor = { name:string; area:string; bio:string }
export const mentors: Mentor[] = [
  { name:'Renata Lima', area:'Carreira e comunidade', bio:'Apoia quem está começando em uma equipe nova.' },
  { name:'Paula Nunes', area:'Design e portfólio', bio:'Troca experiências sobre portfólio e entrevistas.' },
  { name:'Joana Alves', area:'Redação e trabalho remoto', bio:'Ajuda a organizar rotina e combinados por escrito.' },
]
