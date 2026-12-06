import { useState } from 'react'
import type { Profile } from './people'
import { seed } from './Feed'
import { box, button, field, heading, initials, notice, primary, share } from './ui'

const editable = [['name','Nome'],['title','Título profissional'],['about','Sobre'],['company','Empresa ou atuação atual'],['city','Cidade e estado'],['area','Área profissional'],['experience','Experiências (uma por linha)'],['education','Formação (uma por linha)'],['skills','Habilidades (separe por vírgulas)'],['portfolio','Portfólio'],['achievements','Conquistas'],['interests','Interesses']] as const
const long = ['about','experience','education','portfolio','achievements']
const availability = ['Vagas de trabalho','Projetos freelance','Mentoria','Palestras']
const outline = 'min-h-11 rounded-full border-2 border-[var(--accent)] bg-[var(--surface)] px-5 font-bold text-[var(--accent)] hover:bg-[var(--tint)]'
const round = 'grid size-11 place-items-center rounded-full border border-[var(--soft)] bg-[var(--surface)] text-[var(--text)]'
const Pencil = () => <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><path d="m4 20 1-5L16 4l4 4L9 19zM14 6l4 4"/></svg>
const lines = (t:string) => t.split('\n').map(x=>x.trim()).filter(Boolean)

export default function ProfilePage({profile:p,save,unread,hasMentor,go}:{profile:Profile;save:(p:Profile)=>void;unread:number;hasMentor:boolean;go:(v:string)=>void}) {
  const [panel,setPanel] = useState('')
  const [draft,setDraft] = useState(p)
  const [section,setSection] = useState({title:'',text:''})
  const [message,setMessage] = useState('')
  function open(name:string) {
    setDraft(p); setMessage(''); setSection({title:'',text:''}); setPanel(panel===name?'':name)
    if (panel!==name) setTimeout(()=>{const el=document.getElementById('painel-perfil');el?.scrollIntoView({block:'start'});el?.focus({preventScroll:true})},50)
  }
  const image = (key:'photo'|'cover',label:string) => <label className="grid gap-1 font-bold">{label}<input type="file" accept="image/*" className={field} onChange={e=>{const f=e.target.files?.[0];if(f)setDraft({...draft,[key]:URL.createObjectURL(f)})}}/></label>
  const check = (checked:boolean,change:(v:boolean)=>void,label:string) => <label key={label} className="flex min-h-11 cursor-pointer items-center gap-2"><input type="checkbox" className="size-5 shrink-0" checked={checked} onChange={e=>change(e.target.checked)}/>{label}</label>
  const missing = ([['Foto de perfil',p.photo],['Sobre',p.about],['Experiências',p.experience],['Formação',p.education],['Habilidades',p.skills],['Portfólio',p.portfolio],['Conquistas',p.achievements]] as const).filter(([,v])=>!v).map(([k])=>k)
  const posts = seed.filter(x=>x.name===p.name)
  const card = (title:string,children:React.ReactNode) => <section key={title} className={`${box} grid gap-3`}><h2 className={heading}>{title}</h2>{children}</section>
  const list = (value:string) => lines(value).length ? <ul className="divide-y divide-[var(--soft)]">{lines(value).map(x=><li key={x} className="py-3 first:pt-0 last:pb-0">{x}</li>)}</ul> : <p className="text-[var(--muted)]">Ainda não preenchido.</p>

  return <div className="mx-auto grid w-full max-w-3xl grid-cols-[minmax(0,1fr)] gap-4">
    <p className={notice}>Perfil fictício de demonstração. As alterações somem ao recarregar. Não use dados reais.</p>
    <section aria-label="Identificação" className="overflow-hidden rounded-2xl border border-[var(--soft)] bg-[var(--surface)]">
      <div className="relative h-36 bg-[var(--blue-soft)] sm:h-48">
        {p.cover&&<img src={p.cover} alt="Capa do perfil" className="size-full object-cover"/>}
        <button className={`${round} absolute right-3 top-3`} aria-label="Editar capa e foto" onClick={()=>open('photos')}><Pencil/></button>
      </div>
      <div className="grid gap-3 px-5 pb-6 sm:px-7">
        <div className="flex items-start justify-between gap-3">
          {p.photo?<img src={p.photo} alt={`Foto de perfil de ${p.name}`} className="relative -mt-20 size-32 rounded-full border-4 border-[var(--surface)] bg-[var(--surface)] object-cover sm:size-40"/>:<span role="img" aria-label="Sem foto de perfil" className="relative -mt-20 grid size-32 place-items-center rounded-full border-4 border-[var(--surface)] bg-[var(--rose-soft)] text-[2em] font-bold text-[var(--rose)] sm:size-40">{initials(p.name)}</span>}
          <button className={`${round} mt-3`} aria-label="Editar perfil" onClick={()=>open('edit')}><Pencil/></button>
        </div>
        <h2 className="text-[1.8em] font-bold leading-tight">{p.name}</h2>
        <p className="text-[1.1em]">{p.title}</p>
        <p>{[p.company,lines(p.education)[0]].filter(Boolean).join(' · ')}</p>
        <p className="text-[var(--muted)]">{p.city}</p>
        {p.showDisability&&p.disability&&<p className="justify-self-start rounded-md bg-[var(--rose-soft)] px-3 py-1 font-bold text-[var(--rose)]">Mulher PcD · {p.disability}</p>}
        <p className="font-bold text-[var(--accent)]">{p.connections} conexões <span className="font-normal text-[var(--muted)]">(exemplo)</span></p>
        <div className="flex flex-wrap items-center gap-2">
          <button className={`${primary} flex-1`} aria-expanded={panel==='open'} onClick={()=>open('open')}>Disponível para</button>
          <button className={`${outline} flex-1`} aria-expanded={panel==='section'} onClick={()=>open('section')}>Adicionar seção</button>
          <button className={`${round} !border-2 !border-[var(--line)] font-bold`} aria-label="Mais opções" aria-expanded={panel==='more'} onClick={()=>open('more')}>•••</button>
          <button className={`${outline} w-full`} aria-expanded={panel==='improve'} onClick={()=>open('improve')}>Aprimorar perfil</button>
        </div>
        {p.openTo.length>0&&<div className="rounded-xl bg-[var(--blue-soft)] p-4"><p className="font-bold">Disponível para</p><p>{p.openTo.join(' · ')}</p></div>}
        <p role="status" className="font-bold empty:hidden">{message}</p>
      </div>
    </section>

    {panel&&<form id="painel-perfil" tabIndex={-1} className={`${box} grid scroll-mt-28 gap-4`} onSubmit={e=>{e.preventDefault()
      if(panel==='section'){ if(!section.title.trim()||!section.text.trim()) return; save({...p,extra:[...p.extra,{title:section.title.trim(),text:section.text.trim()}]}) } else save(draft)
      setPanel(''); setMessage('Perfil atualizado nesta sessão.')}}>
      {panel==='photos'&&<><h2 className={heading}>Capa e foto</h2>{image('cover','Capa')}{image('photo','Foto de perfil')}</>}
      {panel==='edit'&&<><h2 className={heading}>Editar perfil</h2>{editable.map(([k,label])=><label key={k} className="grid gap-1 font-bold">{label}{long.includes(k)?<textarea rows={3} className={field} value={draft[k]} onChange={e=>setDraft({...draft,[k]:e.target.value})}/>:<input required={k==='name'} className={field} value={draft[k]} onChange={e=>setDraft({...draft,[k]:e.target.value})}/>}</label>)}</>}
      {panel==='open'&&<><h2 className={heading}>Disponível para</h2>{availability.map(a=>check(draft.openTo.includes(a),v=>setDraft({...draft,openTo:v?[...draft.openTo,a]:draft.openTo.filter(x=>x!==a)}),a))}</>}
      {panel==='section'&&<><h2 className={heading}>Adicionar seção</h2><label className="grid gap-1 font-bold">Nome da seção<input required maxLength={60} className={field} value={section.title} onChange={e=>setSection({...section,title:e.target.value})}/></label><label className="grid gap-1 font-bold">Conteúdo<textarea required rows={3} className={field} value={section.text} onChange={e=>setSection({...section,text:e.target.value})}/></label></>}
      {panel==='more'&&<><h2 className={heading}>Mais opções</h2><div className="flex flex-wrap gap-2"><button type="button" className={button} onClick={async()=>setMessage(await share(`Perfil no Acessa Elas: ${p.showName?p.name:'Integrante'} — ${p.title}${p.showCity?` (${p.city})`:''}`))}>Compartilhar perfil</button><button type="button" className={button} onClick={()=>open('settings')}>Configurações</button><button type="button" className={button} onClick={()=>open('privacy')}>Privacidade</button></div></>}
      {panel==='improve'&&<><h2 className={heading}>Aprimorar perfil</h2>{missing.length?<><p>Estes itens ainda podem ser preenchidos:</p><ul className="list-disc pl-5">{missing.map(m=><li key={m}>{m}</li>)}</ul></>:<p>Os principais itens do perfil já estão preenchidos.</p>}<button type="button" className={`${button} justify-self-start`} onClick={()=>open('edit')}>Editar informações</button></>}
      {panel==='settings'&&<><h2 className={heading}>Preferências de trabalho</h2><label className="grid gap-1 font-bold">Modalidade preferida<select className={field} value={draft.mode} onChange={e=>setDraft({...draft,mode:e.target.value})}><option>Presencial</option><option>Híbrido</option><option>Remoto</option></select></label><label className="grid gap-1 font-bold">Forma de contato<select className={field} value={draft.contact} onChange={e=>setDraft({...draft,contact:e.target.value})}>{['Texto','Vídeo','Voz','Libras'].map(x=><option key={x}>{x}</option>)}</select></label></>}
      {panel==='privacy'&&<><h2 className={heading}>Privacidade</h2>{check(draft.showName,v=>setDraft({...draft,showName:v}),'Mostrar meu nome ao compartilhar o perfil')}{check(draft.showCity,v=>setDraft({...draft,showCity:v}),'Mostrar minha cidade ao compartilhar o perfil')}
        <label className="grid gap-1 font-bold">Recursos de acessibilidade que preciso (opcional, separe por vírgulas)<input className={field} value={draft.needs} onChange={e=>setDraft({...draft,needs:e.target.value})}/></label>{check(draft.useNeeds,v=>setDraft({...draft,useNeeds:v}),'Autorizo usar esses recursos nas recomendações')}
        <p><strong>Informação sobre deficiência:</strong> {draft.disability||'não informada.'}</p>
        {draft.disability&&<>{check(draft.showDisability,v=>setDraft({...draft,showDisability:v}),'Mostrar essa informação no meu perfil')}<button type="button" className={`${button} justify-self-start`} onClick={()=>setDraft({...draft,disability:'',consent:false,showDisability:false})}>Excluir e retirar consentimento (depois salve)</button></>}</>}
      <div className="flex flex-wrap gap-2">{panel!=='more'&&panel!=='improve'&&<button className={primary}>Salvar</button>}<button type="button" className={button} onClick={()=>setPanel('')}>Fechar</button></div>
    </form>}

    <button className="flex flex-wrap items-center gap-4 rounded-2xl bg-[#87445f] p-5 text-left text-white" onClick={()=>go('Madrinha')}>
      <svg aria-hidden="true" viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round"><path d="M4 5h16v11H9l-5 4zM8 9h8M8 12h5"/></svg>
      <span className="grid flex-1 gap-1"><span className="text-[1.3em] font-bold">Minha madrinha</span><span>Converse com sua madrinha e receba apoio na sua trajetória profissional.</span></span>
      {hasMentor&&unread>0&&<span className="rounded-full bg-white px-3 py-1 font-bold text-[#87445f]">{unread} {unread===1?'mensagem não lida':'mensagens não lidas'}</span>}
    </button>

    {card('Sobre',<p className="whitespace-pre-line">{p.about||'Ainda não preenchido.'}</p>)}
    {card('Publicações',<>{posts.length?posts.map(x=><p key={x.id}><span className="text-[var(--muted)]">{x.date} · </span>{x.text}</p>):<p className="text-[var(--muted)]">Ainda não há publicações.</p>}<button className={`${button} justify-self-start`} onClick={()=>go('Feed')}>Ir para a comunidade</button></>)}
    {card('Experiências',list(p.experience))}
    {card('Formação',list(p.education))}
    {card('Habilidades',<ul className="flex flex-wrap gap-2">{p.skills.split(',').map(x=>x.trim()).filter(Boolean).map(x=><li key={x} className="rounded-full bg-[var(--blue-soft)] px-4 py-2 font-bold">{x}</li>)}</ul>)}
    {card('Portfólio',list(p.portfolio))}
    {card('Conquistas',list(p.achievements))}
    {card('Preferências de trabalho',<p>{p.mode} · contato por {p.contact.toLowerCase()}</p>)}
    {p.extra.map(x=>card(x.title,<p className="whitespace-pre-line">{x.text}</p>))}
    <div className="flex flex-wrap gap-2"><button className={button} onClick={()=>go('Indicações')}>Indique e fortaleça</button><button className={button} onClick={()=>go('Acompanhamento')}>Acompanhamento após contratação</button></div>
  </div>
}
