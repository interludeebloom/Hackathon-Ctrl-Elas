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
// Pessoa fictícia. Ela escolheu mostrar que tem baixa visão; em novos cadastros isso vem desligado.
export const exampleProfile: Profile = {
  name:'Larissa Monteiro', title:'Designer de produto | Acessibilidade digital | Pesquisa com usuárias | Mentora de iniciantes',
  about:'Desenho produtos digitais que mais pessoas conseguem usar. Tenho baixa visão e levo essa vivência para as pesquisas, junto com a escuta de outras usuárias.',
  company:'Estúdio Maré (fictício)', city:'Brasília, Distrito Federal, Brasil', area:'Design',
  skills:'Identidade visual, Acessibilidade digital, Pesquisa com usuárias, Prototipagem, Leitor de tela',
  experience:'Designer de produto · Estúdio Maré (fictício) · 2024 até hoje\nConsultora de acessibilidade · Projetos autônomos · 2022 a 2024',
  education:'Instituto Horizonte (fictício) · Design de Produto',
  portfolio:'Guia de contraste e tipografia para pequenos negócios\nRevisão de acessibilidade de um aplicativo de agendamento',
  achievements:'Primeira oficina de design acessível ministrada\nMentoria concluída com 3 iniciantes\nCertificação em acessibilidade digital', interests:'Design inclusivo', mode:'Remoto', contact:'Texto', referrals:3,
  openTo:['Projetos freelance','Mentoria'], extra:[],
  needs:'legendas, leitor de tela', useNeeds:true, disability:'baixa visão', consent:true, showDisability:true, showName:true, showCity:true,
  photo:'/perfil-exemplo.svg', cover:'/capa-exemplo.svg',
}

export type Mentor = { name:string; area:string; bio:string }
export const mentors: Mentor[] = [
  { name:'Renata Lima', area:'Carreira e comunidade', bio:'Apoia quem está começando em uma equipe nova.' },
  { name:'Paula Nunes', area:'Design e portfólio', bio:'Troca experiências sobre portfólio e entrevistas.' },
  { name:'Joana Alves', area:'Redação e trabalho remoto', bio:'Ajuda a organizar rotina e combinados por escrito.' },
]
