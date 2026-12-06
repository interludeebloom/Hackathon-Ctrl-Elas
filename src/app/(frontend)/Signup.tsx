import { useState } from 'react'
import type { Profile } from './people'
import { box, button, field, heading, notice, primary } from './ui'

const steps = [
  [['name','Nome','text'],['email','E-mail','email'],['password','Senha (mínimo de 8 caracteres)','password'],['city','Cidade','text'],['state','Estado','text']],
  [['area','Área profissional','text'],['skills','Habilidades (separe por vírgulas)','text'],['experience','Experiência','text'],['education','Formação','text'],['portfolio','Portfólio','text']],
  [['preferences','Preferências de acessibilidade (opcional)','text'],['needs','Necessidades de adaptação (opcional, separe por vírgulas)','text'],['disability','Informação sobre deficiência (opcional)','text']],
]
const explain = [
  ['Por que pedimos?','Para ajudar a combinar adaptações, somente se você quiser.'],
  ['Como será usado?','Em recomendações, apenas se você autorizar. Nunca para excluir você de oportunidades.'],
  ['Quem pode acessar?','Nesta proposta, só você. Compartilhar com uma empresa exigiria nova autorização.'],
  ['Como ocultar?','Não aparece no perfil público. Você não precisa preencher.'],
  ['Como excluir?','Em Meu perfil, abra Privacidade e escolha excluir.'],
  ['Como retirar o consentimento?','No mesmo lugar, a qualquer momento, sem perder o acesso.'],
]

export default function Signup({profile,finish}:{profile:Profile;finish:(p:Profile)=>void}) {
  const [mode,setMode] = useState('Cadastrar')
  const [step,setStep] = useState(0)
  const [data,setData] = useState<Record<string,string>>({})
  const [consent,setConsent] = useState(false)
  const [useNeeds,setUseNeeds] = useState(false)
  const [errors,setErrors] = useState<string[]>([])
  const [message,setMessage] = useState('')
  function next() {
    const found:string[] = []
    if (mode==='Entrar'||step===0) {
      if (mode==='Cadastrar'&&!data.name?.trim()) found.push('Escreva seu nome.')
      if (!/^\S+@\S+\.\S+$/.test(data.email??'')) found.push('Escreva um e-mail no formato nome@exemplo.com.')
      if ((data.password??'').length<8) found.push('A senha precisa ter pelo menos 8 caracteres.')
      if (mode==='Cadastrar'&&(!data.city?.trim()||!data.state?.trim())) found.push('Informe cidade e estado.')
    }
    if (mode==='Cadastrar'&&step===1&&!data.area?.trim()) found.push('Informe sua área profissional.')
    if (mode==='Cadastrar'&&step===2&&data.disability?.trim()&&!consent) found.push('Para guardar a informação sobre deficiência, marque o consentimento. Ou apague o campo.')
    setErrors(found); if (found.length) return
    if (mode==='Entrar') { setData({}); setMessage('Entrada simulada. Contas reais ainda não existem nesta prévia.'); return }
    if (step<2) { setData(d=>({...d,password:''})); setStep(step+1); return }
    finish({...profile,name:data.name.trim(),title:data.area,city:`${data.city} · ${data.state}`,area:data.area,skills:data.skills??'',experience:data.experience??'',education:data.education??'',portfolio:data.portfolio??'',about:'',achievements:'',interests:data.preferences??'',needs:data.needs??'',useNeeds,disability:data.disability?.trim()??'',consent,photo:'',cover:''})
  }
  return <div className="grid max-w-2xl gap-5">
    <p className={notice}>Cadastro simulado: nada é enviado nem salvo. Use dados inventados e nunca uma senha real.</p>
    <div className="flex gap-2">{['Cadastrar','Entrar'].map(m=><button key={m} className={`${button} ${mode===m?'!bg-[var(--blue-soft)] underline underline-offset-4':''}`} aria-pressed={mode===m} onClick={()=>{setMode(m);setStep(0);setErrors([]);setMessage('')}}>{m}</button>)}</div>
    <form noValidate className={`${box} grid gap-4`} onSubmit={e=>{e.preventDefault();next()}}>
      {mode==='Cadastrar'&&<><h2 className={heading}>Etapa {step+1} de 3: {['Seus dados','Seu perfil profissional','Acessibilidade'][step]}</h2><progress aria-label="Progresso do cadastro" max={3} value={step+1} className="w-full"/></>}
      {step===2&&<div className="grid gap-2 rounded-xl bg-[var(--blue-soft)] p-4"><h3 className="font-bold">Deficiência é um dado pessoal sensível</h3><dl className="grid gap-2">{explain.map(([q,a])=><div key={q}><dt className="font-bold">{q}</dt><dd>{a}</dd></div>)}</dl></div>}
      {(mode==='Entrar'?steps[0].slice(1,3):steps[step]).map(([key,label,type])=><label key={key} className="grid gap-1 font-bold">{label}<input type={type} autoComplete="off" className={field} value={data[key]??''} onChange={e=>setData({...data,[key]:e.target.value})}/></label>)}
      {mode==='Cadastrar'&&step===2&&<>{([[consent,setConsent,'Consinto em guardar a informação sobre deficiência nesta sessão'],[useNeeds,setUseNeeds,'Autorizo usar minhas necessidades de adaptação nas recomendações']] as const).map(([value,set,label])=><label key={label} className="flex min-h-11 cursor-pointer items-center gap-2"><input type="checkbox" className="size-5 shrink-0" checked={value} onChange={e=>set(e.target.checked)}/>{label}</label>)}</>}
      {errors.length>0&&<ul role="alert" className="list-disc pl-5 font-bold text-[var(--rose)]">{errors.map(x=><li key={x}>{x}</li>)}</ul>}
      <p role="status" className="font-bold empty:hidden">{message}</p>
      <div className="flex gap-2">{mode==='Cadastrar'&&step>0&&<button type="button" className={button} onClick={()=>{setStep(step-1);setErrors([])}}>Voltar uma etapa</button>}<button className={primary}>{mode==='Entrar'?'Entrar':step<2?'Continuar':'Concluir cadastro'}</button></div>
    </form>
  </div>
}
