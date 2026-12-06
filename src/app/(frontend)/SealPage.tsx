import { SealMark } from './CompanyCard'
const criteria = ['Acessibilidade física','Acessibilidade digital','Processo seletivo inclusivo','Políticas de inclusão','Adaptações razoáveis','Acolhimento','Crescimento na carreira','Boas avaliações da comunidade']
const method = [
  ['Todos os critérios','Uma nota alta, sozinha, não concede o selo.'],
  ['Provas e análise','A empresa envia evidências e pessoas analisam, registrando o motivo.'],
  ['Pode contestar','Empresas e comunidade podem pedir revisão.'],
  ['Vale 12 meses','Depois, é preciso uma nova análise.'],
]
const states = [['Selo concedido','Critérios atendidos e dentro da validade.'],['Em avaliação','Análise em andamento.'],['Sem certificação','Sem selo. Não significa avaliação negativa.']] as const

export default function SealPage() {
  return <div className="grid max-w-3xl gap-6">
    <div className="flex flex-wrap items-center gap-4"><img src="/selo-good-to-work.png" alt="Selo Good to Work" width={480} height={480} className="size-24 shrink-0 rounded-full"/><p className="min-w-0 flex-1 text-[1.1em]">O selo reconhece empresas com boas práticas de inclusão de mulheres PcD. É uma iniciativa do Acessa Elas, não uma certificação oficial.</p></div>
    <p className="rounded-xl bg-[var(--rose-soft)] p-3 font-bold">Proposta em protótipo: nenhuma empresa foi certificada de verdade.</p>
    <section aria-labelledby="criterios" className="grid gap-2"><h2 id="criterios" className="text-[1.25em] font-bold">O que avaliamos</h2><ul className="flex flex-wrap gap-2">{criteria.map(x=><li key={x} className="rounded-full bg-[var(--blue-soft)] px-3 py-1 text-[.95em] font-bold">{x}</li>)}</ul></section>
    <section aria-labelledby="metodo" className="grid gap-2"><h2 id="metodo" className="text-[1.25em] font-bold">Como decidimos</h2><ol className="grid gap-3 sm:grid-cols-2">{method.map(([n,t],i)=><li key={n} className="grid grid-cols-[auto_1fr] items-start gap-3"><span aria-hidden="true" className="grid size-8 place-items-center rounded-full bg-[var(--rose)] font-bold text-[var(--on)]">{i+1}</span><p><strong>{n}.</strong> {t}</p></li>)}</ol></section>
    <section aria-labelledby="estados" className="grid gap-2"><h2 id="estados" className="text-[1.25em] font-bold">Três estados</h2><ul className="grid gap-2">{states.map(([s,t])=><li key={s} className="flex flex-wrap items-center gap-x-3 gap-y-1"><h3 className="sr-only">{s}</h3><SealMark seal={s}/><span>{t}</span></li>)}</ul></section>
  </div>
}
