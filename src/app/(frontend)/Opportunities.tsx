import { useState } from 'react'
import { SealMark } from './CompanyCard'
import { companies } from './data'
import type { Job, Profile } from './people'
import { box, button, field, heading, primary, textButton } from './ui'

const norm = (t:string) => t.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase()
const terms = (t:string) => t.split(',').map(x=>x.trim()).filter(x=>x.length>2)

// Regras simples e transparentes. Só somam motivos: nenhuma informação exclui uma candidata ou uma vaga.
export function reasons(j:Job, p:Profile) {
  const text = norm(`${j.title} ${j.requirements} ${j.work} ${j.area}`)
  const list:string[] = []
  const skills = terms(p.skills).filter(s=>text.includes(norm(s)))
  if (skills.length) list.push(`Habilidades em comum: ${skills.join(', ')}.`)
  if (norm(j.area)===norm(p.area)) list.push(`É da sua área profissional (${j.area}).`)
  if (norm(p.experience).includes(norm(j.area))) list.push('Sua experiência cita essa área.')
  if (norm(p.education).includes(norm(j.area))) list.push('Sua formação se relaciona com a área.')
  if (terms(p.interests).some(s=>text.includes(norm(s)))) list.push('Combina com seus interesses.')
  if (j.mode===p.mode) list.push(`Modalidade preferida: ${j.mode}.`)
  if (j.mode!=='Remoto'&&p.city&&norm(j.location).includes(norm(p.city.split('·')[0].trim()))) list.push('Fica na sua cidade.')
  if (p.useNeeds) { const found = terms(p.needs).filter(n=>norm(j.access).includes(norm(n))); if (found.length) list.push(`Recursos que você autorizou considerar: ${found.join(', ')}.`) }
  return list
}

export function JobCard({job:j,open,apply}:{job:Job;open:()=>void;apply:()=>void}) {
  const seal = companies.find(c=>c.name===j.company)?.seal
  return <article className={`lift ${box} grid content-start gap-3`}>
    <div><h3 className="text-[1.2em] font-bold">{j.title}</h3><p className="text-[var(--muted)]">{j.company}</p></div>
    {seal==='Selo concedido'&&<SealMark seal={seal}/>}
    <dl className="grid gap-1">{[['Área',j.area],['Modalidade',j.mode],['Localização',j.location],['Faixa salarial',j.salary||'Não informada'],['Requisitos',j.requirements],['Acessibilidade',j.access],['Publicada em',j.date]].map(([k,v])=><div key={k}><dt className="inline font-bold">{k}: </dt><dd className="inline">{v}</dd></div>)}</dl>
    <div className="flex flex-wrap gap-2"><button className={button} aria-label={`Ver oportunidade ${j.title}`} onClick={open}>Ver oportunidade</button><button className={primary} aria-label={`Candidatar-se a ${j.title}`} onClick={apply}>Candidatar-se</button></div>
  </article>
}

export default function Opportunities({active,jobs,profile,open,apply,editProfile,publish}:{active:boolean;jobs:Job[];profile:Profile;open:(j:Job)=>void;apply:(j:Job)=>void;editProfile:()=>void;publish:()=>void}) {
  const [query,setQuery] = useState('')
  const [mode,setMode] = useState('')
  const [area,setArea] = useState('')
  const shown = jobs.filter(j=>norm(`${j.title} ${j.company} ${j.requirements} ${j.access} ${j.location}`).includes(norm(query.trim()))&&(!mode||j.mode===mode)&&(!area||j.area===area))
  const recommended = jobs.map(j=>({job:j,why:reasons(j,profile)})).filter(r=>r.why.length).sort((a,b)=>b.why.length-a.why.length).slice(0,3)
  return <div hidden={!active}><div className="grid gap-10">
    <section aria-labelledby="recomendadas" className="grid gap-4">
      <h2 id="recomendadas" className={heading}>Recomendadas para você</h2>
      <p>Com base no perfil de {profile.name}. <button className={textButton} onClick={editProfile}>Ajustar preferências</button></p>
      {recommended.length?<div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{recommended.map(({job,why})=><div key={`${job.company}${job.title}`} className="grid content-start gap-2"><JobCard job={job} open={()=>open(job)} apply={()=>apply(job)}/><details><summary className="min-h-11 cursor-pointer py-2 font-bold">Por que esta vaga?</summary><ul className="list-disc pl-5">{why.map(w=><li key={w}>{w}</li>)}</ul></details></div>)}</div>:<p className={box}>Complete seu perfil para receber recomendações. Todas as vagas continuam disponíveis abaixo.</p>}
    </section>
    <section aria-labelledby="todas" className="grid gap-4">
      <h2 id="todas" className={heading}>Todas as oportunidades</h2>
      <div className="grid gap-3 sm:grid-cols-3"><label className="grid gap-1 font-bold">Buscar<input type="search" className={field} value={query} onChange={e=>setQuery(e.target.value)}/></label><label className="grid gap-1 font-bold">Modalidade<select className={field} value={mode} onChange={e=>setMode(e.target.value)}><option value="">Todas</option><option>Presencial</option><option>Híbrido</option><option>Remoto</option></select></label><label className="grid gap-1 font-bold">Área<select className={field} value={area} onChange={e=>setArea(e.target.value)}><option value="">Todas</option>{[...new Set(jobs.map(j=>j.area))].map(a=><option key={a}>{a}</option>)}</select></label></div>
      <p role="status">{shown.length} {shown.length===1?'oportunidade':'oportunidades'} (dados de demonstração).</p>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{shown.map((j,i)=><JobCard key={`${j.company}${j.title}${i}`} job={j} open={()=>open(j)} apply={()=>apply(j)}/>)}</div>
      <div className="flex flex-wrap gap-2"><button className={button} onClick={()=>{setQuery('');setMode('');setArea('')}}>Limpar filtros</button><button className={button} onClick={publish}>Publicar uma vaga</button></div>
    </section>
    <section aria-labelledby="ia" className="grid max-w-3xl gap-3 rounded-2xl bg-[var(--blue-soft)] p-6">
      <h2 id="ia" className={heading}>Como funcionam as recomendações?</h2>
      <p>Utilizamos inteligência artificial para ajudar você a encontrar oportunidades relacionadas ao seu perfil. As recomendações consideram suas habilidades, experiências e preferências. Informações de acessibilidade só poderão ser utilizadas com sua autorização. Você pode alterar suas escolhas a qualquer momento.</p>
      <p>A inteligência artificial auxilia na descoberta, mas não decide contratações nem quem merece uma oportunidade. Sua deficiência nunca é usada para excluir você, e as recomendações funcionam sem essa informação.</p>
      <p className="font-bold">Nesta prévia, a IA ainda não está integrada: as sugestões usam regras simples, mostradas em “Por que esta vaga?”.</p>
    </section>
  </div></div>
}
