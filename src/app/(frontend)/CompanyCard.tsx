import CompanyLogo from './CompanyLogo'
import Stars from './Stars'
import { countLabel, decimal, rating, type Company, type Seal } from './data'

export function SealMark({seal}:{seal:Seal}) {
  const granted = seal === 'Selo concedido'
  if (granted) return <p className="inline-flex items-center gap-3 justify-self-start rounded-2xl border border-[var(--rose)] bg-[var(--surface)] py-1 pl-1 pr-4 text-[.85em] font-bold text-[var(--rose)]">
    <img src="/selo-good-to-work.png" alt="Selo Good to Work concedido" width={480} height={480} className="size-20 shrink-0 rounded-full"/>
    <span>Good to Work · concedido (exemplo)</span>
  </p>
  return <p className={`inline-flex items-center gap-2 justify-self-start rounded-lg border px-3 py-1 text-[.85em] font-bold ${seal==='Em avaliação'?'border-dashed border-[var(--line)]':'border-[var(--soft)] text-[var(--muted)]'}`}>
    <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round"><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/></svg>
    {seal==='Em avaliação'?'Good to Work · em avaliação':'Sem certificação'}
  </p>
}

export function Logotype({company}:{company:Company}) { return <CompanyLogo company={company}/> }

export default function CompanyCard({company,open}:{company:Company;open:(reviews?:boolean)=>void}) {
  const score = rating(company)
  return <article className="lift grid content-start gap-3 rounded-2xl border border-[var(--soft)] bg-[var(--surface)] p-6">
    <div className="flex items-center gap-4"><Logotype company={company}/><div><h3 className="text-[1.2em] font-bold leading-tight">{company.name}</h3><p className="text-[var(--muted)]">{company.sector}</p></div></div>
    <p className="flex flex-wrap items-center gap-x-2"><Stars score={score}/>{score!==null&&<strong>{decimal(score)}</strong>}<span className="text-[var(--muted)]">{score!==null&&<span className="sr-only">de 5. </span>}{countLabel(company.reviews.length)}</span></p>
    <ul aria-label="Características" className="flex flex-wrap gap-2 text-[.85em] font-bold">{[...new Set([company.city,company.model,`Porte ${company.size.toLowerCase()}`])].map(t=><li key={t} className="rounded-full bg-[var(--blue-soft)] px-3 py-1">{t}</li>)}</ul>
    <SealMark seal={company.seal}/>
    <div className="flex flex-wrap gap-2"><button className="min-h-11 rounded-full bg-[var(--accent)] px-5 font-bold text-[var(--on)]" aria-label={`Conhecer empresa ${company.name}`} onClick={()=>open()}>Conhecer empresa</button><button className="min-h-11 rounded-full border border-[var(--accent)] px-5 font-bold text-[var(--accent)]" aria-label={`Ver avaliações de ${company.name}`} onClick={()=>open(true)}>Ver avaliações</button></div>
  </article>
}
