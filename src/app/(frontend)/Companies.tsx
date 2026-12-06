import { useState } from 'react'
import CompanyCard from './CompanyCard'
import { companies } from './data'

const input = 'min-h-11 w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-2 font-normal'
const unique = (list:string[]) => [...new Set(list)].sort((a,b)=>a.localeCompare(b,'pt-BR'))
const selects = [
  ['sector','Área de atuação',unique(companies.map(c=>c.sector))],
  ['city','Localização',unique(companies.map(c=>c.city))],
  ['size','Porte da empresa',['Pequena','Média','Grande']],
  ['model','Modelo de trabalho',['Presencial','Híbrido','Remoto']],
  ['feature','Acessibilidade',unique(companies.flatMap(c=>c.features))],
] as const
const empty = { name:'', sector:'', city:'', size:'', model:'', feature:'', seal:false, reviewed:false }

export default function Companies({active,open,seal}:{active:boolean;open:(name:string,reviews?:boolean)=>void;seal:()=>void}) {
  const [f,setF] = useState(empty)
  const [openFilters,setOpenFilters] = useState(false)
  const norm = (t:string) => t.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase()
  const shown = companies.filter(c=>norm(c.name).includes(norm(f.name.trim()))
    &&(!f.sector||c.sector===f.sector)&&(!f.city||c.city===f.city)&&(!f.size||c.size===f.size)&&(!f.model||c.model===f.model)
    &&(!f.feature||c.features.includes(f.feature))&&(!f.seal||c.seal==='Selo concedido')&&(!f.reviewed||c.reviews.length>0))
  const chips = ([...selects.map(([key,label])=>[key,f[key]?`${label}: ${f[key]}`:''] as const),['seal',f.seal?'Com selo Good to Work':''],['reviewed',f.reviewed?'Avaliadas pela comunidade':'']] as const).filter(([,l])=>l)
  const total = chips.length
  return <div hidden={!active}><div className="grid gap-6">
    <p className="text-[1.15em]">Descubra como as empresas acolhem, incluem e valorizam mulheres com deficiência.</p>
    <p className="rounded-xl bg-[var(--rose-soft)] p-3 text-[.95em] font-bold">Demonstração: empresas, notas, avaliações e selos são fictícios.</p>
    <search className="grid gap-3">
      <div className="flex flex-wrap items-end gap-3">
        <label className="grid min-w-0 flex-1 gap-1 font-bold sm:min-w-64">Pesquise pelo nome de uma empresa.<input type="search" className={input} value={f.name} onChange={e=>setF({...f,name:e.target.value})}/></label>
        <button type="button" aria-expanded={openFilters} aria-controls="filtros-empresas" onClick={()=>setOpenFilters(!openFilters)} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 font-bold">
          <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 6h16M7 12h10M10 18h4"/></svg>Filtros{total>0&&<span className="grid size-6 place-items-center rounded-full bg-[var(--accent)] text-[.8em] text-[var(--on)]"><span className="sr-only">ativos: </span>{total}</span>}
          <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform ${openFilters?'rotate-180':''}`}><path d="m6 9 6 6 6-6"/></svg>
        </button>
      </div>
      {chips.length>0&&<ul aria-label="Filtros escolhidos" className="flex flex-wrap gap-2">{chips.map(([key,label])=><li key={key}><button type="button" onClick={()=>setF({...f,[key]:typeof f[key]==='boolean'?false:''})} aria-label={`Remover filtro ${label}`} className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-[var(--rose-soft)] px-3 text-[.9em] font-bold text-[var(--rose)]">{label}<span aria-hidden="true">×</span></button></li>)}</ul>}
      {openFilters&&<div id="filtros-empresas" data-enter className="rounded-2xl border border-[var(--soft)] bg-[var(--surface)] p-4"><div className="grid gap-4">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{selects.map(([key,label,options])=><label key={key} className="grid gap-1 text-[.95em] font-bold">{label}<select className={input} value={f[key]} onChange={e=>setF({...f,[key]:e.target.value})}><option value="">Todos</option>{options.map(o=><option key={o}>{o}</option>)}</select></label>)}</div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
          {([['seal','Com selo Good to Work'],['reviewed','Avaliadas pela comunidade']] as const).map(([key,label])=><label key={key} className="flex min-h-11 cursor-pointer items-center gap-2"><input type="checkbox" className="size-5 accent-[var(--rose)]" checked={f[key]} onChange={e=>setF({...f,[key]:e.target.checked})}/>{label}</label>)}
          <button type="button" className="min-h-11 font-bold text-[var(--accent)] underline underline-offset-4" onClick={()=>setF(empty)}>Limpar filtros</button>
          <button type="button" className="min-h-11 font-bold text-[var(--accent)] underline underline-offset-4" onClick={seal}>Entenda o selo Good to Work</button>
        </div>
        <button type="button" className="min-h-11 justify-self-start rounded-full bg-[var(--accent)] px-6 font-bold text-[var(--on)]" onClick={()=>setOpenFilters(false)}>Ver {shown.length} {shown.length===1?'empresa':'empresas'}</button>
      </div></div>}
    </search>
    <p role="status">{shown.length} {shown.length===1?'empresa encontrada':'empresas encontradas'}.</p>
    {shown.length?<div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{shown.map(c=><CompanyCard key={c.name} company={c} open={r=>open(c.name,r)}/>)}</div>:<p>Nenhuma empresa corresponde a esses filtros. Tente remover algum deles.</p>}
  </div></div>
}
