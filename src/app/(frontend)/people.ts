// Pessoas, vagas e conteúdos fictícios, usados apenas para demonstrar o protótipo.
export type Job = { title:string; company:string; work:string; location:string; access:string; communication:string; area:string; mode:string; salary:string; requirements:string; date:string }

export const exampleJobs: Job[] = [
  { title:'Designer gráfica', company:'Ateliê Horizonte', work:'Criar materiais digitais e organizar arquivos de design.', location:'Brasil', mode:'Remoto', area:'Design', salary:'R$ 3.500 a R$ 4.500', requirements:'Identidade visual, portfólio', access:'Entrevista por texto ou vídeo com legendas.', communication:'Texto', date:'01/12/2026' },
  { title:'Redatora de conteúdo', company:'Estúdio Ipê', work:'Revisar textos e preparar materiais para redes sociais.', location:'São Paulo · SP', mode:'Híbrido', area:'Comunicação', salary:'', requirements:'Redação, revisão', access:'Seleção por texto e orientações por escrito.', communication:'Texto', date:'28/11/2026' },
  { title:'Assistente administrativa', company:'Coletivo Vereda', work:'Organizar agendas e atualizar planilhas.', location:'Brasília · DF', mode:'Híbrido', area:'Administração', salary:'R$ 2.200', requirements:'Planilhas, organização', access:'Entrada sem degraus e entrevista com intérprete mediante agendamento.', communication:'Libras', date:'20/11/2026' },
]

export type Profile = {
  name:string; title:string; about:string; city:string; area:string; skills:string; experience:string; education:string
  portfolio:string; achievements:string; interests:string; mode:string; contact:string
  needs:string; useNeeds:boolean; disability:string; consent:boolean; showName:boolean; showCity:boolean; photo:string; cover:string
}
export const exampleProfile: Profile = {
  name:'Mariana Costa', title:'Designer gráfica', about:'Crio identidades visuais para pequenos negócios.', city:'Brasília · DF', area:'Design',
  skills:'Identidade visual, ilustração, organização', experience:'Designer autônoma (2023 até hoje)', education:'Tecnólogo em Design Gráfico',
  portfolio:'Identidades visuais para pequenos negócios.', achievements:'Primeiro projeto com guia de marca entregue', interests:'Design inclusivo',
  mode:'Remoto', contact:'Texto', needs:'', useNeeds:false, disability:'', consent:false, showName:true, showCity:true, photo:'', cover:'',
}

export type Mentor = { name:string; area:string; bio:string }
export const mentors: Mentor[] = [
  { name:'Renata Lima', area:'Carreira e comunidade', bio:'Apoia quem está começando em uma equipe nova.' },
  { name:'Paula Nunes', area:'Design e portfólio', bio:'Troca experiências sobre portfólio e entrevistas.' },
  { name:'Joana Alves', area:'Redação e trabalho remoto', bio:'Ajuda a organizar rotina e combinados por escrito.' },
]
