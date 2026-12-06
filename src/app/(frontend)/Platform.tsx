'use client'
import Image from 'next/image'
import Feed, { seed } from './Feed'
import CompanyCard, { SealMark } from './CompanyCard'
import Companies from './Companies'
import CompanyPage from './CompanyPage'
import CompanyProfilePage, { type CompanyAccount } from './CompanyProfilePage'
import SealPage from './SealPage'
import { companies as initialCompanies, type Company, type Review } from './data'
import PathArt from './PathArt'
import Accessibility from './Accessibility'
import Opportunities from './Opportunities'
import ProfilePage from './ProfilePage'
import { Chat, Mentors, type Message } from './Mentorship'
import Referrals, { type InviteStatus } from './Referrals'
import Signup from './Signup'
import useMotion from './useMotion'
import Intro from './Intro'
import HowItWorks from './HowItWorks'
import { exampleJobs, exampleProfile, mentors, type Job, type Mentor } from './people'
import { useCallback, useEffect, useState, type ReactNode } from 'react'

const button = 'min-h-11 rounded-full border border-[var(--line)] bg-[var(--surface)] px-5 py-2 font-bold transition-colors hover:bg-[var(--tint)]'
const field = 'min-h-11 w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-2 font-normal'
const primary = 'min-h-11 rounded-full bg-[var(--accent)] px-6 py-3 font-bold text-[var(--on)] transition hover:brightness-110'
const eyebrow = 'text-[.8em] font-bold uppercase tracking-[.18em] text-[var(--accent)]'
const title = 'text-[1.9em] font-bold leading-tight tracking-tight md:text-[2.3em]'
const wrap = 'mx-auto w-full max-w-6xl px-5'
const link = 'min-h-11 text-left hover:underline'
const panel = 'rounded-3xl border border-[var(--soft)] bg-[var(--surface)] p-6 shadow-[var(--shadow)] sm:p-8'
const methods = ['Texto', 'Vídeo', 'Voz', 'Libras']
const milestones = ['Semana 1', 'Mês 1', 'Mês 3']
const initialJob = exampleJobs[0]
const emptyDraft: Job = {title:'',company:'',work:'',location:'',access:'',communication:'Texto',area:'',mode:'Remoto',salary:'',requirements:'',date:''}
const nav = [['Início','Início'],['Empresas','Explorar empresas'],['Vagas','Oportunidades'],['Feed','Comunidade'],['Meu perfil','Meu perfil']]
const companyNav = [['Painel empresa','Painel da empresa'],['Selo','Selo Good to Work'],['Vagas','Vagas publicadas'],['Empresas','Explorar empresas']]
const pages: Record<string,string[]> = {
  'Sobre':['O Acessa Elas é uma plataforma de inclusão profissional de mulheres e pessoas com deficiência, criada no Hackathon Conectadas.','Nosso diferencial é dar transparência a como as empresas tratam mulheres com deficiência no trabalho.','Mais oportunidades. Mais conexões. Mais autonomia.'],
  'Central de ajuda':['Use o menu superior para navegar entre empresas, oportunidades e comunidade. Os atalhos na lateral da tela abrem o painel de acessibilidade com ajustes de texto, cores, navegação e som.','Em caso de dúvidas ou suporte, entre em contato pelos canais oficiais do Acessa Elas.'],
  'Privacidade':['Respeitamos sua privacidade e protegemos seus dados pessoais conforme a LGPD.','Informações sobre deficiência são dados sensíveis: são sempre opcionais e nunca aparecem no perfil público automaticamente.','Você pode revisar, ocultar ou excluir suas informações a qualquer momento em Meu perfil › Privacidade.'],
  'Termos de uso':['Ao utilizar o Acessa Elas, você concorda em manter um ambiente seguro, respeitoso e livre de discriminação.','Empresas e participantes são responsáveis pela veracidade das informações compartilhadas na plataforma.'],
}
const titles: Record<string,string> = {Feed:'Comunidade Acessa Elas',Vagas:'Oportunidades',Empresas:'Conheça as empresas por trás das oportunidades.',Acompanhamento:'Acompanhamento',Madrinha:'Minhas madrinhas',Madrinhas:'Encontre uma madrinha',Indicações:'Indique e fortaleça.',Sobre:'Sobre o Acessa Elas',Entrar:'Entrar ou cadastrar',Empresa:'Publicar vaga','Painel empresa':'Painel da empresa'}
const topViews = new Set(['Início','Empresas','Vagas','Feed','Meu perfil','Entrar','Painel empresa'])
const backLabels: Record<string,string> = {Início:'Início',Empresas:'Explorar empresas',Vagas:'Oportunidades',Feed:'Comunidade','Meu perfil':'Meu perfil',Entrar:'Entrar',Madrinha:'Minhas madrinhas',Madrinhas:'Madrinhas',Empresa:'Publicar vaga',Selo:'Selo Good to Work','Painel empresa':'Painel da empresa'}

