// Empresas, avaliações e certificações fictícias, usadas apenas para demonstrar o protótipo.
export type Seal = 'Selo concedido' | 'Em avaliação' | 'Sem certificação'

export const indicators = [
  ['environment','Acessibilidade do ambiente'],
  ['selection','Inclusão no processo seletivo'],
  ['welcome','Acolhimento da equipe'],
  ['growth','Oportunidades de crescimento'],
  ['adaptations','Adaptações razoáveis'],
  ['respect','Respeito e tratamento profissional'],
] as const

export const questions = [
  ['selection','Como foi o processo seletivo?'],
  ['adaptations','A empresa ofereceu adaptações necessárias?'],
  ['physical','O ambiente físico era acessível?'],
  ['digital','As ferramentas digitais eram acessíveis?'],
  ['welcome','Como foi o relacionamento com a equipe?'],
  ['respect','Você se sentiu respeitada?'],
  ['growth','Existiam oportunidades de crescimento?'],
] as const

export type Key = typeof questions[number][0]
export type Review = { author:string; period:string; scores:Partial<Record<Key,number>>; recommends:boolean; comment:string; reply?:string }

export type Company = {
  name:string; initials:string; sector:string; city:string; size:string; model:string; seal:Seal; sealNote:string
  features:string[]; about:string; culture:string; policies:string; physical:string; digital:string
  adaptations:string; selection:string; experiences:string[]; verified:string[]; reviews:Review[]
}

const review = (period:string, [selection,adaptations,physical,digital,welcome,respect,growth]:number[], recommends:boolean, comment:string, author='Avaliação anônima'):Review =>
  ({ author, period, recommends, comment, scores: Object.fromEntries(Object.entries({selection,adaptations,physical,digital,welcome,respect,growth}).filter(([,v])=>v>0)) })

export const companies: Company[] = [
  { name:'Ateliê Horizonte', initials:'AH', sector:'Design e comunicação', city:'Remoto', size:'Pequena', model:'Remoto', seal:'Selo concedido',
    sealNote:'Concedido mediante avaliação de critérios, com validade de 12 meses.',
    features:['Legendas em reuniões','Compatível com leitor de tela','Horário flexível'],
    about:'Estúdio criativo que desenvolve materiais digitais e identidade visual para pequenos negócios.',
    culture:'Combinados registrados por escrito e reuniões com pauta enviada antes.',
    policies:'Declara não pedir diagnóstico e ter um canal para pedidos de adaptação.',
    physical:'Equipe remota, sem sede aberta à equipe.',
    digital:'Declara usar ferramentas navegáveis por teclado e reuniões com legendas.',
    adaptations:'Horário flexível, instruções por escrito e equipamento sob pedido.',
    selection:'Entrevista por texto ou vídeo com legendas, à escolha da candidata.',
    experiences:['“As tarefas chegam por escrito, e posso revisar com calma.”'],
    verified:['Modelo de entrevista com legendas conferido','Canal de adaptações conferido'],
    reviews:[
      { ...review('2º semestre de 2026',[5,5,0,4,5,5,4],true,'O processo foi claro e pude escolher como conversar.'), reply:'Obrigada por contar! Seguimos deixando o processo seletivo cada vez mais flexível.' },
      review('2º semestre de 2026',[4,5,0,4,5,5,3],true,'Pedi instruções por escrito e fui atendida na primeira semana.'),
      review('1º semestre de 2026',[5,4,0,3,4,5,3],true,'Boa acolhida. Uma das ferramentas ainda tem botões sem nome.'),
    ] },
  { name:'Estúdio Ipê', initials:'EI', sector:'Produção de conteúdo', city:'São Paulo · SP', size:'Média', model:'Híbrido', seal:'Em avaliação',
    sealNote:'Evidências em análise pela equipe. Decisão em andamento.',
    features:['Compatível com leitor de tela','Entrada sem degraus'],
    about:'Produtora de textos e conteúdo acessível para sites e redes sociais.',
    culture:'Equipe híbrida com um dia presencial por semana.',
    policies:'Declara ter uma política de diversidade em revisão.',
    physical:'Declara entrada sem degraus. Banheiro acessível não informado.',
    digital:'Declara testar o gestor de tarefas com leitor de tela.',
    adaptations:'Combinadas caso a caso.',
    selection:'Seleção por texto, com orientações por escrito.',
    experiences:['“A liderança escuta, mas algumas respostas demoram.”'],
    verified:['Seleção por texto conferida'],
    reviews:[
      review('2º semestre de 2026',[4,3,3,4,4,4,3],true,'Seleção tranquila. O pedido de cadeira ajustável levou um mês.'),
      review('1º semestre de 2026',[4,3,4,5,4,5,3],true,'Gostei das orientações por escrito.'),
      review('1º semestre de 2026',[3,2,3,4,3,4,2],false,'Faltou clareza sobre como crescer na equipe.'),
    ] },
  { name:'Coletivo Vereda', initials:'CV', sector:'Serviços administrativos', city:'Brasília · DF', size:'Pequena', model:'Híbrido', seal:'Sem certificação',
    sealNote:'A empresa não tem o selo. Isso não é uma avaliação negativa.',
    features:['Entrada sem degraus','Intérprete de Libras sob agendamento'],
    about:'Coletivo especializado em apoio administrativo e gestão de rotinas.',
    culture:'Organização por escalas e reuniões semanais.',
    policies:'Não informou política formal de inclusão.',
    physical:'Declara entrada sem degraus.',
    digital:'Não informado.',
    adaptations:'Intérprete de Libras mediante agendamento.',
    selection:'Entrevista com intérprete mediante agendamento.',
    experiences:[],
    verified:[],
    reviews:[
      review('2º semestre de 2026',[4,3,4,2,4,4,3],true,'Tive intérprete na entrevista. As planilhas são difíceis de usar.'),
    ] },
  { name:'Oficina Aurora', initials:'OA', sector:'Tecnologia', city:'Recife · PE', size:'Grande', model:'Presencial', seal:'Sem certificação',
    sealNote:'A empresa não tem o selo. Isso não é uma avaliação negativa.',
    features:[],
    about:'Empresa especializada em suporte técnico e atendimento.', culture:'Não informado.', policies:'Não informado.', physical:'Não informado.',
    digital:'Não informado.', adaptations:'Não informado.', selection:'Não informado.', experiences:[], verified:[], reviews:[] },
]

export const MIN_REVIEWS = 3
export const decimal = (n:number) => n.toLocaleString('pt-BR',{minimumFractionDigits:1,maximumFractionDigits:1})
const mean = (list:number[]) => list.length ? list.reduce((a,b)=>a+b,0)/list.length : null

export function reviewScore(r:Review, indicator:string) {
  const keys = indicator === 'environment' ? ['physical','digital'] : [indicator]
  return mean(keys.map(k=>r.scores[k as Key]).filter((v):v is number=>!!v))
}
export function indicatorScore(c:Company, indicator:string) {
  const values = c.reviews.map(r=>reviewScore(r,indicator)).filter((v):v is number=>v!==null)
  return { count:values.length, value: values.length>=MIN_REVIEWS ? mean(values) : null }
}
export function rating(c:Company) { return mean(c.reviews.map(r=>mean(Object.values(r.scores))!)) }
export const countLabel = (n:number) => n===0 ? 'Sem avaliações' : `${n} ${n===1?'avaliação':'avaliações'}`
