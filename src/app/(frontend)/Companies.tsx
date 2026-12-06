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
  const norm = (t:string) => t.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase()
  const shown = companies.filter(c=>norm(c.name).includes(norm(f.name.trim()))
    &&(!f.sector||c.sector===f.sector)&&(!f.city||c.city===f.city)&&(!f.size||c.size===f.size)&&(!f.model||c.model===f.model)
    &&(!f.feature||c.features.includes(f.feature))&&(!f.seal||c.seal==='Selo concedido')&&(!f.reviewed||c.reviews.length>0))
  return <div hidden={!active}><div className="grid gap-6">
    <p className="text-[1.15em]">Descubra como as empresas acolhem, incluem e valorizam mulheres com deficiência.</p>
    <p className="rounded-xl bg-[var(--rose-soft)] p-4 font-bold">Demonstração: empresas, notas, avaliações e selos são fictícios.</p>
    <search className="grid gap-4">
      <label className="grid gap-1 font-bold">Pesquise pelo nome de uma empresa.<input type="search" className={input} value={f.name} onChange={e=>setF({...f,name:e.target.value})}/></label>
      <fieldset className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5"><legend className="mb-2 font-bold">Filtros</legend>
        {selects.map(([key,label,options])=><label key={key} className="grid gap-1">{label}<select className={input} value={f[key]} onChange={e=>setF({...f,[key]:e.target.value})}><option value="">Todos</option>{options.map(o=><option key={o}>{o}</option>)}</select></label>)}
      </fieldset>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        {([['seal','Empresas com selo Good to Work'],['reviewed','Empresas avaliadas pela comunidade']] as const).map(([key,label])=><label key={key} className="flex min-h-11 cursor-pointer items-center gap-2"><input type="checkbox" className="size-5" checked={f[key]} onChange={e=>setF({...f,[key]:e.target.checked})}/>{label}</label>)}
        <button className="min-h-11 font-bold text-[var(--accent)] underline underline-offset-4" onClick={()=>setF(empty)}>Limpar filtros</button>
        <button className="min-h-11 font-bold text-[var(--accent)] underline underline-offset-4" onClick={seal}>Entenda o selo Good to Work</button>
      </div>
    </search>
    <p role="status">{shown.length} {shown.length===1?'empresa encontrada':'empresas encontradas'}.</p>
    {shown.length?<div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{shown.map(c=><CompanyCard key={c.name} company={c} open={r=>open(c.name,r)}/>)}</div>:<p>Nenhuma empresa corresponde a esses filtros. Tente remover algum deles.</p>}
  </div></div>
}