function Field({label,value,change}: {label:string;value:string;change:(v:string)=>void}) {
  return <label className="grid gap-1 font-semibold">{label}<input className={field} value={value} onChange={e=>change(e.target.value)}/></label>
}
function Choice({label,value,options,change}: {label:string;value:string;options:string[];change:(v:string)=>void}) {
  return <label className="grid gap-1 font-semibold">{label}<select className={field} value={value} onChange={e=>change(e.target.value)}>{options.map(o=><option key={o}>{o}</option>)}</select></label>
}
const companyMentorName = 'Paula Nunes'
function Actions({children}:{children:ReactNode}) { return <div className="flex flex-wrap gap-3">{children}</div> }

export default function App() {
  const [history,setHistory]=useState(['Início'])
  const view=history[history.length-1]
  const [accountRole,setAccountRole]=useState<'mulher'|'empresa'>('mulher')
  const [companyAccountData,setCompanyAccountData]=useState<Partial<CompanyAccount>>({})
  const [access,setAccess]=useState({attrs:'',vars:{} as Record<string,string>,filter:'',zoom:1})
  const applyAccess=useCallback((next:typeof access)=>setAccess(next),[])
  const [status,setStatus]=useState('')
  const [profile,setProfile]=useState(exampleProfile)
  const [mentorName,setMentorName]=useState(mentors[0].name)
<<<<<<< HEAD
  const [chats,setChats]=useState<Record<string,Message[]>>({[mentors[0].name]:[{mine:false,text:'Oi, Larissa! Como foi sua semana?'},{mine:false,text:'Se quiser, podemos revisar seu portfólio juntas.'}],[companyMentorName]:[{mine:false,text:'Oi, Larissa! Aqui é a Paula, sua madrinha no Estúdio Maré. Seja bem-vinda!'}]})
=======
  const [chats,setChats]=useState<Record<string,Message[]>>({[mentors[0].name]:[{mine:false,text:'Oi, Clara! Como foi sua semana?',time:'09:14'},{mine:false,text:'Se quiser, podemos revisar seu portfólio juntas.',time:'09:16'}],[companyMentorName]:[{mine:false,text:'Oi, Clara! Aqui é a Paula, sua madrinha no Estúdio Maré. Seja bem-vinda!',time:'10:05'}]})
>>>>>>> eac596f (Atualização da acessibilidade e persona do Acessa Elas)
  const [unread,setUnread]=useState(2)
  const [unreadCompany,setUnreadCompany]=useState(1)
  const [hasCompanyMentor,setHasCompanyMentor]=useState(true)
  const [chatWith,setChatWith]=useState<'comunidade'|'empresa'>('comunidade')
  const [applyStep,setApplyStep]=useState(0)
  const [application,setApplication]=useState('')
  const [applied,setApplied]=useState(false)
  const [referral,setReferral]=useState<InviteStatus>('Pendente')
  const [hired,setHired]=useState(false)
  const [jobs,setJobs]=useState(exampleJobs)
  const [job,setJob]=useState(initialJob)
  const [draft,setDraft]=useState(emptyDraft)
  const [milestone,setMilestone]=useState('Semana 1')
  const [support,setSupport]=useState('Ainda não')
  const [welcome,setWelcome]=useState('Sim')
  const [checks,setChecks]=useState<Record<string,{support:string;welcome:string}>>({})
  const [companyList,setCompanyList]=useState<Company[]>(initialCompanies)
  const [companyName,setCompanyName]=useState(initialCompanies[0].name)
  const [pending,setPending]=useState<Record<string,Review[]>>({})
  const company=companyList.find(c=>c.name===companyName)??companyList[0]
  const sealOf=(name:string)=>companyList.find(c=>c.name===name)?.seal
  function openCompany(name:string,reviews?:boolean){setCompanyName(name);go('Página da empresa');if(reviews)setTimeout(()=>{const el=document.getElementById('avaliacoes');el?.scrollIntoView();el?.focus({preventScroll:true})},80)}
  function focus(){requestAnimationFrame(()=>document.getElementById('conteudo')?.focus())}
  function openAccess(){document.querySelector<HTMLButtonElement>('[aria-label="Abrir painel de acessibilidade"]')?.click()}
  function jumpTo(id:string){if(view!=='Início')go('Início');setTimeout(()=>{const el=document.getElementById(id);el?.scrollIntoView();el?.focus({preventScroll:true})},60)}
  function go(next:string){setStatus('');if(next!==view)setHistory([...history,next]);focus()}
  function openChat(role:'comunidade'|'empresa'){setChatWith(role);go('Madrinha')}
  function back(){setStatus('');setHistory(history.slice(0,-1));focus()}
  const openJob=(j:Job)=>{setJob(j);setApplyStep(0);setApplied(false);setApplication('');go('Vaga')}
  const applyJob=(j:Job)=>{setJob(j);setApplyStep(0);setApplied(false);setApplication('');go('Candidatura')}
  useMotion(view,access.attrs.split(' ').includes('still'))
  const mentor=mentors.find(m=>m.name===mentorName)
  const base=mentors.find(m=>m.name===companyMentorName)
  const companyMentor:Mentor|undefined=hasCompanyMentor&&base?{...base,area:'Madrinha da empresa · Estúdio Maré',bio:'Apresenta a equipe e encaminha pedidos de adaptação.'}:undefined
  useEffect(()=>{if(view!=='Madrinha')return;if(chatWith==='empresa')setUnreadCompany(0);else setUnread(0)},[view,chatWith])
  const heading=view==='Vaga'?job.title:view==='Página da empresa'?company.name:view==='Selo'?'Selo Good to Work — Acessa Elas':titles[view]??view
  const prev=history[history.length-2]
  const showBack=!topViews.has(view)&&history.length>1
  const prevLabel=prev==='Página da empresa'?company.name:prev==='Vaga'?job.title:(backLabels[prev]??prev)
  useEffect(()=>{document.title=view==='Início'?'Acessa Elas':`${heading} · Acessa Elas`},[view,heading])

  const activeNav = accountRole === 'empresa' ? companyNav : nav

  return <div lang="pt-BR" data-theme="claro" data-access={access.attrs} style={access.vars} className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
    <div id="site" style={{filter:access.filter||undefined,zoom:access.zoom}} className="bg-[var(--bg)] text-[var(--text)]">
    <a href="#conteudo" className="sr-only focus:not-sr-only">Pular para o conteúdo</a>
    <header className="sticky top-0 z-10 border-b border-[var(--soft)] bg-[var(--bg)]">
      <div className={`${wrap} flex flex-wrap items-center justify-between gap-3 py-3`}>
        <button className="flex min-h-11 items-center gap-3 text-[1.3em] font-bold tracking-tight" onClick={()=>go(accountRole==='empresa'?'Painel empresa':'Início')}><Logo/><span>Acessa <span className="text-[var(--accent)]">Elas</span></span></button>
        <nav id="menu" tabIndex={-1} aria-label="Principal" className="flex flex-wrap items-center gap-1">
          {activeNav.map(([id,label])=><button key={id} className={`min-h-11 rounded-full px-4 font-bold hover:bg-[var(--tint)] ${view===id?'bg-[var(--tint)] text-[var(--accent)] underline underline-offset-4':''}`} aria-current={view===id?'page':undefined} onClick={()=>go(id)}>{label}</button>)}
          {accountRole==='empresa'
            ?<button className={button} onClick={()=>{setAccountRole('mulher');setHistory(['Início']);focus()}}>Sair</button>
            :<button className={`${primary} ml-1 bg-[var(--rose)]!`} aria-current={view==='Entrar'?'page':undefined} onClick={()=>go('Entrar')}>Entrar / Cadastrar</button>}
        </nav>
      </div>
    </header>
    <main id="conteudo" tabIndex={-1} className="scroll-mt-24">
      {view==='Início'?<>
        <section className={`${wrap} grid items-center gap-10 py-14 md:grid-cols-[1.15fr_1fr] md:py-20`}>
          <div data-enter className="grid gap-6">
            <p className={eyebrow}>Inclusão profissional de mulheres e PcD</p>
            <h1 className="text-[2.1em] font-bold leading-[1.12] tracking-tight md:text-[3em]">Acessibilidade é o começo. <span className="text-[var(--rose)]">O protagonismo de mulheres com deficiência é o destino.</span></h1>
            <p className="max-w-xl text-[1.15em] leading-relaxed text-[var(--muted)]">Conheça empresas, compartilhe experiências e encontre oportunidades em uma comunidade que acredita na inclusão profissional.</p>
            <Actions><button className={primary} onClick={()=>go('Empresas')}>Explorar empresas</button><button className={button} onClick={()=>go('Feed')}>Fazer parte da comunidade</button></Actions>
          </div>
          <HeroPhoto />
        </section>
        <HowItWorks go={go} blocked={access.attrs.split(' ').includes('still')}/>
        <section aria-labelledby="destaque" className={`${wrap} grid gap-6 py-16`}>
          <div className="grid gap-2"><p className={eyebrow}>Empresas avaliadas</p><h2 id="destaque" className={title}>Empresas em destaque</h2><p className="text-[var(--muted)]">Conheça organizações comprometidas com acessibilidade e ambientes inclusivos.</p></div>
          <div className="grid gap-5 md:grid-cols-3">{companyList.slice(0,3).map(c=><CompanyCard key={c.name} company={c} open={r=>openCompany(c.name,r)}/>)}</div>
        </section>
        <section id="selo" aria-labelledby="selo-titulo" className="bg-[var(--blue-soft)] py-14">
          <div className={`${wrap} grid gap-8 md:grid-cols-2`}>
            <div className="grid content-start gap-3"><p className={eyebrow}>Good to Work — Acessa Elas</p><h2 id="selo-titulo" className={title}>Um selo que olha além da nota</h2><p>É uma iniciativa própria do Acessa Elas que considera critérios mínimos, evidências, análise humana, direito de contestação e prazo de validade.</p><button className={`${primary} justify-self-start`} onClick={()=>go('Selo')}>Entenda o selo</button></div>
            <div className="grid content-start gap-3 rounded-2xl bg-[var(--surface)] p-6"><h3 className="text-[1.15em] font-bold">Empresas com selo Good to Work</h3><ul className="grid gap-2">{companyList.filter(c=>c.seal==='Selo concedido').map(c=><li key={c.name} className="flex flex-wrap items-center justify-between gap-3"><span><strong>{c.name}</strong> · {c.sector}</span><button className={button} onClick={()=>openCompany(c.name)}>Ver empresa</button></li>)}</ul></div>
          </div>
        </section>
        <section aria-labelledby="recentes" className={`${wrap} grid gap-6 py-16`}>
          <div className="grid gap-2"><p className={eyebrow}>Comunidade</p><h2 id="recentes" className={title}>Publicações recentes</h2></div>
          <ul className="divide-y divide-[var(--soft)] border-y border-[var(--soft)]">{seed.slice(0,3).map(p=><li key={p.id} className="grid gap-2 py-5 md:grid-cols-[14rem_1fr] md:gap-8"><div><h3 className="font-bold">{p.name}</h3><p className="text-[var(--muted)]">{p.role}</p></div><p className="line-clamp-2">{p.text}</p></li>)}</ul>
          <button className={`${primary} justify-self-start`} onClick={()=>go('Feed')}>Ir para a comunidade</button>
        </section>
      </>:view==='Entrar'?null:<>{showBack&&<nav aria-label="Navegação de retorno" className="border-b border-[var(--soft)] bg-[var(--surface)]"><div className={wrap}><button type="button" onClick={back} className="group -ml-2 inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 text-[.9em] font-semibold text-[var(--muted)] transition-colors hover:text-[var(--accent)]"><svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4 transition-transform group-hover:-translate-x-0.5"><path d="M12.5 15 7.5 10l5-5"/></svg>Voltar para {prevLabel}</button></div></nav>}<div className="bg-[var(--blue-soft)]"><div key={view} data-enter className={`${wrap} flex flex-wrap items-center gap-x-5 gap-y-2 py-4`}>
        <div className="grid gap-0.5"><p className="text-[.75em] font-bold uppercase tracking-[.14em] text-[var(--rose)]">Acessa Elas</p><h1 className="text-[1.7em] font-bold leading-tight tracking-tight md:text-[2em]">{heading}</h1></div>
      </div><span key={`faixa-${view}`} aria-hidden="true" className="faixa-titulo block h-1 bg-[var(--rose)]"/></div></>}
      <div className={view==='Início'?'':`${wrap} grid gap-5 py-10`}>
      <Companies active={view==='Empresas'} companies={companyList} open={openCompany} seal={()=>go('Selo')}/>
      {view==='Painel empresa'&&<CompanyProfilePage key={companyAccountData.name ?? 'empresa'} active={true} initialData={{name:companyAccountData.name??draft.company??'Ateliê Horizonte',sector:companyAccountData.sector??'Design e comunicação',location:companyAccountData.location??'Brasília · DF',about:companyAccountData.about,seal:companyAccountData.seal??'Selo concedido'}} onPublishJob={()=>{setDraft(d=>({...d,company:companyAccountData.name??'Ateliê Horizonte'}));go('Empresa')}} onExploreWomenView={()=>{setAccountRole('mulher');go('Empresas')}}/>}
      {view==='Página da empresa'&&<CompanyPage key={company.name} company={company} jobs={jobs.filter(j=>j.company===company.name)} openJob={openJob} seal={()=>go('Selo')} pending={pending[company.name]??[]} submit={r=>setPending(p=>({...p,[company.name]:[...(p[company.name]??[]),r]}))}/>}
      {view==='Selo'&&<SealPage/>}
      {pages[view]&&<section className={`${panel} grid max-w-2xl gap-4`}>{pages[view].map(t=><p key={t}>{t}</p>)}</section>}
      {view==='Meu perfil'&&<ProfilePage profile={profile} save={setProfile} madrinhas={[{role:'comunidade',label:'Madrinha da comunidade',mentor,unread},{role:'empresa',label:'Madrinha da empresa',mentor:companyMentor,unread:unreadCompany}]} openChat={openChat} go={go}/>}
      <Opportunities active={view==='Vagas'} jobs={jobs} profile={profile} open={openJob} apply={applyJob} editProfile={()=>go('Meu perfil')} publish={()=>go('Empresa')}/>
      {view==='Madrinha'&&<div className="grid max-w-3xl gap-5">
        <div role="group" aria-label="Escolha com qual madrinha conversar" className="grid gap-3 sm:grid-cols-2">{([['comunidade','Madrinha da comunidade',mentor,unread],['empresa','Madrinha da empresa',companyMentor,unreadCompany]] as const).map(([role,label,m,n])=><button key={role} type="button" aria-pressed={chatWith===role} onClick={()=>setChatWith(role)} className={`grid content-start gap-1 rounded-2xl border-2 p-4 text-left ${role==='empresa'?(chatWith===role?'border-[var(--blue)] bg-[var(--blue)] text-[var(--on)]':'border-[var(--blue)] bg-[var(--surface)] text-[var(--blue)]'):(chatWith===role?'border-[var(--rose)] bg-[var(--rose)] text-[var(--on)]':'border-[var(--rose)] bg-[var(--surface)] text-[var(--rose)]')}`}><span className="text-[.85em] font-bold uppercase tracking-wider">{label}</span><span className="text-[1.15em] font-bold">{m?m.name:'Ainda não tenho'}</span>{!!m&&n>0&&<span className="w-fit rounded-full bg-white px-3 py-0.5 text-[.85em] font-bold text-[#243247]">{n} {n===1?'mensagem nova':'mensagens novas'}</span>}</button>)}</div>
        {chatWith==='empresa'
          ?<Chat key="empresa" fixed mentor={companyMentor} messages={chats[companyMentorName]??[]} send={m=>setChats(c=>({...c,[companyMentorName]:[...(c[companyMentorName]??[]),m]}))} find={()=>{}} leave={()=>{}}/>
          :<Chat key={`comunidade-${mentorName}`} mentor={mentor} messages={chats[mentorName]??[]} send={m=>setChats(c=>({...c,[mentorName]:[...(c[mentorName]??[]),m]}))} find={()=>go('Madrinhas')} leave={()=>{setMentorName('');setUnread(0)}}/>}
      </div>}
      {view==='Madrinhas'&&<Mentors current={mentorName} exclude={hasCompanyMentor?companyMentorName:undefined} choose={n=>{setMentorName(n);setChatWith('comunidade');go('Madrinha')}}/>}
      <div hidden={view!=='Entrar'}><Signup go={go} profile={profile} finishCompany={c=>{setCompanyList(list=>list.some(x=>x.name.toLowerCase()===c.name.toLowerCase())?list:[c,...list]);setDraft(d=>({...d,company:c.name}));setCompanyAccountData({name:c.name,sector:c.sector,location:c.city,about:c.about,seal:c.seal});setAccountRole('empresa');go('Painel empresa');setStatus(`Cadastro da empresa ${c.name} concluído! Edite seu perfil, veja o selo Good to Work e publique suas vagas.`)}} finish={p=>{setAccountRole('mulher');setProfile(p);setMentorName('');setUnread(0);setUnreadCompany(0);setHasCompanyMentor(false);setChats({});go('Meu perfil');setStatus('Cadastro concluído com sucesso! Bem-vinda ao Acessa Elas.')}}/></div>
      {['Vaga','Candidatura'].includes(view)&&<nav aria-label="Etapas da jornada" className="max-w-2xl"><ol className="flex flex-wrap items-center gap-2 text-[.9em]">{['Vaga','Candidatura'].map((step,i)=>{const active=view===step;const passed=view==='Candidatura'&&i===0;return <li key={step} aria-current={active?'step':undefined} className="inline-flex items-center gap-2">{i>0&&<span aria-hidden="true" className="text-[var(--muted)]">›</span>}<span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-semibold ${active?'bg-[var(--accent)] text-[var(--on)]':passed?'bg-[#dcfce7] text-[#14532d]':'bg-[var(--tint)] text-[var(--muted)]'}`}><span aria-hidden="true">{passed?'✓':i+1}</span>{step}</span></li>})}</ol></nav>}
      {view==='Vaga'&&<section className={`${panel} grid max-w-2xl gap-4`}><p className="font-bold">{job.company}</p>{sealOf(job.company)==='Selo concedido'&&<SealMark seal="Selo concedido"/>}{sealOf(job.company)&&<button className={`${button} justify-self-start`} onClick={()=>openCompany(job.company)}>Conhecer empresa</button>}<p><strong>Tarefas:</strong> {job.work}</p><p><strong>Local:</strong> {job.location}</p><p><strong>Adaptações:</strong> {job.access}</p><p><strong>Comunicação:</strong> {job.communication}. Não pedimos diagnóstico.</p>
        {job===initialJob&&<details><summary className="min-h-11 cursor-pointer py-2 font-semibold">Selo de compromisso</summary><p>Critérios verificados: não pedir diagnóstico, informar adaptações disponíveis e oferecer acompanhamento de madrinha interna.</p></details>}
        <Actions><button className={primary} onClick={()=>go('Candidatura')}>{applied?'Ver candidatura':'Começar candidatura'}</button><button className={button} onClick={()=>go('Indicações')}>Indicar uma colega</button></Actions></section>}
      {view==='Candidatura'&&<form className={`${panel} grid max-w-2xl gap-5`} onSubmit={e=>{e.preventDefault();if(applyStep===0){setApplyStep(1);focus()}else{setApplied(true);setStatus('Candidatura enviada com sucesso!');focus()}}}>
        <div className="border-b border-[var(--soft)] pb-3"><p className="text-[1.15em] font-bold leading-snug">{job.title}</p><p className="text-[.92em] text-[var(--muted)]">{job.company}</p></div>{applied?<><h2 className="font-bold">Candidatura enviada com sucesso</h2><Actions><button type="button" className={button} onClick={()=>go('Indicações')}>Ver indicações</button><button type="button" className={primary} onClick={()=>{setHired(true);go('Acompanhamento')}}>Acompanhar contratação</button></Actions></>:<>
        <div className="grid gap-2">
          <div className="flex items-center justify-between gap-2 text-[.88em]">
            <span className="font-bold text-[var(--text)]">Passo {applyStep+1} de 2 <span className="font-normal text-[var(--muted)]">· {applyStep===0?'Habilidade relevante':'Revisão e envio'}</span></span>
            <span className="rounded-full bg-[var(--rose-soft)] px-2.5 py-0.5 text-[.85em] font-bold text-[var(--rose)]">{applyStep===0?'50%':'100%'}</span>
          </div>
          <div role="progressbar" aria-label="Progresso da candidatura" aria-valuemin={1} aria-valuemax={2} aria-valuenow={applyStep+1} className="grid grid-cols-2 gap-1.5">
            <span className="h-2.5 rounded-full bg-[var(--rose)] transition-all duration-300"/>
            <span className={`h-2.5 rounded-full transition-all duration-300 ${applyStep===1?'bg-[var(--rose)]':'bg-[var(--soft)]'}`}/>
          </div>
        </div>
        {applyStep===0?<Field label="Conte uma habilidade relevante (sem dados pessoais)" value={application} change={setApplication}/>:<div className="grid gap-2 rounded-xl border border-[var(--soft)] bg-[var(--bg)] p-4"><h2 className="font-bold">Confira antes de concluir</h2><p>{application}</p><p className="text-[.9em] text-[var(--muted)]">Preferência de contato: {profile.contact}. A candidatura não inclui informações sobre deficiência.</p></div>}
        <Actions>{applyStep>0&&<button type="button" className={button} onClick={()=>{setApplyStep(0);focus()}}>Passo anterior</button>}<button className={primary}>{applyStep===0?'Continuar':'Concluir candidatura'}</button></Actions></>}
      </form>}
      <div hidden={view!=='Indicações'}><Referrals jobs={jobs} companies={companyList} job={job} inviteStatus={referral} setInviteStatus={setReferral} onViewApplication={()=>go('Candidatura')}/></div>
      {view==='Acompanhamento'&&(()=>{const allChecksDone=milestones.every(m=>Boolean(checks[m]));return <section className={`${panel} grid max-w-2xl gap-4`}>
        <p>{hired?'Contratação confirmada! Acompanhe seus primeiros meses com apoio dedicado.':'Acompanhe seus primeiros meses na empresa com apoio dedicado.'}</p><p><strong>Madrinha da empresa: Paula.</strong> Apresenta a equipe e encaminha pedidos de adaptação.</p><p><strong>Madrinha da comunidade: Renata.</strong> Escuta e acompanha sem trabalhar na empresa.</p><Actions><button type="button" className={button} onClick={()=>openChat('empresa')}>Conversar com a madrinha da empresa</button><button type="button" className={button} onClick={()=>openChat('comunidade')}>Conversar com a madrinha da comunidade</button></Actions>
        <form className="grid gap-4" onSubmit={e=>{e.preventDefault();if(allChecksDone)return;const next={...checks,[milestone]:{support,welcome}};setChecks(next);const finished=milestones.every(m=>Boolean(next[m]));setStatus(finished?'Todos os check-ins concluídos com sucesso!':`Check-in de ${milestone.toLowerCase()} registrado com sucesso.`)}}>
          <h2 className="text-[1.2em] font-bold">Check-in privado</h2><p>Somente você e sua madrinha da comunidade têm acesso às respostas. Seus relatos são confidenciais.</p>
          <Choice label="Período" value={milestone} options={milestones} change={v=>{setMilestone(v);setSupport(checks[v]?.support??'Ainda não');setWelcome(checks[v]?.welcome??'Sim')}}/>
          <Choice label="A adaptação combinada foi atendida?" value={support} options={['Sim','Em parte','Ainda não','Não pedi adaptação']} change={setSupport}/><Choice label="Você se sentiu acolhida?" value={welcome} options={['Sim','Em parte','Não']} change={setWelcome}/>
          <button disabled={allChecksDone} className={allChecksDone?'min-h-11 justify-self-start rounded-full bg-[#157347] px-6 py-3 font-bold text-white':'justify-self-start '+primary}>{allChecksDone?'✓ Check-in concluído':'Registrar check-in'}</button>
        </form>
        {Object.entries(checks).map(([date,check])=><p key={date}><strong>{date}:</strong> adaptação atendida: {check.support.toLowerCase()}.</p>)}
      </section>})()}
      {view==='Empresa'&&<section className={`${panel} grid max-w-2xl gap-4`}>
        <h2 className="text-[1.2em] font-bold">Cadastrar empresa e publicar vaga</h2><p>Descreva o trabalho e as adaptações. Não peça diagnóstico.</p>
        <form className="grid gap-3" onSubmit={e=>{e.preventDefault();const next={...draft,company:draft.company||companyAccountData.name||'Empresa parceira',title:draft.title||'Oportunidade inclusiva',date:new Date().toLocaleDateString('pt-BR')};setJobs([...jobs,next]);openJob(next);setDraft(emptyDraft);setStatus('Vaga publicada com sucesso!')}}>{([['company','Nome da empresa'],['title','Título da vaga'],['area','Área profissional'],['work','Tarefas'],['requirements','Requisitos (separe por vírgulas)'],['location','Localização'],['access','Adaptações oferecidas']] as const).map(([key,label])=><Field key={key} label={label} value={draft[key]} change={v=>setDraft({...draft,[key]:v})}/>)}<Choice label="Modalidade" value={draft.mode} options={['Presencial','Híbrido','Remoto']} change={v=>setDraft({...draft,mode:v})}/><label className="grid gap-1 font-semibold">Faixa salarial (opcional)<input className={field} value={draft.salary} onChange={e=>setDraft({...draft,salary:e.target.value})}/></label><Choice label="Forma de comunicação" value={draft.communication} options={methods} change={v=>setDraft({...draft,communication:v})}/><button className={`${primary} justify-self-start`}>Publicar vaga</button></form>
      </section>}
      <Feed active={view==='Feed'} name={profile.name} photo={profile.photo} go={go}/>
      <p role="status" className={`font-bold ${view==='Início'?`${wrap} empty:hidden`:''}`}>{status}</p>
      </div>
    </main>
    <footer className="bg-[var(--deep)] pb-44 pt-14 md:pb-14 text-[var(--on-deep)]">
      <div className={`${wrap} grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]`}>
        <div className="grid content-start gap-3"><p className="flex items-center gap-3 text-[1.3em] font-bold"><Logo/>Acessa Elas</p><p>Mais oportunidades. Mais conexões. Mais autonomia.</p><p>Ambiente seguro e acessível para inclusão profissional.</p></div>
        <nav aria-label="Plataforma" className="grid content-start justify-items-start"><h2 className="font-bold">Plataforma</h2><button className={link} onClick={()=>go('Sobre')}>Sobre o Acessa Elas</button><button className={link} onClick={()=>jumpTo('como-funciona')}>Como funciona</button><button className={link} onClick={()=>go('Empresas')}>Explorar empresas</button><button className={link} onClick={()=>go('Feed')}>Comunidade</button><button className={link} onClick={()=>go('Vagas')}>Oportunidades</button></nav>
        <nav aria-label="Suporte" className="grid content-start justify-items-start"><h2 className="font-bold">Suporte</h2><button className={link} onClick={()=>go('Central de ajuda')}>Central de ajuda</button><button className={link} onClick={openAccess}>Acessibilidade</button><button className={link} onClick={()=>go('Privacidade')}>Privacidade</button><button className={link} onClick={()=>go('Termos de uso')}>Termos de uso</button></nav>
      </div>
      <p className={`${wrap} mt-10 border-t border-[var(--deep-line)] pt-5`}>Acessa Elas · Hackathon Conectadas</p>
    </footer>
    </div>
    <Accessibility view={view} onStyle={applyAccess}/>
    <Intro still={access.attrs.split(' ').includes('still')}/>
  </div>
}

function Logo(){return <img src="/logo-acessa-elas.png" alt="" aria-hidden="true" width={256} height={256} className="size-11 shrink-0 rounded-xl"/>}

function HeroPhoto(){
  const [loaded,setLoaded]=useState(false)
  const check=(img:HTMLImageElement|null)=>{if(img?.complete&&img.naturalWidth>0)setLoaded(true)}
  return <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-[var(--rose-soft)]">
    {!loaded&&<div aria-hidden="true" className="absolute inset-0 grid grid-cols-2 place-items-center gap-3 p-6">{(['01','02','03','04'] as const).map(k=><div key={k} className="grid size-full place-items-center rounded-3xl bg-[var(--surface)] shadow-[var(--shadow)]"><PathArt kind={k}/></div>)}</div>}
    <Image ref={check} src="/acessa-equipe.png" alt={loaded?'Três profissionais conversam em uma mesa de trabalho; uma delas usa cadeira de rodas.':''} fill priority unoptimized sizes="(min-width: 768px) 42vw, 90vw" className={`object-cover ${loaded?'':'opacity-0'}`} onLoad={e=>check(e.currentTarget)}/>
  </div>
}