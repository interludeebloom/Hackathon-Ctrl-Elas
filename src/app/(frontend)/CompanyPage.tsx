import { useState } from 'react'
import { Logotype, SealMark } from './CompanyCard'
import { personalData } from './ui'
import { MIN_REVIEWS, countLabel, decimal, indicatorScore, indicators, questions, rating, type Company, type Review } from './data'

const input = 'min-h-11 w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-2 font-normal'
const solid = 'min-h-11 rounded-full bg-[var(--accent)] px-6 font-bold text-[var(--on)]'
const outline = 'min-h-11 rounded-full border border-[var(--accent)] px-5 font-bold text-[var(--accent)]'
const box = 'rounded-2xl border border-[var(--soft)] bg-[var(--surface)] p-5 sm:p-6'
const heading = 'text-[1.4em] font-bold'
const kinds = {
  official:['Informação oficial da empresa','Declarada pela própria empresa.'],
  verified:['Verificada pela plataforma','Conferida pela equipe (simulação nesta prévia).'],
  personal:['Experiência pessoal','Relato de uma pessoa. Não representa todas as vivências.'],
  community:['Avaliações da comunidade','Média calculada a partir de várias experiências.'],
}
function Tag({kind}:{kind:keyof typeof kinds}) { return <span className={`inline-block justify-self-start rounded-md px-2 py-1 text-[.8em] font-bold ${kind==='personal'||kind==='community'?'bg-[var(--rose-soft)] text-[var(--rose)]':'bg-[var(--blue-soft)] text-[var(--blue)]'}`}>{kinds[kind][0]}</span> }

export type Job = { title:string; company:string; location:string; access:string }

