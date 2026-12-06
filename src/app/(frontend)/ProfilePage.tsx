import { useEffect, useState, type ReactNode } from 'react'
import type { Mentor, Profile } from './people'
import { seed, tagColors } from './Feed'
import { box, button, field, heading, initials, primary, share } from './ui'

const editable = [['name','Nome'],['title','Título profissional'],['about','Sobre'],['company','Empresa ou atuação atual'],['city','Cidade e estado'],['area','Área profissional'],['experience','Experiências (uma por linha)'],['education','Formação (uma por linha)'],['skills','Habilidades (separe por vírgulas)'],['portfolio','Portfólio'],['achievements','Conquistas'],['interests','Interesses']] as const
const long = ['about','experience','education','portfolio','achievements']
const menu = [['edit','Informações'],['photos','Capa e foto'],['open','Como posso colaborar'],['section','Contar mais sobre mim'],['settings','Preferências'],['privacy','Privacidade'],['more','Compartilhar'],['improve','O que falta preencher']]
const availability = ['Vagas de trabalho','Projetos freelance','Mentoria','Palestras']
const lines = (t:string) => t.split('\n').map(x=>x.trim()).filter(Boolean)

// Escolhe o ícone do selo pelo assunto da conquista.
function badgeIcon(text:string) {
  const t = text.toLowerCase()
  if (/oficina|palestra|aula|curso|workshop/.test(t)) return <><path d="M3 4h18v11H3zM12 15v4M8 20h8"/><path d="m10 7.5 4 2-4 2z"/></>
  if (/prêmio|premi|destaque|vencedor/.test(t)) return <path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M9 20h6"/>
  if (/mentor|madrinha|apoi/.test(t)) return <path d="M12 21s-7-4.4-9-9.2C1.6 8 4 5 7 5c2 0 3.4 1 5 3 1.6-2 3-3 5-3 3 0 5.4 3 4 6.8C19 16.6 12 21 12 21z"/>
  if (/artigo|publica|livro|escrev/.test(t)) return <path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 21V5M8 8h7M8 11h5"/>
  return <><circle cx="12" cy="9" r="5"/><path d="m9 13-2 8 5-3 5 3-2-8"/></>
}

type Madrinha = {role:'comunidade'|'empresa';label:string;mentor?:Mentor;unread:number}

