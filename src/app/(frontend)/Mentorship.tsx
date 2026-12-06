import { useState } from 'react'
import { mentors, type Mentor } from './people'
import { box, button, field, heading, initials, primary, textButton } from './ui'

export type Message = { mine:boolean; text:string; file?:{name:string;url:string} }
const Avatar = ({name,blue}:{name:string;blue?:boolean}) => <span aria-hidden="true" className={`grid size-16 shrink-0 place-items-center rounded-full text-[1.2em] font-bold ${blue?'bg-[var(--blue-soft)] text-[var(--blue)]':'bg-[var(--rose-soft)] text-[var(--rose)]'}`}>{initials(name)}</span>
const disclaimer = 'A madrinha oferece orientação, troca de experiências e incentivo profissional. Ela não substitui profissionais de saúde, assistência jurídica ou outros serviços especializados.'

export function Chat({mentor,messages,send,find,leave,fixed}:{mentor?:Mentor;messages:Message[];send:(m:Message)=>void;find:()=>void;leave:()=>void;fixed?:boolean}) {
  const [text,setText] = useState('')
  const [file,setFile] = useState<Message['file']>()
  const [reset,setReset] = useState(0)
  if (!mentor&&fixed) return <div className={`${box} grid max-w-2xl justify-items-start gap-3`}><h2 className={heading}>Sua empresa ainda não indicou uma madrinha.</h2><p>A madrinha da empresa é indicada por ela e apresenta a equipe, o ambiente e os combinados de adaptação.</p></div>
  if (!mentor) return <div className={`${box} grid max-w-2xl justify-items-start gap-3`}><h2 className={heading}>Você ainda não tem uma madrinha.</h2><p>{disclaimer}</p><button className={primary} onClick={find}>Encontrar uma madrinha</button></div>
  return <div className="grid max-w-3xl gap-4">
    <div className={`${box} flex flex-wrap items-center gap-4`}><Avatar name={mentor.name} blue={fixed}/><div className="flex-1"><h2 className={heading}>{mentor.name}</h2><p>{mentor.bio}</p></div></div>
    <p>Conversa privada de demonstração. Nada é enviado e as respostas são exemplos. {disclaimer}</p>
    <ol aria-label="Histórico de mensagens" aria-live="polite" className="grid gap-3">{messages.map((m,i)=><li key={i} className={`max-w-[85%] rounded-2xl p-4 ${m.mine?'justify-self-end bg-[var(--blue-soft)]':'justify-self-start bg-[var(--rose-soft)]'}`}><p className="font-bold">{m.mine?'Você':mentor.name}</p>{m.text&&<p className="whitespace-pre-wrap break-words">{m.text}</p>}{m.file&&<a className="underline" href={m.file.url} download={m.file.name}>Anexo: {m.file.name}</a>}</li>)}</ol>
    <form className={`${box} grid gap-3`} onSubmit={e=>{e.preventDefault();if(!text.trim()&&!file)return;send({mine:true,text:text.trim(),file});setText('');setFile(undefined);setReset(reset+1)}}>
      <label className="grid gap-1 font-bold">Escreva sua mensagem<textarea rows={3} className={field} value={text} onChange={e=>setText(e.target.value)}/></label>
      <label className="grid gap-1 font-bold">Anexar arquivo (opcional)<input key={reset} type="file" className={field} onChange={e=>{const f=e.target.files?.[0];setFile(f?{name:f.name,url:URL.createObjectURL(f)}:undefined)}}/></label>
      <button className={`${primary} justify-self-start`} disabled={!text.trim()&&!file}>Enviar</button>
    </form>
    {!fixed&&<div className="flex flex-wrap gap-4"><button className={textButton} onClick={find}>Conhecer outras madrinhas</button><button className={textButton} onClick={leave}>Encerrar acompanhamento</button></div>}
  </div>
}

export function Mentors({current,choose,exclude}:{current?:string;choose:(name:string)=>void;exclude?:string}) {
  return <div className="grid gap-5"><p className="max-w-2xl">{disclaimer}</p><p className="font-bold">Madrinhas fictícias, para demonstração.</p><div className="grid gap-5 md:grid-cols-3">{mentors.filter(m=>m.name!==exclude).map(m=><article key={m.name} className={`lift ${box} grid content-start justify-items-start gap-3`}><Avatar name={m.name}/><h2 className="text-[1.2em] font-bold">{m.name}</h2><p className="font-bold">{m.area}</p><p>{m.bio}</p><button className={current===m.name?button:primary} aria-label={`${current===m.name?'Conversar com':'Escolher'} ${m.name}`} onClick={()=>choose(m.name)}>{current===m.name?'Conversar':'Escolher madrinha'}</button></article>)}</div></div>
}
