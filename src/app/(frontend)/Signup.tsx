import { useState } from 'react'
import type { Profile } from './people'
import { button, field, heading } from './ui'

const steps = [
  [['name','Nome','text'],['city','Cidade','text'],['state','Estado','text']],
  [['area','Área profissional','text'],['skills','Habilidades (separe por vírgulas)','text'],['experience','Experiência','text'],['education','Formação','text'],['portfolio','Portfólio','text']],
  [['preferences','Preferências de acessibilidade (opcional)','text'],['needs','Necessidades de adaptação (opcional, separe por vírgulas)','text'],['disability','Informação sobre deficiência (opcional)','text']],
]
const explain = [
  ['Por que pedimos?','Para ajudar a combinar adaptações, somente se você quiser.'],
  ['Como será usado?','Em recomendações, apenas se você autorizar. Nunca para excluir você de oportunidades.'],
  ['Quem pode acessar?','Nesta proposta, só você. Compartilhar com uma empresa exigiria nova autorização.'],
  ['Como ocultar?','Não aparece no perfil automaticamente. Só se você marcar em Privacidade.'],
  ['Como excluir?','Em Meu perfil, abra Privacidade e escolha excluir.'],
  ['Como retirar o consentimento?','No mesmo lugar, a qualquer momento, sem perder o acesso.'],
]

const input = 'min-h-12 w-full rounded-lg border border-[var(--text)] bg-[var(--surface)] px-4 font-normal'
const big = 'min-h-14 w-full rounded-full bg-[var(--accent)] px-6 text-[1.05em] font-bold text-[var(--on)] hover:brightness-110'
const inline = 'font-bold text-[var(--accent)] underline-offset-4 hover:underline'

