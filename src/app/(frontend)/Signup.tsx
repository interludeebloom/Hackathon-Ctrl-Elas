import { useState, type CSSProperties } from 'react'
import type { Company } from './data'
import type { Profile } from './people'
import { button, field, heading, initials } from './ui'

const steps = [
  [['name','Nome','text'],['city','Cidade','text'],['state','Estado','text']],
  [['area','Área profissional','text'],['skills','Habilidades (separe por vírgulas)','text'],['experience','Experiência','text'],['education','Formação','text'],['portfolio','Portfólio','text']],
  [['preferences','Preferências de acessibilidade (opcional)','text'],['needs','Necessidades de adaptação (opcional, separe por vírgulas)','text'],['disability','Informação sobre deficiência (opcional)','text']],
]
const companySteps = [
  [['company','Nome da empresa (opcional)','text'],['contact','Nome da pessoa responsável (opcional)','text'],['city','Cidade (opcional)','text'],['state','Estado (opcional)','text']],
  [['sector','Setor de atuação (opcional)','text'],['size','Número de pessoas na empresa (opcional)','text'],['site','Site (opcional)','text'],['mode','Modelo de trabalho (presencial, híbrido ou remoto) (opcional)','text']],
  [['practices','Práticas de acessibilidade e inclusão que já existem (opcional)','text'],['plans','O que a empresa pretende melhorar (opcional)','text']],
]
const explain = [
  ['Por que pedimos?','Para ajudar a combinar adaptações, somente se você quiser.'],
  ['Como será usado?','Em recomendações, apenas se você autorizar. Nunca para excluir você de oportunidades.'],
  ['Quem pode acessar?','Somente você. Qualquer compartilhamento com uma empresa exige uma nova autorização explícita.'],
  ['Como ocultar?','Não aparece no perfil automaticamente. Só se você marcar em Privacidade.'],
  ['Como excluir?','Em Meu perfil, abra Privacidade e escolha excluir.'],
  ['Como retirar o consentimento?','No mesmo lugar, a qualquer momento, sem perder o acesso.'],
]

const cnpjMask = (v:string) => v.replace(/\D/g,'').slice(0,14).replace(/^(\d{2})(\d)/,'$1.$2').replace(/^(\d{2})\.(\d{3})(\d)/,'$1.$2.$3').replace(/\.(\d{3})(\d)/,'.$1/$2').replace(/(\d{4})(\d)/,'$1-$2')
const input = 'min-h-12 w-full rounded-lg border border-[var(--text)] bg-[var(--surface)] px-4 font-normal'
const big = 'min-h-14 w-full rounded-full bg-[var(--tom)] px-6 text-[1.05em] font-bold text-[var(--on)] hover:brightness-110'
const inline = 'font-bold text-[var(--tom)] underline-offset-4 hover:underline'

