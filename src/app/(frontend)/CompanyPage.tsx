import { useState } from 'react'
import { Logotype, SealMark } from './CompanyCard'
import Stars from './Stars'
import { personalData, share } from './ui'
import { MIN_REVIEWS, countLabel, decimal, indicatorScore, indicators, questions, rating, type Company, type Review } from './data'

const input = 'min-h-11 w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-2 font-normal'
const solid = 'min-h-11 rounded-full bg-[var(--accent)] px-6 font-bold text-[var(--on)]'
const outline = 'min-h-11 rounded-full border border-[var(--accent)] px-5 font-bold text-[var(--accent)] transition-colors duration-300 hover:bg-[var(--blue-soft)]'
const box = 'rounded-2xl border border-[var(--soft)] bg-[var(--surface)] p-5 sm:p-6'
const heading = 'text-[1.4em] font-bold'
const hints:Record<string,string> = {
  environment:'O espaço e as ferramentas são fáceis de usar por pessoas com deficiência?',
  selection:'O processo seletivo foi claro, justo e acessível?',
  welcome:'A equipe recebeu bem e tratou com naturalidade?',
  growth:'Existe chance real de crescer na carreira?',
  adaptations:'Os ajustes de que a pessoa precisava foram atendidos?',
  respect:'Houve respeito e tratamento profissional?',
}
const verdict = (n:number) => n>=4.5?'Excelente':n>=4?'Muito bom':n>=3?'Bom':n>=2?'Regular':'Precisa melhorar'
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
  // Indicadores do melhor para o pior; os sem dados suficientes ficam por último.
  const ranked = indicators.map(([key,label])=>{const {value,count}=indicatorScore(c,key);return [key,label,hints[key]??'',value,count] as const}).sort((a,b)=>(b[3]??-1)-(a[3]??-1))
  const [reported,setReported] = useState<number[]>([])
  const [liked,setLiked] = useState<number[]>([])
  const [note,setNote] = useState('')
  const avg = (r:Review) => { const v = Object.values(r.scores) as number[]; return v.length ? v.reduce((a,b)=>a+b,0)/v.length : null }
  const official: [string,string,string][] = [['sobre','Sobre a empresa',c.about],['cultura','Cultura organizacional',c.culture],['politicas','Políticas de diversidade e inclusão',c.policies],['fisica','Acessibilidade física',c.physical],['digital','Acessibilidade digital',c.digital]]
  const jump = (id:string) => { const el=document.getElementById(id); el?.scrollIntoView(); el?.focus({preventScroll:true}) }
  return <div className="grid gap-10">
    <p className="rounded-xl bg-[var(--rose-soft)] p-4 font-bold">Demonstração: esta empresa e todos os dados da página são fictícios.</p>
    <section aria-labelledby="gerais" className={`${box} grid gap-4`}>
      <div className="flex flex-wrap items-center gap-4"><Logotype company={c}/><div><h2 id="gerais" className={heading}>Informações gerais</h2><p className="text-[var(--muted)]">{c.sector} · {c.city}</p></div></div>
      <dl className="grid gap-3 sm:grid-cols-3">{[['Porte',c.size],['Modelo de trabalho',c.model],['Nota média',score===null?'Sem avaliações':`${decimal(score)} de 5 (${countLabel(c.reviews.length)})`]].map(([k,v])=><div key={k}><dt className="text-[var(--muted)]">{k}</dt><dd className="font-bold">{k==='Nota média'&&<span className="mr-2 inline-block align-middle text-[1.2em]"><Stars score={score}/></span>}{v}</dd></div>)}</dl>
      <SealMark seal={c.seal}/><p>{c.sealNote} <button className="min-h-11 font-bold text-[var(--accent)] underline underline-offset-4" onClick={seal}>Como o selo funciona</button></p>
      <div className="flex flex-wrap gap-2"><button className={outline} onClick={()=>jump('avaliacoes')}>Ver avaliações</button><button className={outline} onClick={()=>jump('avaliar')}>Avaliar esta empresa</button><button className={outline} onClick={()=>jump('vagas-abertas')}>Ver oportunidades</button></div>
    </section>

    <section aria-labelledby="indicadores" className="grid gap-4">
      <div className="grid gap-2"><h2 id="indicadores" className={heading}>Indicadores</h2><Tag kind="community"/><p className="text-[var(--muted)]">Um indicador só aparece com pelo menos {MIN_REVIEWS} avaliações. Ele resume percepções e não é um fato comprovado sobre a empresa.</p></div>
      {score!==null&&<div className="grid items-center gap-4 rounded-2xl bg-[var(--blue-soft)] p-5 sm:grid-cols-[auto_1fr]">
        <p className="text-center"><span className="block text-[3em] font-bold leading-none text-[var(--blue)]">{decimal(score)}</span><span className="text-[.9em]">de 5</span></p>
        <div className="grid gap-1"><p className="text-[1.15em] font-bold">{verdict(score)} no geral</p><p className="text-[1.2em]"><Stars score={score}/></p><p className="text-[.95em]">Média das notas de {countLabel(c.reviews.length).replace(' de demonstração','')} de mulheres que conhecem a empresa.</p></div>
      </div>}
      <p className="text-[.95em]"><strong>Como ler:</strong> quanto mais cheia a barra, melhor a nota. A nota vai de 1 (precisa melhorar) a 5 (excelente).</p>
      <ul className="grid gap-4">{ranked.map(([key,label,hint,value,count],n)=><li key={key} className="grid gap-2 rounded-2xl border border-[var(--soft)] bg-[var(--surface)] p-4">
        <div className="flex flex-wrap items-start justify-between gap-2"><div className="grid gap-0.5"><p className="font-bold">{label}</p><p className="text-[.9em] text-[var(--muted)]">{hint}</p></div>
          {value!==null&&<span className="flex flex-wrap gap-2">{n===0&&ranked.filter(r=>r[3]!==null).length>1&&<span className="rounded-full bg-[var(--blue-soft)] px-3 py-1 text-[.8em] font-bold text-[var(--blue)]">Ponto forte</span>}{n===ranked.filter(r=>r[3]!==null).length-1&&n>0&&<span className="rounded-full bg-[var(--rose-soft)] px-3 py-1 text-[.8em] font-bold text-[var(--rose)]">Pode melhorar</span>}</span>}</div>
        {value===null?<p className="text-[var(--muted)]">Ainda sem dados suficientes: {count} de {MIN_REVIEWS} avaliações necessárias.</p>:<div className="grid grid-cols-[minmax(0,1fr)_9.5rem] items-center gap-3">
          <span aria-hidden="true" className="relative h-4 overflow-hidden rounded-full bg-[var(--soft)]"><span className="barra-indicador block h-full rounded-full bg-[var(--rose)]" style={{width:`${value*20}%`}}/>{[1,2,3,4].map(t=><span key={t} className="absolute inset-y-0 w-0.5 bg-[var(--surface)]" style={{left:`${t*20}%`}}/>)}</span>
          <p className="text-right"><strong className="text-[1.15em]">{decimal(value)}</strong><span className="text-[.9em]"> · {verdict(value)}</span><span className="sr-only"> de 5, com base em {count} avaliações</span></p>
        </div>}
      </li>)}</ul>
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
      <div className="grid gap-2"><p className="font-bold text-[var(--rose)]">Avaliações da comunidade</p><h2 id="avaliacoes-titulo" className={heading}>Experiências reais de quem conhece o ambiente.</h2><p className="text-[var(--muted)]">Nesta prévia, os relatos abaixo são exemplos fictícios. Todo post só aparece depois de conferido pelo Acessa Elas (simulado).</p>{c.reviews.length>0&&<p><strong>{recommends} de {c.reviews.length}</strong> recomendariam a empresa.</p>}</div>
      {!c.reviews.length&&<p className={box}>Esta empresa ainda não tem avaliações.</p>}
      {c.reviews.map((r,i)=>{const score=avg(r);const likes=3+i*2+(liked.includes(i)?1:0);return <article key={i} className={`${box} grid gap-3`}>
        <header className="flex items-start gap-3">
          <span aria-hidden="true" className={`grid size-12 shrink-0 place-items-center rounded-full ${i%2?'bg-[var(--blue-soft)] text-[var(--blue)]':'bg-[var(--rose-soft)] text-[var(--rose)]'}`}><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg></span>
          <div className="grid min-w-0 flex-1 gap-1"><h3 className="font-bold leading-tight">{r.author}</h3><p className="text-[.9em] text-[var(--muted)]">{r.period} · Experiência pessoal</p></div>
          {score!==null&&<p className="flex shrink-0 flex-col items-end text-[.9em]"><Stars score={score}/><strong>{decimal(score)} de 5</strong></p>}
        </header>
        <p className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--blue)] bg-[var(--blue-soft)] px-3 py-1 text-[.85em] font-bold text-[var(--blue)]"><svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/></svg>Post conferido pelo Acessa Elas</p>
        <p className="text-[1.05em] leading-relaxed">{r.comment}</p>
        <p className={`inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 text-[.9em] font-bold ${r.recommends?'bg-[var(--rose-soft)] text-[var(--rose)]':'bg-[var(--soft)]'}`}>{r.recommends?'Recomenda a empresa':'Não recomenda a empresa'}</p>
        {r.reply&&<div className="grid gap-1 rounded-xl border-l-4 border-[var(--blue)] bg-[var(--blue-soft)] p-3"><p className="text-[.85em] font-bold text-[var(--blue)]">Resposta de {c.name}</p><p>{r.reply}</p></div>}
        <details><summary className="min-h-11 cursor-pointer py-2 font-bold">Ver as respostas da avaliação</summary><dl className="grid gap-1">{questions.map(([key,q])=><div key={key} className="flex flex-wrap justify-between gap-2"><dt>{q}</dt><dd className="font-bold">{r.scores[key]?`${r.scores[key]} de 5`:'Não se aplica'}</dd></div>)}</dl></details>
        <footer className="flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-[var(--soft)] pt-2">
          <button type="button" aria-pressed={liked.includes(i)} onClick={()=>setLiked(liked.includes(i)?liked.filter(x=>x!==i):[...liked,i])} className={`inline-flex min-h-11 items-center gap-2 rounded-full px-4 font-bold ${liked.includes(i)?'bg-[var(--rose)] text-[var(--on)]':'text-[var(--rose)]'}`}><svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill={liked.includes(i)?'currentColor':'none'} stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round"><path d="M12 21s-7-4.4-9-9.2C1.6 8 4 5 7 5c2 0 3.4 1 5 3 1.6-2 3-3 5-3 3 0 5.4 3 4 6.8C19 16.6 12 21 12 21z"/></svg>Útil <span aria-label={`${likes} pessoas acharam útil`}>{likes}</span></button>
          <button type="button" className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 font-bold text-[var(--accent)]" onClick={async()=>setNote(await share(`Avaliação de ${c.name} no Acessa Elas: “${r.comment}”`))}>Compartilhar</button>
          {reported.includes(i)?<span role="status" className="px-3 text-[.9em]">Denúncia simulada. Nada foi enviado.</span>:<button type="button" className="ml-auto min-h-11 px-3 text-[.9em] text-[var(--muted)] underline underline-offset-4" onClick={()=>setReported([...reported,i])}>Denunciar relato</button>}
        </footer>
      </article>})}
      {note&&<p role="status" className="font-bold">{note}</p>}
      {pending.map((r,i)=><article key={`p${i}`} className="grid gap-2 rounded-2xl border-2 border-dashed border-[var(--line)] p-5"><p className="font-bold">Sua avaliação · em conferência pelo Acessa Elas (simulação)</p><p>{r.author}: {r.comment||'Sem comentário escrito.'}</p><p className="text-[var(--muted)]">Ela não entra nas notas nem nos indicadores antes da análise.</p></article>)}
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