export default function CompanyPage<J extends Job>({company:c,jobs,openJob,seal,pending,submit}:{company:Company;jobs:J[];openJob:(j:J)=>void;seal:()=>void;pending:Review[];submit:(r:Review)=>void}) {
  const score = rating(c)
  const recommends = c.reviews.filter(r=>r.recommends).length
  const [reported,setReported] = useState<number[]>([])
  const official: [string,string,string][] = [['sobre','Sobre a empresa',c.about],['cultura','Cultura organizacional',c.culture],['politicas','Políticas de diversidade e inclusão',c.policies],['fisica','Acessibilidade física',c.physical],['digital','Acessibilidade digital',c.digital]]
  const jump = (id:string) => { const el=document.getElementById(id); el?.scrollIntoView(); el?.focus({preventScroll:true}) }
  return <div className="grid gap-10">
    <p className="rounded-xl bg-[var(--rose-soft)] p-4 font-bold">Demonstração: esta empresa e todos os dados da página são fictícios.</p>
    <section aria-labelledby="gerais" className={`${box} grid gap-4`}>
      <div className="flex flex-wrap items-center gap-4"><Logotype company={c}/><div><h2 id="gerais" className={heading}>Informações gerais</h2><p className="text-[var(--muted)]">{c.sector} · {c.city}</p></div></div>
      <dl className="grid gap-3 sm:grid-cols-3">{[['Porte',c.size],['Modelo de trabalho',c.model],['Nota média',score===null?'Sem avaliações':`${decimal(score)} de 5 (${countLabel(c.reviews.length)})`]].map(([k,v])=><div key={k}><dt className="text-[var(--muted)]">{k}</dt><dd className="font-bold">{v}</dd></div>)}</dl>
      <SealMark seal={c.seal}/><p>{c.sealNote} <button className="min-h-11 font-bold text-[var(--accent)] underline underline-offset-4" onClick={seal}>Como o selo funciona</button></p>
      <div className="flex flex-wrap gap-2"><button className={outline} onClick={()=>jump('avaliacoes')}>Ver avaliações</button><button className={outline} onClick={()=>jump('avaliar')}>Avaliar esta empresa</button><button className={outline} onClick={()=>jump('vagas-abertas')}>Ver oportunidades</button></div>
    </section>

    <section aria-labelledby="indicadores" className="grid gap-4">
      <div className="grid gap-2"><h2 id="indicadores" className={heading}>Indicadores</h2><Tag kind="community"/><p className="text-[var(--muted)]">Um indicador só aparece com pelo menos {MIN_REVIEWS} avaliações. Ele resume percepções e não é um fato comprovado sobre a empresa.</p></div>
      <dl className="grid gap-x-10 gap-y-5 sm:grid-cols-2">{indicators.map(([key,label])=>{const {value,count}=indicatorScore(c,key);return <div key={key} className="grid gap-1"><dt className="font-bold">{label}</dt><dd className="grid gap-1">{value===null?<span className="text-[var(--muted)]">Dados insuficientes ({count} de {MIN_REVIEWS} avaliações)</span>:<><span>{decimal(value)} de 5 · baseado em {count} avaliações</span><span aria-hidden="true" className="h-2 overflow-hidden rounded-full bg-[var(--soft)]"><span className="block h-full bg-[var(--accent)]" style={{width:`${value*20}%`}}/></span></>}</dd></div>})}</dl>
    </section>

    <div className={`${box} grid divide-y divide-[var(--soft)]`}>
      {official.map(([id,name,text])=><section key={id} aria-labelledby={id} className="grid gap-2 py-5 first:pt-0 last:pb-0"><h2 id={id} className="text-[1.2em] font-bold">{name}</h2><Tag kind="official"/><p>{text}</p></section>)}
    </div>
    <div className={`${box} grid divide-y divide-[var(--soft)]`}>
      <section aria-labelledby="recursos" className="grid gap-2 pb-5"><h2 id="recursos" className="text-[1.2em] font-bold">Recursos de acessibilidade disponíveis</h2><Tag kind="official"/>{c.features.length?<ul className="list-disc pl-5">{c.features.map(x=><li key={x}>{x}</li>)}</ul>:<p>Não informado.</p>}</section>
      <section aria-labelledby="adaptacoes" className="grid gap-2 py-5"><h2 id="adaptacoes" className="text-[1.2em] font-bold">Adaptações oferecidas</h2><Tag kind="official"/><p>{c.adaptations}</p></section>
      <section aria-labelledby="selecao" className="grid gap-2 py-5"><h2 id="selecao" className="text-[1.2em] font-bold">Processo seletivo inclusivo</h2><Tag kind="official"/><p>{c.selection}</p></section>
      <section aria-labelledby="conferido" className="grid gap-2 pt-5"><h2 id="conferido" className="text-[1.2em] font-bold">O que foi conferido</h2><Tag kind="verified"/>{c.verified.length?<ul className="list-disc pl-5">{c.verified.map(x=><li key={x}>{x} (exemplo)</li>)}</ul>:<p>Nada foi conferido até agora.</p>}</section>
    </div>

    <section aria-labelledby="experiencias" className="grid gap-3"><h2 id="experiencias" className={heading}>Experiências das funcionárias</h2><Tag kind="personal"/>{c.experiences.length?c.experiences.map(x=><blockquote key={x} className="border-l-4 border-[var(--rose)] pl-4">{x}</blockquote>):<p>Ainda não há relatos.</p>}</section>

    <section id="avaliacoes" tabIndex={-1} aria-labelledby="avaliacoes-titulo" className="grid scroll-mt-28 gap-4">
      <div className="grid gap-2"><p className="font-bold text-[var(--rose)]">Avaliações da comunidade</p><h2 id="avaliacoes-titulo" className={heading}>Experiências reais de quem conhece o ambiente.</h2><p className="text-[var(--muted)]">Nesta prévia, os relatos abaixo são exemplos fictícios.</p>{c.reviews.length>0&&<p><strong>{recommends} de {c.reviews.length}</strong> recomendariam a empresa.</p>}</div>
      {!c.reviews.length&&<p className={box}>Esta empresa ainda não tem avaliações.</p>}
      {c.reviews.map((r,i)=><article key={i} className={`${box} grid gap-2`}><Tag kind="personal"/><h3 className="font-bold">{r.author} · {r.period}</h3><p>{r.comment}</p><p>{r.recommends?'Recomenda a empresa.':'Não recomenda a empresa.'}</p><details><summary className="min-h-11 cursor-pointer py-2 font-bold">Ver respostas</summary><dl className="grid gap-1">{questions.map(([key,q])=><div key={key} className="flex flex-wrap justify-between gap-2"><dt>{q}</dt><dd className="font-bold">{r.scores[key]?`${r.scores[key]} de 5`:'Não se aplica'}</dd></div>)}</dl></details>{reported.includes(i)?<p role="status">Denúncia simulada. Nada foi enviado.</p>:<button className="min-h-11 justify-self-start underline underline-offset-4" onClick={()=>setReported([...reported,i])}>Denunciar relato</button>}</article>)}
      {pending.map((r,i)=><article key={`p${i}`} className="grid gap-2 rounded-2xl border-2 border-dashed border-[var(--line)] p-5"><p className="font-bold">Sua avaliação · aguardando moderação (simulação)</p><p>{r.author}: {r.comment||'Sem comentário escrito.'}</p><p className="text-[var(--muted)]">Ela não entra nas notas nem nos indicadores antes da análise.</p></article>)}
    </section>

    <ReviewForm submit={submit}/>

    <section id="vagas-abertas" tabIndex={-1} aria-labelledby="abertas" className="grid scroll-mt-28 gap-4"><h2 id="abertas" className={heading}>Oportunidades abertas</h2>{jobs.length?jobs.map((j,i)=><article key={i} className={`${box} grid gap-2`}><h3 className="font-bold">{j.title}</h3><p>{j.location} · {j.access}</p><SealMark seal={c.seal}/><button className={`${solid} justify-self-start`} onClick={()=>openJob(j)}>Ver oportunidade</button></article>):<p>Nenhuma oportunidade aberta no momento.</p>}</section>
  </div>
}

