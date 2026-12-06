import { useState } from 'react'
import type { Profile } from './people'
import { seed } from './Feed'
import { box, button, field, heading, initials, notice, primary, share } from './ui'

const editable = [['name','Nome'],['title','Título profissional'],['about','Apresentação'],['city','Cidade e estado'],['area','Área profissional'],['experience','Experiências'],['education','Formação'],['skills','Habilidades (separe por vírgulas)'],['portfolio','Portfólio'],['achievements','Conquistas'],['interests','Interesses']] as const

export default function ProfilePage({profile:p,save,unread,hasMentor,go}:{profile:Profile;save:(p:Profile)=>void;unread:number;hasMentor:boolean;go:(v:string)=>void}) {
  const [panel,setPanel] = useState('')
  const [draft,setDraft] = useState(p)
  const [message,setMessage] = useState('')
  const open = (name:string) => { setDraft(p); setMessage(''); setPanel(panel===name?'':name) }
  const image = (key:'photo'|'cover',label:string) => <label className="grid gap-1 font-bold">{label}<input type="file" accept="image/*" className={field} onChange={e=>{const f=e.target.files?.[0];if(f)setDraft({...draft,[key]:URL.createObjectURL(f)})}}/></label>
  const check = (key:'useNeeds'|'showName'|'showCity',label:string) => <label className="flex min-h-11 cursor-pointer items-center gap-2"><input type="checkbox" className="size-5" checked={draft[key]} onChange={e=>setDraft({...draft,[key]:e.target.checked})}/>{label}</label>
  return <div className="grid gap-6">
    <p className={notice}>Perfil de demonstração. As alterações somem ao recarregar. Não use dados reais.</p>
    <section aria-label="Identificação" className="overflow-hidden rounded-2xl border border-[var(--soft)] bg-[var(--surface)]">
      <div className="h-36 bg-[var(--blue-soft)] bg-cover bg-center sm:h-48" role="img" aria-label="Capa do perfil" style={p.cover?{backgroundImage:`url(${p.cover})`}:undefined}/>
      <div className="grid gap-3 p-6">
        {p.photo?<img src={p.photo} alt={`Foto de ${p.name}`} className="-mt-20 size-28 rounded-full border-4 border-[var(--surface)] object-cover"/>:<span role="img" aria-label="Sem foto de perfil" className="-mt-20 grid size-28 place-items-center rounded-full border-4 border-[var(--surface)] bg-[var(--rose-soft)] text-[1.8em] font-bold text-[var(--rose)]">{initials(p.name)}</span>}
        <div><h2 className="text-[1.6em] font-bold">{p.name}</h2><p className="font-bold">{p.title}</p><p className="text-[var(--muted)]">{p.city}</p></div><p>{p.about}</p>
        <div className="flex flex-wrap gap-2"><button className={primary} aria-expanded={panel==='edit'} onClick={()=>open('edit')}>Editar perfil</button><button className={button} onClick={async()=>setMessage(await share(`Perfil no Acessa Elas: ${p.showName?p.name:'Integrante'} — ${p.title}${p.showCity?` (${p.city})`:''}`))}>Compartilhar perfil</button><button className={button} aria-expanded={panel==='settings'} onClick={()=>open('settings')}>Configurações</button><button className={button} aria-expanded={panel==='privacy'} onClick={()=>open('privacy')}>Privacidade</button></div>
        <p role="status" className="font-bold empty:hidden">{message}</p>
      </div>
    </section>

    {panel&&<form className={`${box} grid max-w-3xl gap-4`} onSubmit={e=>{e.preventDefault();save(draft);setPanel('');setMessage('Perfil atualizado nesta sessão.')}}>
      {panel==='edit'&&<><h2 className={heading}>Editar perfil</h2>{image('photo','Foto de perfil')}{image('cover','Capa')}{editable.map(([k,label])=><label key={k} className="grid gap-1 font-bold">{label}<input required={k==='name'} className={field} value={draft[k]} onChange={e=>setDraft({...draft,[k]:e.target.value})}/></label>)}</>}
      {panel==='settings'&&<><h2 className={heading}>Preferências de trabalho</h2><label className="grid gap-1 font-bold">Modalidade preferida<select className={field} value={draft.mode} onChange={e=>setDraft({...draft,mode:e.target.value})}><option>Presencial</option><option>Híbrido</option><option>Remoto</option></select></label><label className="grid gap-1 font-bold">Forma de contato<select className={field} value={draft.contact} onChange={e=>setDraft({...draft,contact:e.target.value})}>{['Texto','Vídeo','Voz','Libras'].map(x=><option key={x}>{x}</option>)}</select></label></>}
      {panel==='privacy'&&<><h2 className={heading}>Privacidade</h2>{check('showName','Mostrar meu nome ao compartilhar o perfil')}{check('showCity','Mostrar minha cidade ao compartilhar o perfil')}
        <label className="grid gap-1 font-bold">Recursos de acessibilidade que preciso (opcional, separe por vírgulas)<input className={field} value={draft.needs} onChange={e=>setDraft({...draft,needs:e.target.value})}/></label>{check('useNeeds','Autorizo usar esses recursos nas recomendações')}
        <p><strong>Informação sobre deficiência:</strong> {p.disability?'guardada somente nesta sessão, visível só para você.':'não informada.'} Ela nunca aparece no perfil público.</p>
        {draft.disability&&<button type="button" className={`${button} justify-self-start`} onClick={()=>setDraft({...draft,disability:'',consent:false})}>Excluir e retirar consentimento (depois salve)</button>}</>}
      <div className="flex gap-2"><button className={primary}>Salvar</button><button type="button" className={button} onClick={()=>setPanel('')}>Cancelar</button></div>
    </form>}

    <button className="flex flex-wrap items-center gap-4 rounded-2xl bg-[#87445f] p-6 text-left text-white" onClick={()=>go('Madrinha')}>
      <svg aria-hidden="true" viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round"><path d="M4 5h16v11H9l-5 4zM8 9h8M8 12h5"/></svg>
      <span className="grid flex-1 gap-1"><span className="text-[1.4em] font-bold">Minha madrinha</span><span>Converse com sua madrinha e receba apoio na sua trajetória profissional.</span></span>
      {hasMentor&&unread>0&&<span className="rounded-full bg-white px-3 py-1 font-bold text-[#87445f]">{unread} {unread===1?'mensagem não lida':'mensagens não lidas'}</span>}
    </button>

    <div className={`${box} grid divide-y divide-[var(--soft)]`}>
      {([['Experiências',p.experience],['Formação',p.education],['Habilidades',p.skills],['Portfólio',p.portfolio],['Conquistas',p.achievements],['Preferências de trabalho',`${p.mode} · contato por ${p.contact.toLowerCase()}`]] as const).map(([name,value])=><section key={name} className="grid gap-1 py-4 first:pt-0"><h2 className="text-[1.2em] font-bold">{name}</h2><p>{value||'Ainda não preenchido.'}</p></section>)}
      <section className="grid gap-2 pt-4"><h2 className="text-[1.2em] font-bold">Publicações</h2>{seed.filter(x=>x.name===p.name).map(x=><p key={x.id}>{x.date}: {x.text}</p>)}<button className={`${button} justify-self-start`} onClick={()=>go('Feed')}>Ir para a comunidade</button></section>
    </div>
    <div className="flex flex-wrap gap-2"><button className={button} onClick={()=>go('Indicações')}>Indique e fortaleça</button><button className={button} onClick={()=>go('Acompanhamento')}>Acompanhamento após contratação</button></div>
  </div>
}