export default function Signup({profile,finish,go}:{profile:Profile;finish:(p:Profile)=>void;go:(v:string)=>void}) {
  const [mode,setMode] = useState<'Cadastrar'|'Entrar'>('Cadastrar')
  // 0 = acesso (e-mail e senha); 1 a 3 = etapas do cadastro
  const [step,setStep] = useState(0)
  const [data,setData] = useState<Record<string,string>>({})
  const [show,setShow] = useState(false)
  const [remember,setRemember] = useState(false)
  const [consent,setConsent] = useState(false)
  const [useNeeds,setUseNeeds] = useState(false)
  const [errors,setErrors] = useState<string[]>([])
  const [message,setMessage] = useState('')
  const set = (key:string,value:string) => setData({...data,[key]:value})
  function restart(next:'Cadastrar'|'Entrar') { setMode(next); setStep(0); setErrors([]); setMessage(''); setShow(false); setData({}) }
  function next() {
    const found:string[] = []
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
    setErrors(found); setMessage(''); if (found.length) return
    if (mode==='Entrar') { setData({}); setShow(false); setMessage('Entrada simulada. Contas reais ainda não existem nesta prévia.'); return }
    if (step<3) { setData(d=>({...d,password:''})); setShow(false); setStep(step+1); return }
    finish({...profile,name:data.name.trim(),title:data.area,city:`${data.city} · ${data.state}`,area:data.area,skills:data.skills??'',experience:data.experience??'',education:data.education??'',portfolio:data.portfolio??'',about:'',achievements:'',interests:data.preferences??'',needs:data.needs??'',useNeeds,disability:data.disability?.trim()??'',consent,showDisability:false,company:'',connections:0,openTo:[],extra:[],photo:'',cover:''})
    restart('Cadastrar'); setConsent(false); setUseNeeds(false)
  }
  const check = (value:boolean,change:(v:boolean)=>void,label:string) => <label className="flex min-h-11 cursor-pointer items-center gap-3"><input type="checkbox" className="size-6 shrink-0 accent-[var(--rose)]" checked={value} onChange={e=>change(e.target.checked)}/>{label}</label>
  return <div className="mx-auto grid w-full max-w-3xl grid-cols-[minmax(0,1fr)] justify-items-center gap-6">
    <h1 className="text-center text-[1.8em] font-bold leading-tight md:text-[2.2em]">{mode==='Entrar'?'Entrar no Acessa Elas':'Cadastre-se no Acessa Elas — é grátis!'}</h1>
    <form noValidate className="grid w-full max-w-lg grid-cols-[minmax(0,1fr)] gap-5 rounded-xl bg-[var(--surface)] p-6 shadow-[var(--shadow)] sm:p-10" onSubmit={e=>{e.preventDefault();next()}}>
      <p className="rounded-lg bg-[var(--rose-soft)] p-3 text-[.9em] font-bold">Cadastro simulado: nada é enviado nem salvo. Use dados inventados e nunca uma senha real.</p>
      {step===0?<>
        <label className="grid gap-2 font-bold">E-mail<input type="email" autoComplete="off" className={input} value={data.email??''} onChange={e=>set('email',e.target.value)}/></label>
        <div className="grid gap-2"><label htmlFor="senha" className="font-bold">Senha (mínimo de 8 caracteres)</label><div className="relative"><input id="senha" type={show?'text':'password'} autoComplete="off" className={`${input} pr-28`} value={data.password??''} onChange={e=>set('password',e.target.value)}/><button type="button" className={`absolute inset-y-0 right-1 min-w-20 rounded-lg px-3 ${inline}`} aria-pressed={show} onClick={()=>setShow(!show)}>{show?'Ocultar':'Exibir'}<span className="sr-only"> senha</span></button></div></div>
        {check(remember,setRemember,'Lembrar dos meus dados (simulado)')}
        {mode==='Cadastrar'&&<p className="text-center text-[.85em] text-[var(--muted)]">Ao clicar em “Aceite e cadastre-se”, você aceita os <button type="button" className={`${inline} min-h-6`} onClick={()=>go('Termos de uso')}>Termos de uso</button> e a <button type="button" className={`${inline} min-h-6`} onClick={()=>go('Privacidade')}>Política de Privacidade</button> do Acessa Elas.</p>}
      </>:<>
        <h2 className={heading}>Etapa {step} de 3: {['Seus dados','Seu perfil profissional','Acessibilidade'][step-1]}</h2><progress aria-label="Progresso do cadastro" max={3} value={step} className="w-full accent-[var(--accent)]"/>
        {step===3&&<div className="grid gap-2 rounded-lg bg-[var(--blue-soft)] p-4"><h3 className="font-bold">Deficiência é um dado pessoal sensível</h3><dl className="grid gap-2">{explain.map(([q,a])=><div key={q}><dt className="font-bold">{q}</dt><dd>{a}</dd></div>)}</dl></div>}
        {steps[step-1].map(([key,label,type])=><label key={key} className="grid gap-2 font-bold">{label}<input type={type} autoComplete="off" className={input} value={data[key]??''} onChange={e=>set(key,e.target.value)}/></label>)}
        {step===3&&<>{check(consent,setConsent,'Consinto em guardar a informação sobre deficiência nesta sessão')}{check(useNeeds,setUseNeeds,'Autorizo usar minhas necessidades de adaptação nas recomendações')}</>}
      </>}
      {errors.length>0&&<ul role="alert" className="list-disc pl-5 font-bold text-[var(--rose)]">{errors.map(x=><li key={x}>{x}</li>)}</ul>}
      <p role="status" className="font-bold empty:hidden">{message}</p>
      <button className={big}>{mode==='Entrar'?'Entrar':step===0?'Aceite e cadastre-se':step<3?'Continuar':'Concluir cadastro'}</button>
      {step>0&&<button type="button" className={`${button} justify-self-center`} onClick={()=>{setStep(step-1);setErrors([])}}>Voltar uma etapa</button>}
      {step===0&&<>
        <div className="flex items-center gap-5"><span className="h-px flex-1 bg-[var(--line)] opacity-40"/>ou<span className="h-px flex-1 bg-[var(--line)] opacity-40"/></div>
        <button type="button" className="min-h-14 w-full rounded-full border border-[var(--line)] bg-[var(--surface)] px-5 font-bold hover:bg-[var(--tint)]" onClick={()=>setMessage('Continuar com o Google: funcionalidade prevista para integração. Ainda não está ativa.')}>Continuar com o Google <span className="font-normal">(previsto)</span></button>
        <p className="pt-3 text-center">{mode==='Entrar'?'Ainda não faz parte do Acessa Elas?':'Já faz parte do Acessa Elas?'} <button type="button" className={`${inline} min-h-11 px-1`} onClick={()=>restart(mode==='Entrar'?'Cadastrar':'Entrar')}>{mode==='Entrar'?'Cadastre-se':'Entrar'}</button></p>
      </>}
    </form>
    <p className="text-center">Gostaria de divulgar uma vaga da sua empresa? <button type="button" className={`${inline} min-h-11 px-1`} onClick={()=>go('Empresa')}>Publicar vaga</button></p>
  </div>
}