function ReviewForm({submit}:{submit:(r:Review)=>void}) {
  const [answers,setAnswers] = useState<Record<string,string>>({})
  const [comment,setComment] = useState('')
  const [anonymous,setAnonymous] = useState(true)
  const [name,setName] = useState('')
  const [error,setError] = useState('')
  const [sent,setSent] = useState(false)
  return <section id="avaliar" tabIndex={-1} aria-labelledby="avaliar-titulo" className={`${box} grid scroll-mt-28 gap-4`}>
    <div className="grid gap-2"><h2 id="avaliar-titulo" className={heading}>Avaliar esta empresa</h2><p>Para mulheres PcD que tiveram uma experiência profissional aqui. Não pedimos diagnóstico. Nesta prévia nada é enviado, então não escreva dados reais.</p></div>
    <details><summary className="min-h-11 cursor-pointer py-2 font-bold">Regras de moderação</summary><p>Não publicamos dados pessoais, nomes de colegas, assédio, ameaças ou discriminação. Evite detalhes que permitam identificar você ou outra pessoa. A análise humana é uma etapa prevista.</p></details>
    {sent?<><p role="status" className="font-bold">Avaliação registrada nesta sessão e aguardando moderação (simulação).</p><button className={`${outline} justify-self-start`} onClick={()=>setSent(false)}>Escrever outra</button></>:
    <form className="grid gap-4" onSubmit={e=>{
      e.preventDefault()
      const found = personalData(comment)
      if (found) { setError(`O comentário parece conter ${found}. Apague essa informação para proteger a privacidade e envie novamente.`); return }
      if (questions.every(([k])=>answers[k]==='0')) { setError('Responda com uma nota pelo menos uma das perguntas.'); return }
      submit({ author: anonymous?'Avaliação anônima':name.trim(), period:'Enviada agora', recommends:answers.recommend==='Sim', comment:comment.trim(), scores:Object.fromEntries(questions.map(([k])=>[k,Number(answers[k])]).filter(([,v])=>v)) })
      setAnswers({}); setComment(''); setName(''); setAnonymous(true); setError(''); setSent(true)
    }}>
      <p>Notas: 1 significa muito ruim ou nada; 5 significa muito bom ou totalmente.</p>
      {questions.map(([key,q])=><label key={key} className="grid gap-1 font-bold">{q}<select required className={input} value={answers[key]??''} onChange={e=>setAnswers({...answers,[key]:e.target.value})}><option value="">Escolha uma resposta</option>{[1,2,3,4,5].map(n=><option key={n} value={n}>{n}</option>)}<option value="0">Não se aplica</option></select></label>)}
      <label className="grid gap-1 font-bold">Você recomendaria essa empresa?<select required className={input} value={answers.recommend??''} onChange={e=>setAnswers({...answers,recommend:e.target.value})}><option value="">Escolha uma resposta</option><option>Sim</option><option>Não</option></select></label>
      <label className="grid gap-1 font-bold">Comentário (opcional)<textarea rows={4} maxLength={1000} className={input} value={comment} aria-invalid={!!error} aria-describedby={error?'erro-avaliacao':undefined} onChange={e=>{setComment(e.target.value);setError('')}}/></label>
      <label className="flex min-h-11 cursor-pointer items-center gap-2"><input type="checkbox" className="size-5" checked={anonymous} onChange={e=>setAnonymous(e.target.checked)}/>Publicar sem minha identificação (anônima)</label>
      {!anonymous&&<label className="grid gap-1 font-bold">Nome que aparecerá publicamente<input required pattern=".*\S.*" maxLength={60} className={input} value={name} onChange={e=>setName(e.target.value)}/></label>}
      <label className="flex min-h-11 cursor-pointer items-center gap-2"><input type="checkbox" required className="size-5"/>Este relato é da minha própria experiência</label>
      {error&&<p id="erro-avaliacao" role="alert" className="font-bold text-[var(--rose)]">{error}</p>}
      <button className={`${solid} justify-self-start`}>Enviar para moderação</button>
    </form>}
  </section>
}
