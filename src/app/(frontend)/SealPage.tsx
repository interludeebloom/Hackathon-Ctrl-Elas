import { SealMark } from './CompanyCard'
const criteria = ['Acessibilidade física','Acessibilidade digital','Processo seletivo inclusivo','Políticas de inclusão','Adaptações razoáveis','Acolhimento profissional','Oportunidades de crescimento','Avaliações positivas e consistentes da comunidade']
const method = [
  ['Critérios mínimos','Cada critério precisa ser atendido. Uma nota alta, sozinha, não concede o selo.'],
  ['Evidências','A empresa apresenta documentos e demonstrações, considerados junto com as avaliações.'],
  ['Análise humana','Pessoas analisam o conjunto e registram o motivo da decisão.'],
  ['Contestação','Empresas e integrantes da comunidade podem pedir revisão de uma decisão.'],
  ['Prazo de validade','A proposta é de 12 meses. Depois disso, é preciso passar por nova análise.'],
]
const states = [['Selo concedido','Critérios atendidos e dentro da validade.'],['Em avaliação','Análise em andamento, sem decisão.'],['Sem certificação','Não há selo. Isso não significa avaliação negativa.']] as const

export default function SealPage() {
  return <div className="grid max-w-3xl gap-10">
    <p className="text-[1.15em]">O selo reconhece empresas que demonstram boas práticas de inclusão profissional de mulheres PcD. É uma iniciativa do Acessa Elas, não uma certificação externa ou oficial.</p>
    <p className="rounded-xl bg-[var(--rose-soft)] p-4 font-bold">Proposta de metodologia em um protótipo. Nenhuma empresa foi certificada de verdade.</p>
    <section aria-labelledby="criterios" className="grid gap-3"><h2 id="criterios" className="text-[1.4em] font-bold">Critérios sugeridos</h2><ul className="grid list-disc gap-1 pl-5 sm:grid-cols-2 sm:gap-x-10">{criteria.map(x=><li key={x}>{x}</li>)}</ul></section>
    <section aria-labelledby="metodo" className="grid gap-3"><h2 id="metodo" className="text-[1.4em] font-bold">Como a decisão é tomada</h2><ol className="divide-y divide-[var(--soft)] border-y border-[var(--soft)]">{method.map(([n,t],i)=><li key={n} className="py-4"><h3 className="font-bold">{i+1}. {n}</h3><p>{t}</p></li>)}</ol></section>
    <section aria-labelledby="estados" className="grid gap-4"><h2 id="estados" className="text-[1.4em] font-bold">Três estados</h2>{states.map(([s,t])=><div key={s} className="grid gap-1"><h3 className="sr-only">{s}</h3><SealMark seal={s}/><p>{t}</p></div>)}</section>
  </div>
}
