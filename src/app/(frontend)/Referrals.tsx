import { useState } from 'react'
import { companies } from './data'
import { mentors, type Job, type Profile } from './people'
import { box, button, field, heading, personalData, primary, share } from './ui'

const actions = ['Indicar uma mulher','Recomendar uma empresa','Compartilhar uma oportunidade','Escrever uma recomendação','Compartilhar um perfil']

export default function Referrals({jobs,profile}:{jobs:Job[];profile:Profile}) {
  const [action,setAction] = useState(actions[0])
  const [subject,setSubject] = useState('')
  const [text,setText] = useState('')
  const [message,setMessage] = useState('')
  const [done,setDone] = useState<string[]>([])
  const people = [...new Set(mentors.map(m=>m.name))]
  const options = action==='Recomendar uma empresa'?companies.map(c=>c.name):action==='Compartilhar uma oportunidade'?jobs.map(j=>`${j.title} · ${j.company}`):action==='Compartilhar um perfil'?[profile.showName?profile.name:'Meu perfil',...people]:people
  const sharing = action.startsWith('Compartilhar')
  return <div className="grid max-w-3xl gap-5">
    <p>Colaborar abre portas. Indique somente quem autorizou. Pessoas desta prévia são fictícias e nada é enviado.</p>
    <div className="flex flex-wrap gap-2">{actions.map(a=><button key={a} className={`${button} ${a===action?'!bg-[var(--rose-soft)] underline underline-offset-4':''}`} aria-pressed={a===action} onClick={()=>{setAction(a);setSubject('');setText('');setMessage('')}}>{a}</button>)}</div>
    <form className={`${box} grid gap-4`} onSubmit={async e=>{e.preventDefault();const found=personalData(text);if(found){setMessage(`O texto parece conter ${found}. Apague antes de continuar.`);return}const line=`${action}: ${subject}${text.trim()?` — ${text.trim()}`:''}`;if(sharing)setMessage(await share(`Acessa Elas · ${line}`));else{setDone([...done,line]);setMessage('Registrado nesta sessão (simulação).');setText('')}}}>
      <h2 className={heading}>{action}</h2>
      <label className="grid gap-1 font-bold">Quem ou o quê?<select required className={field} value={subject} onChange={e=>setSubject(e.target.value)}><option value="">Escolha</option>{options.map(o=><option key={o}>{o}</option>)}</select></label>
      <label className="grid gap-1 font-bold">{sharing?'Mensagem (opcional)':'Escreva sua recomendação'}<textarea required={!sharing} rows={3} maxLength={500} className={field} value={text} onChange={e=>setText(e.target.value)}/></label>
      <button className={`${primary} justify-self-start`}>{sharing?'Copiar para compartilhar':'Registrar'}</button>
      <p role="status" className="font-bold empty:hidden">{message}</p>
    </form>
    {done.length>0&&<section aria-labelledby="feitas" className="grid gap-2"><h2 id="feitas" className={heading}>Suas indicações nesta sessão</h2><ul className="list-disc pl-5">{done.map((d,i)=><li key={i}>{d}</li>)}</ul></section>}
  </div>
}