export default function Signup({profile,finish,finishCompany,go}:{profile:Profile;finish:(p:Profile)=>void;finishCompany:(c:Company)=>void;go:(v:string)=>void}) {
  const [mode,setMode] = useState<'Cadastrar'|'Entrar'>('Cadastrar')
  const [kind,setKind] = useState<'mulher'|'empresa'>('mulher')
  const [preview,setPreview] = useState<'mulher'|'empresa'|null>(null)
  const shown = preview??kind
  const [step,setStep] = useState(0)
  const [data,setData] = useState<Record<string,string>>({})
  const [show,setShow] = useState(false)
  const [remember,setRemember] = useState(false)
  const [consent,setConsent] = useState(false)
  const [useNeeds,setUseNeeds] = useState(false)
  const [errors,setErrors] = useState<string[]>([])
  const [message,setMessage] = useState('')
  const set = (key:string,value:string) => setData({...data,[key]:value})
  function choose(next:'mulher'|'empresa') { if (next===kind) return; setKind(next); setData(d=>({email:d.email??'',password:d.password??''})); setErrors([]); setMessage(''); setConsent(false) }
  function restart(next:'Cadastrar'|'Entrar') { setMode(next); setStep(0); setErrors([]); setMessage(''); setShow(false); setData({}) }
  function next() {
    const found:string[] = []
    const company = kind==='empresa'

    // Para empresa, nada é obrigatório: pode avançar ou concluir mesmo deixando campos vazios.
    if (!company) {
      if (step===0) {
        if (!/^\S+@\S+\.\S+$/.test(data.email??'')) found.push('Escreva um e-mail no formato nome@exemplo.com.')
        if ((data.password??'').length<8) found.push('A senha precisa ter pelo menos 8 caracteres.')
      }
      if (step===1) {
        if (!data.name?.trim()) found.push('Escreva seu nome.')
        if (!data.city?.trim()||!data.state?.trim()) found.push('Informe cidade e estado.')
      }
      if (step===2&&!data.area?.trim()) found.push('Informe sua área profissional.')
      if (step===3&&data.disability?.trim()&&!consent) found.push('Para guardar a informação sobre deficiência, marque o consentimento. Ou apague o campo.')
    }

    setErrors(found); setMessage(''); if (found.length) return
    if (mode==='Entrar') {
      setData({}); setShow(false)
      if (company) {
        const name = data.company?.trim() || 'Ateliê Horizonte'
        finishCompany({
          name,
          initials: initials(name) || 'AE',
          sector: data.sector?.trim() || 'Design e comunicação',
          city: data.city?.trim() && data.state?.trim() ? `${data.city.trim()} · ${data.state.trim()}` : 'Brasília · DF',
          size: data.size?.trim() || 'Pequena',
          model: data.mode?.trim() || 'Híbrido',
          seal: 'Selo concedido',
          sealNote: 'Acesso corporativo autenticado na plataforma Acessa Elas.',
          features: ['Intérprete de Libras sob demanda', 'Leitor de tela compatível'],
          about: 'Empresa cadastrada na plataforma Acessa Elas.',
          culture: 'Ambiente colaborativo e acessível.',
          policies: 'Políticas de inclusão cadastradas pela empresa.',
          physical: 'Acesso em nível e espaços adaptados.',
          digital: 'Ferramentas digitais acessíveis.',
          adaptations: 'Adaptações conforme necessidade da profissional.',
          selection: 'Processos seletivos acessíveis.',
          experiences: [],
          verified: [],
          reviews: [],
        })
        return
      }
      setMessage('Acesso realizado com sucesso! Bem-vinda de volta.'); return
    }
    if (step<3) { setData(d=>({...d,password:''})); setShow(false); setStep(step+1); return }
    if (company) {
      const name = data.company?.trim() || 'Ateliê Horizonte'
      const practices = data.practices?.trim() ?? ''
      const plans = data.plans?.trim() ?? ''
      const cityLabel = data.city?.trim() || data.state?.trim()
        ? `${data.city?.trim() || 'Brasília'} · ${data.state?.trim() || 'DF'}`
        : 'Brasília · DF'
      const newCompany: Company = {
        name,
        initials: initials(name) || 'AE',
        sector: data.sector?.trim() || 'Design e comunicação',
        city: cityLabel,
        size: data.size?.trim() || 'Pequena',
        model: data.mode?.trim() || 'Híbrido',
        seal: consent ? 'Selo concedido' : 'Em avaliação',
        sealNote: consent
          ? 'Selo Good to Work ativo para demonstração no painel da empresa.'
          : 'Solicitação de avaliação para o selo Good to Work em andamento.',
        features: practices ? practices.split(',').map(s=>s.trim()).filter(Boolean) : ['Cadastro recente', 'Acessibilidade em configuração'],
        about: plans ? `Compromisso com inclusão: ${plans}` : 'Empresa cadastrada na plataforma Acessa Elas com foco em inclusão de mulheres e pessoas com deficiência.',
        culture: practices || 'Informações em preenchimento.',
        policies: 'Políticas de inclusão cadastradas pela empresa.',
        physical: 'Informações em preenchimento.',
        digital: 'Informações em preenchimento.',
        adaptations: practices || 'Informações em preenchimento.',
        selection: 'Informações em preenchimento.',
        experiences: [],
        verified: [],
        reviews: [],
      }
      restart('Cadastrar'); setConsent(false); finishCompany(newCompany); return
    }
    finish({...profile,name:data.name.trim(),title:data.area,city:`${data.city} · ${data.state}`,area:data.area,skills:data.skills??'',experience:data.experience??'',education:data.education??'',portfolio:data.portfolio??'',about:'',achievements:'',interests:data.preferences??'',needs:data.needs??'',useNeeds,disability:data.disability?.trim()??'',consent,showDisability:false,company:'',referrals:0,openTo:[],extra:[],photo:'',cover:''})
    restart('Cadastrar'); setConsent(false); setUseNeeds(false)
  }
  const check = (value:boolean,change:(v:boolean)=>void,label:string) => <label className="flex min-h-11 cursor-pointer items-center gap-3"><input type="checkbox" className="size-6 shrink-0 accent-[var(--tom)]" checked={value} onChange={e=>change(e.target.checked)}/>{label}</label>
  const tema = {'--tom':kind==='empresa'?'var(--blue)':'var(--rose)','--tom-soft':kind==='empresa'?'var(--blue-soft)':'var(--rose-soft)'} as CSSProperties
  return <div style={tema} className="tema-cadastro relative isolate mx-auto grid w-full max-w-3xl grid-cols-[minmax(0,1fr)] justify-items-center gap-6">
    <span aria-hidden="true" className="fundo-cadastro pointer-events-none absolute -inset-y-10 left-1/2 -z-10 w-screen -translate-x-1/2"/>
    <h1 className="text-center text-[1.8em] font-bold leading-tight md:text-[2.2em]"><span key={mode==='Entrar'?'entrar':shown} className="troca-frase inline-block">{mode==='Entrar'?(shown==='empresa'?'Entrar na área da empresa':'Entrar no Acessa Elas'):shown==='empresa'?'Cadastre sua empresa no Acessa Elas':'Cadastre-se no Acessa Elas — é grátis!'}</span></h1>
    <form noValidate className="grid w-full max-w-lg grid-cols-[minmax(0,1fr)] gap-5 rounded-xl bg-[var(--surface)] p-6 shadow-[var(--shadow)] sm:p-10" onSubmit={e=>{e.preventDefault();next()}}>
      {step===0?<>
        <fieldset className="grid gap-2"><legend className="mb-1 font-bold">{mode==='Entrar'?'Entrar como:':'Você é:'}</legend><div className="relative grid grid-cols-2 gap-2 rounded-full bg-[var(--tom-soft)] p-1" onMouseLeave={()=>setPreview(null)}>
          <span aria-hidden="true" className="seletor-tipo pointer-events-none absolute inset-y-1 left-1 w-[calc(50%-.5rem)] rounded-full bg-[var(--tom)]" style={{transform:shown==='empresa'?'translateX(calc(100% + .5rem))':'none'}}/>
          {([['mulher','Sou mulher'],['empresa','Sou empresa']] as const).map(([id,label])=><label key={id} onMouseEnter={()=>setPreview(id)} className={`texto-tipo relative flex min-h-12 cursor-pointer items-center justify-center rounded-full px-3 text-center font-bold has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--text)] ${shown===id?'text-[var(--on)]':'text-[var(--tom)]'}`}><input type="radio" name="tipo" className="sr-only" checked={kind===id} onChange={()=>choose(id)} onFocus={()=>setPreview(id)} onBlur={()=>setPreview(null)}/>{label}</label>)}
        </div></fieldset>
        {kind==='empresa'&&<label className="grid gap-2 font-bold">CNPJ da empresa (opcional)<input inputMode="numeric" autoComplete="off" placeholder="00.000.000/0000-00" maxLength={18} className={input} value={data.cnpj??''} onChange={e=>set('cnpj',cnpjMask(e.target.value))}/></label>}
        <label className="grid gap-2 font-bold">{kind==='empresa'?'E-mail corporativo (opcional)':'E-mail'}<input type="email" autoComplete="off" className={input} value={data.email??''} onChange={e=>set('email',e.target.value)}/></label>
        <div className="grid gap-2"><label htmlFor="senha" className="font-bold">{kind==='empresa'?'Senha (opcional)':'Senha (mínimo de 8 caracteres)'}</label><div className="relative"><input id="senha" type={show?'text':'password'} autoComplete="off" className={`${input} pr-28`} value={data.password??''} onChange={e=>set('password',e.target.value)}/><button type="button" className={`absolute inset-y-0 right-1 min-w-20 rounded-lg px-3 ${inline}`} aria-pressed={show} onClick={()=>setShow(!show)}>{show?'Ocultar':'Exibir'}<span className="sr-only"> senha</span></button></div></div>
        {check(remember,setRemember,'Lembrar dos meus dados')}
        {kind==='empresa'&&<p className="text-center text-[.85em] text-[var(--muted)]">O preenchimento dos campos é livre: você pode avançar direto para o painel da empresa.</p>}
        {mode==='Cadastrar'&&<p className="text-center text-[.85em] text-[var(--muted)]">Ao clicar em “Aceite e cadastre-se”, você aceita os <button type="button" className={`${inline} min-h-6`} onClick={()=>go('Termos de uso')}>Termos de uso</button> e a <button type="button" className={`${inline} min-h-6`} onClick={()=>go('Privacidade')}>Política de Privacidade</button> do Acessa Elas.</p>}
      </>:<>
        <h2 className={heading}>Etapa {step} de 3: {(kind==='empresa'?['Dados da empresa','Sobre a empresa','Inclusão']:['Seus dados','Seu perfil profissional','Acessibilidade'])[step-1]}</h2><progress aria-label="Progresso do cadastro" max={3} value={step} className="w-full accent-[var(--tom)]"/>
        {step===3&&kind==='mulher'&&<div className="grid gap-2 rounded-lg bg-[var(--tom-soft)] p-4"><h3 className="font-bold">Deficiência é um dado pessoal sensível</h3><dl className="grid gap-2">{explain.map(([q,a])=><div key={q}><dt className="font-bold">{q}</dt><dd>{a}</dd></div>)}</dl></div>}
        {(kind==='empresa'?companySteps:steps)[step-1].map(([key,label,type])=><label key={key} className="grid gap-2 font-bold">{label}<input type={type} autoComplete="off" className={input} value={data[key]??''} onChange={e=>set(key,e.target.value)}/></label>)}
        {step===3&&kind==='empresa'&&check(consent,setConsent,'Ativar selo Good to Work em destaque (opcional)')}
        {step===3&&kind==='mulher'&&<>{check(consent,setConsent,'Consinto em guardar a informação sobre deficiência no meu perfil privado')}{check(useNeeds,setUseNeeds,'Autorizo usar minhas necessidades de adaptação nas recomendações')}</>}
      </>}
      {errors.length>0&&<ul role="alert" className="list-disc pl-5 font-bold text-[var(--rose)]">{errors.map(x=><li key={x}>{x}</li>)}</ul>}
      <p role="status" className="font-bold empty:hidden">{message}</p>
      <button className={big}>{mode==='Entrar'?'Entrar':step===0?'Aceite e cadastre-se':step<3?'Continuar':'Concluir cadastro'}</button>
      {step>0&&<button type="button" className={`${button} justify-self-center`} onClick={()=>{setStep(step-1);setErrors([])}}>Voltar uma etapa</button>}
      {step===0&&<>
        {kind==='mulher'&&<>
        <div className="flex items-center gap-5"><span className="h-px flex-1 bg-[var(--line)] opacity-40"/>ou<span className="h-px flex-1 bg-[var(--line)] opacity-40"/></div>
        <button type="button" className="flex min-h-14 w-full items-center justify-center gap-3 rounded-full border border-[var(--line)] bg-[var(--surface)] px-5 font-bold hover:bg-[var(--tom-soft)]" onClick={()=>setMessage('Login com Google será disponibilizado em breve.')}><svg aria-hidden="true" viewBox="0 0 48 48" className="size-6 shrink-0"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.2 5.4-4.7 7.1l7.6 5.9c4.4-4.1 6.9-10.1 6.9-17.5z"/><path fill="#FBBC05" d="M10.5 28.7a14.5 14.5 0 0 1 0-9.4l-7.9-6.1a24 24 0 0 0 0 21.6l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/></svg><span>Continuar com o Google</span></button>
        </>}
        <p className="pt-3 text-center">{kind==='empresa'?(mode==='Entrar'?'Sua empresa ainda não está no Acessa Elas?':'Sua empresa já faz parte do Acessa Elas?'):mode==='Entrar'?'Ainda não faz parte do Acessa Elas?':'Já faz parte do Acessa Elas?'} <button type="button" className={`${inline} min-h-11 px-1`} onClick={()=>restart(mode==='Entrar'?'Cadastrar':'Entrar')}>{mode==='Entrar'?(kind==='empresa'?'Cadastre a empresa':'Cadastre-se'):'Entrar'}</button></p>
      </>}
    </form>
    <p className="text-center">Gostaria de divulgar uma vaga da sua empresa? <button type="button" className={`${inline} min-h-11 px-1`} onClick={()=>go('Empresa')}>Publicar vaga</button></p>
  </div>
}