export default function ProfilePage({profile:p,save,madrinhas,onOpenChat,chatOpen,panel,setPanel,go}:{profile:Profile;save:(p:Profile)=>void;madrinhas:Madrinha[];onOpenChat:()=>void;chatOpen?:boolean;panel:string;setPanel:(v:string)=>void;go:(v:string)=>void}) {
  const mine = madrinhas.filter(m=>m.mentor)
  const totalUnread = madrinhas.reduce((sum,m)=>sum+(m.mentor?m.unread:0),0)
  const [draft,setDraft] = useState(p)
  const [section,setSection] = useState({title:'',text:''})
  const [message,setMessage] = useState('')
  useEffect(()=>{
    if(panel){
      setDraft(p)
      setMessage('')
      setSection({title:'',text:''})
    }
  },[panel,p])
  function open(name:string) {
    setDraft(p); setMessage(''); setSection({title:'',text:''}); setPanel(panel===name?'':name)
    if (panel!==name) setTimeout(()=>{const el=document.getElementById('painel-perfil');el?.scrollIntoView({block:'start'});el?.focus({preventScroll:true})},50)
  }
  const image = (key:'photo'|'cover',label:string) => <label className="grid gap-1 font-bold">{label}<input type="file" accept="image/*" className={field} onChange={e=>{const f=e.target.files?.[0];if(f)setDraft({...draft,[key]:URL.createObjectURL(f)})}}/></label>
  const check = (checked:boolean,change:(v:boolean)=>void,label:string) => <label key={label} className="flex min-h-11 cursor-pointer items-center gap-2"><input type="checkbox" className="size-5 shrink-0" checked={checked} onChange={e=>change(e.target.checked)}/>{label}</label>
  const missing = ([['Foto de perfil',p.photo],['Sobre',p.about],['Experiências',p.experience],['Formação',p.education],['Habilidades',p.skills],['Portfólio',p.portfolio],['Conquistas',p.achievements]] as const).filter(([,v])=>!v).map(([k])=>k)
  const posts = seed.filter(x=>x.name===p.name)
  const badges = (value:string) => lines(value).length ? <ul aria-label="Selos de conquistas" className="grid grid-cols-2 gap-4 sm:grid-cols-3">{lines(value).map(x=><li key={x} className="grid content-start justify-items-center gap-2 text-center">
    <span aria-hidden="true" className="grid size-20 place-items-center rounded-full border-4 border-[var(--rose)] bg-[var(--rose-soft)] text-[var(--rose)] shadow-[var(--shadow)]"><svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">{badgeIcon(x)}</svg></span>
    <span className="font-bold leading-snug">{x}</span></li>)}</ul> : <p className="text-[var(--muted)]">Ainda não preenchido.</p>
  const card = (title:string,children:ReactNode) => <section key={title} className={`${box} grid gap-3`}><h2 className={heading}>{title}</h2>{children}</section>
  const list = (value:string) => lines(value).length ? <ul className="divide-y divide-[var(--soft)]">{lines(value).map(x=><li key={x} className="py-3 first:pt-0 last:pb-0">{x}</li>)}</ul> : <p className="text-[var(--muted)]">Ainda não preenchido.</p>

  return <div className={`grid w-full grid-cols-[minmax(0,1fr)] gap-4 transition-[filter] duration-200 ${chatOpen?'blur-[4px]':''}`}>
      <section aria-label="Identificação" className="overflow-hidden rounded-2xl border border-[var(--soft)] bg-[var(--surface)]">
        <div className="relative h-36 bg-[var(--blue-soft)] sm:h-48">
          <img src={p.cover || '/banner-perfil.jpg'} alt="Capa do perfil" className="size-full object-cover" />
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-3 px-5 pb-6 text-center sm:px-7">
          <div className="relative flex justify-center">
            {p.photo?<img src={p.photo} alt={`Foto de perfil de ${p.name}`} className="relative -mt-20 size-32 rounded-[2.5rem] border-4 border-[var(--rose)] bg-[var(--surface)] object-cover object-top sm:size-36"/>:<span role="img" aria-label="Sem foto de perfil" className="relative -mt-20 grid size-32 place-items-center rounded-[2.5rem] border-4 border-[var(--rose)] bg-[var(--rose-soft)] text-[2em] font-bold text-[var(--rose)] sm:size-36">{initials(p.name)}</span>}
          </div>
          <h2 className="text-[1.8em] font-bold leading-tight">{p.name}</h2>
          {p.showDisability&&p.disability&&<p className="justify-self-center rounded-full bg-[var(--rose-soft)] px-4 py-1 font-bold text-[var(--rose)]">Mulher PcD · {p.disability}</p>}
          <p className="text-[1.1em]">{p.title}</p>
          <p className="text-[var(--muted)]">{[p.company,lines(p.education)[0],p.city].filter(Boolean).join(' · ')}</p>
          <dl className="grid gap-3 py-1 sm:grid-cols-3">{[
            [mine.length>1?'Minhas madrinhas':'Minha madrinha',mine.length>1?'2 madrinhas':mine[0]?.mentor?.name??'Ainda não tenho',mine.length>1?'Comunidade e empresa':mine[0]?.label??'Conheça as madrinhas'],
            ['Mulheres que indiquei',p.referrals>0?`${p.referrals} ${p.referrals===1?'mulher':'mulheres'}`:'Nenhuma ainda',p.referrals>=3?'1 já foi contratada':p.referrals>0?'Em andamento':'Indique uma vaga'],
            ['Posso apoiar com',p.openTo.includes('Mentoria')?'Mentoria':p.openTo[0]??'A definir',p.openTo.includes('Mentoria')&&p.area?`para iniciantes em ${p.area.toLowerCase()}`:'Veja como colaborar'],
          ].map(([k,v,d],i)=><div key={k} className={`grid content-start gap-1 rounded-2xl p-4 ${i===1?'bg-[var(--rose-soft)]':'bg-[var(--blue-soft)]'}`}><dt className="text-[.85em] text-[var(--muted)]">{k}</dt><dd className="text-[1.15em] font-bold leading-tight">{v}</dd><dd className="text-[.9em]">{d}</dd></div>)}</dl>
          {p.openTo.length>0&&<div className="rounded-xl bg-[var(--blue-soft)] p-4"><p className="font-bold">Estou disponível para</p><p>{p.openTo.join(' · ')}</p></div>}
          <p role="status" className="font-bold empty:hidden">{message}</p>
        </div>
      </section>

      {panel&&<form id="painel-perfil" tabIndex={-1} className={`${box} grid scroll-mt-28 gap-4`} onSubmit={e=>{e.preventDefault()
        if(panel==='section'){ if(!section.title.trim()||!section.text.trim()) return; save({...p,extra:[...p.extra,{title:section.title.trim(),text:section.text.trim()}]}) } else save(draft)
        setPanel(''); setMessage('Perfil atualizado com sucesso.')}}>
        <div role="group" aria-label="O que você quer editar?" className="flex flex-wrap gap-2">{menu.map(([id,label])=><button type="button" key={id} className={`${button} ${panel===id?'!bg-[var(--blue-soft)] underline underline-offset-4':''}`} aria-pressed={panel===id} onClick={()=>{if(panel!==id)open(id)}}>{label}</button>)}</div>
        {panel==='photos'&&<><h2 className={heading}>Capa e foto</h2>{image('cover','Capa')}{image('photo','Foto de perfil')}</>}
        {panel==='edit'&&<><h2 className={heading}>Editar perfil</h2>{editable.map(([k,label])=><label key={k} className="grid gap-1 font-bold">{label}{long.includes(k)?<textarea rows={3} className={field} value={draft[k]} onChange={e=>setDraft({...draft,[k]:e.target.value})}/>:<input required={k==='name'} className={field} value={draft[k]} onChange={e=>setDraft({...draft,[k]:e.target.value})}/>}</label>)}</>}
        {panel==='open'&&<><h2 className={heading}>Como posso colaborar</h2>{availability.map(a=>check(draft.openTo.includes(a),v=>setDraft({...draft,openTo:v?[...draft.openTo,a]:draft.openTo.filter(x=>x!==a)}),a))}</>}
        {panel==='section'&&<><h2 className={heading}>Contar mais sobre mim</h2><label className="grid gap-1 font-bold">Nome da seção<input required maxLength={60} className={field} value={section.title} onChange={e=>setSection({...section,title:e.target.value})}/></label><label className="grid gap-1 font-bold">Conteúdo<textarea required rows={3} className={field} value={section.text} onChange={e=>setSection({...section,text:e.target.value})}/></label></>}
        {panel==='more'&&<><h2 className={heading}>Compartilhar perfil</h2><button type="button" className={`${button} justify-self-start`} onClick={async()=>setMessage(await share(`Perfil no Acessa Elas: ${p.showName?p.name:'Integrante'} — ${p.title}${p.showCity?` (${p.city})`:''}`))}>Copiar texto do perfil</button></>}
        {panel==='improve'&&<><h2 className={heading}>O que falta preencher</h2>{missing.length?<><p>Estes itens ainda podem ser preenchidos:</p><ul className="list-disc pl-5">{missing.map(m=><li key={m}>{m}</li>)}</ul></>:<p>Os principais itens do perfil já estão preenchidos.</p>}<button type="button" className={`${button} justify-self-start`} onClick={()=>open('edit')}>Editar informações</button></>}
        {panel==='settings'&&<><h2 className={heading}>Preferências de trabalho</h2><label className="grid gap-1 font-bold">Modalidade preferida<select className={field} value={draft.mode} onChange={e=>setDraft({...draft,mode:e.target.value})}><option>Presencial</option><option>Híbrido</option><option>Remoto</option></select></label><label className="grid gap-1 font-bold">Forma de contato<select className={field} value={draft.contact} onChange={e=>setDraft({...draft,contact:e.target.value})}>{['Texto','Vídeo','Voz','Libras'].map(x=><option key={x}>{x}</option>)}</select></label></>}
        {panel==='privacy'&&<><h2 className={heading}>Privacidade</h2>{check(draft.showName,v=>setDraft({...draft,showName:v}),'Mostrar meu nome ao compartilhar o perfil')}{check(draft.showCity,v=>setDraft({...draft,showCity:v}),'Mostrar minha cidade ao compartilhar o perfil')}
          <label className="grid gap-1 font-bold">Recursos de acessibilidade que preciso (opcional, separe por vírgulas)<input className={field} value={draft.needs} onChange={e=>setDraft({...draft,needs:e.target.value})}/></label>{check(draft.useNeeds,v=>setDraft({...draft,useNeeds:v}),'Autorizo usar esses recursos nas recomendações')}
          <p><strong>Informação sobre deficiência:</strong> {draft.disability||'não informada.'}</p>
          {draft.disability&&<>{check(draft.showDisability,v=>setDraft({...draft,showDisability:v}),'Mostrar essa informação e meus recursos de acessibilidade no perfil')}<button type="button" className={`${button} justify-self-start`} onClick={()=>setDraft({...draft,disability:'',consent:false,showDisability:false})}>Excluir e retirar consentimento (depois salve)</button></>}</>}
        <div className="flex flex-wrap gap-2">{panel!=='more'&&panel!=='improve'&&<button className={primary}>Salvar</button>}<button type="button" className={button} onClick={()=>setPanel('')}>Fechar</button></div>
      </form>}

      <section aria-labelledby="pos-contratacao" className="grid gap-4 rounded-3xl border-2 border-[var(--care)] bg-[var(--care-soft)] p-5 sm:p-7">
        <div className="flex flex-wrap items-center gap-4">
          <span aria-hidden="true" className="grid size-16 shrink-0 place-items-center rounded-full bg-[var(--care)] text-[var(--on)]"><svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round"><path d="M12 21s-7-4.4-9-9.2C1.6 8 4 5 7 5c2 0 3.4 1 5 3 1.6-2 3-3 5-3 3 0 5.4 3 4 6.8C19 16.6 12 21 12 21z"/><path d="m8.5 12 2.5 2.5 4.5-5"/></svg></span>
          <div className="grid flex-1 gap-1"><p className="w-fit rounded-full bg-[var(--care)] px-3 py-1 text-[.8em] font-bold uppercase tracking-wider text-[var(--on)]">Importante</p><h2 id="pos-contratacao" className="text-[1.5em] font-bold leading-tight text-[var(--care)] sm:text-[1.8em]">Acompanhamento após a contratação</h2></div>
        </div>
        <p className="text-[1.05em]">Conseguiu a vaga? Conte como está sendo a sua chegada: se a empresa cumpriu as adaptações combinadas e se você se sente acolhida. Os check-ins da primeira semana, do primeiro mês e do terceiro mês ajudam a garantir que a inclusão continue depois da contratação.</p>
        <div className="flex flex-wrap items-center gap-3">
          <button className="min-h-12 rounded-full bg-[var(--care)] px-7 text-[1.05em] font-bold text-[var(--on)] hover:brightness-110" onClick={()=>go('Acompanhamento')}>Abrir meu acompanhamento <span aria-hidden="true">→</span></button>
          <button type="button" onClick={onOpenChat} className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-[var(--rose)] bg-[var(--surface)] px-6 text-[1.02em] font-bold text-[var(--rose)] transition hover:bg-[var(--rose-soft)]">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a8 8 0 0 1-11.8 7L3 20.5l1.5-5.2A8 8 0 1 1 21 12z"/></svg>
            <span>Conversar com madrinha</span>
            {totalUnread>0&&<span className="rounded-full bg-[var(--rose)] px-2 py-0.5 text-[.8em] font-bold text-[var(--on)]">{totalUnread}</span>}
          </button>
        </div>
      </section>

      {card('Minha história',<p className="whitespace-pre-line">{p.about||'Ainda não preenchido.'}</p>)}
      {card('Como trabalho melhor',<><p>{p.mode} · contato por {p.contact.toLowerCase()}</p>{p.showDisability&&p.needs&&<ul aria-label="Recursos de acessibilidade" className="flex flex-wrap gap-2">{p.needs.split(',').map(x=>x.trim()).filter(Boolean).map(x=><li key={x} className="rounded-full bg-[var(--rose-soft)] px-4 py-2 font-bold text-[var(--rose)]">{x}</li>)}</ul>}</>)}
      {card('O que compartilhei na comunidade',<>
        {posts.length?<div className="grid gap-3">
          {posts.map(x=>(
            <article key={x.id} className="grid gap-3 rounded-2xl border border-[var(--line)] bg-[var(--soft)] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[.85em] font-semibold text-[var(--muted)]">{x.date}</span>
                <span className={`rounded-full px-3 py-1 text-[.8em] font-bold ${tagColors[x.kind]??'bg-[var(--blue-soft)] text-[var(--blue)]'}`}>#{x.kind}</span>
              </div>
              {x.media&&!x.media.video&&<img src={x.media.url} alt={x.media.alt} className="h-44 w-full rounded-xl object-cover" />}
              <p className="text-[.95em] leading-relaxed">{x.text}</p>
              <div className="flex flex-wrap items-center gap-4 text-[.85em] font-semibold text-[var(--muted)]">
                <span>{x.likes} curtidas</span>
                <span>{x.comments.length} {x.comments.length===1?'comentário':'comentários'}</span>
              </div>
            </article>
          ))}
        </div>:<p className="text-[var(--muted)]">Ainda não há publicações.</p>}
        <button className={`${button} justify-self-start`} onClick={()=>go('Feed')}>Ir para a comunidade</button>
      </>)}
      {card('Experiências',list(p.experience))}
      {card('Formação',list(p.education))}
      {card('Habilidades',<ul className="flex flex-wrap gap-2">{p.skills.split(',').map(x=>x.trim()).filter(Boolean).map(x=><li key={x} className="rounded-full bg-[var(--blue-soft)] px-4 py-2 font-bold">{x}</li>)}</ul>)}
      {card('Portfólio',list(p.portfolio))}
      {card('Conquistas',badges(p.achievements))}
      {p.extra.map(x=>card(x.title,<p className="whitespace-pre-line">{x.text}</p>))}
  </div>
}
