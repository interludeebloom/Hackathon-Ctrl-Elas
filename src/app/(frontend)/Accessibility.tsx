'use client'
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'

type Settings = Record<string, number>
const COLORS = ['#000000','#243247','#315f86','#0b5394','#87445f','#8b1e3f','#4a235a','#14532d','#7c2d12','#f7f8fa','#ffffff','#ffeb66']
const COLOR_NAMES = ['Preto','Azul noite','Azul profissional','Azul forte','Rosa fechado','Vinho','Roxo','Verde escuro','Marrom','Cinza claro','Branco','Amarelo']

const profiles: [string,string,string,Settings][] = [
  ['👁️','Usuário cego (leitor de tela)','Ativa a navegação por teclado, mostra textos alternativos e habilita atalhos: Alt+Shift+1 conteúdo, 2 menu, 3 acessibilidade.',{keyboard:1,altText:1,shortcuts:1}],
  ['🔍','Baixa visão','Sublinha links e títulos, formata fontes, amplia texto, mostra textos alternativos, aplica zoom, alta saturação e cursor branco.',{links:1,titles:1,font:1,size:30,altText:1,zoom:1,highSat:1,cursor:2}],
  ['✋','Distúrbio de habilidades motoras','Ativa a navegação por teclado.',{keyboard:1}],
  ['🎨','Daltonismo','Ativa o modo daltonismo e destaca estados com sublinhado e contorno, sem depender só da cor.',{daltonism:1,cues:1}],
  ['⚡','Epilepsia','Diminui a saturação, formata fontes, bloqueia animações e desativa os sons do site.',{lowSat:1,font:1,still:1,mute:1}],
  ['🎯','TDAH','Formata fontes, bloqueia animações e ativa a máscara e o guia de leitura.',{font:1,still:1,mask:1,guide:1}],
  ['🔤','Dislexia','Usa fonte para dislexia, bloqueia animações e sublinha links e títulos.',{dyslexia:1,still:1,links:1,titles:1}],
  ['🦻','Deficiência auditiva','Desativa os sons do site e exibe as opções de acessibilidade em Libras.',{libras:1,mute:1}],
  ['🌀','Sensibilidade a movimentos','Bloqueia animações e rolagem suave.',{still:1}],
]
// [chave, ícone, nome, níveis]
type Card = [string,string,string,number]
const textCards: Card[] = [['font','🅰️','Formatar fontes',4],['upper','🔠','Fonte maiúscula',1],['dyslexia','🔤','Fonte para dislexia',3],['titles','📌','Sublinhar títulos',1],['width','↔️','Largura dos blocos de texto',3],['align','📐','Alinhamento',4],['paragraph','¶','Espaçamento entre parágrafos',3],['word','␣','Espaçamento entre palavras',3],['reading','📖','Modo de leitura',2]]
const colorCards: Card[] = [['dark','🌙','Alto contraste escuro',1],['light','☀️','Alto contraste claro',1],['boost','◐','Modo de contraste',1],['mono','⚫','Monocromático',1],['highSat','🌈','Alta saturação',1],['lowSat','🌫️','Baixa saturação',1],['invert','🔄','Inverter cores',1],['daltonism','🎨','Modo daltonismo',3]]
const navCards: Card[] = [['keyboard','⌨️','Navegação pelo teclado',1],['smart','🧭','Navegação inteligente',1],['cursor','🖱️','Cursores',4],['zoom','🔎','Zoom no conteúdo',3],['virtual','🎹','Teclado virtual',1],['voice','🎙️','Falar e preencher',1],['reading','📖','Modo de leitura',2],['focus','🔲','Foco visível',1]]
const contentCards: Card[] = [['reading','📖','Modo de leitura',2],['links','🔗','Destaque de links',1],['simple','🧹','Simplificação visual',1],['line2','↕️','Ajuste de espaçamento',1],['organize','🗂️','Organização em uma coluna',1],['guide','📏','Guia de leitura',1],['mask','🎞️','Máscara de leitura',1],['altText','🖼️','Texto alternativo',1],['still','⏸️','Bloquear animações',1]]
// Ajustes que não podem valer ao mesmo tempo
const exclusive = [['dark','light'],['highSat','lowSat','mono']]

const control = 'min-h-11 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2 font-bold transition-colors hover:bg-[var(--blue-soft)]'

export function Human(){return <svg aria-hidden="true" viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="4" r="2" fill="currentColor"/><path d="m4 8 8 2 8-2m-8 2v5m0 0-4 6m4-6 4 6"/></svg>}
const Hands = () => <svg aria-hidden="true" viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M8 13V5a1.5 1.5 0 0 1 3 0v6m0-1V3.5a1.5 1.5 0 0 1 3 0V11m0-5.5a1.5 1.5 0 0 1 3 0V14c0 5-3 7-6 7s-5-2-7-6l-1-2c0-2 2-2 3-.5l2 2.5"/></svg>
const Face = () => <svg aria-hidden="true" viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><path d="M3 8V5a2 2 0 0 1 2-2h3m8 0h3a2 2 0 0 1 2 2v3m0 8v3a2 2 0 0 1-2 2h-3m-8 0H5a2 2 0 0 1-2-2v-3M9 9.5v.5m6-.5v.5M8.5 15c2 2 5 2 7 0"/></svg>

function merge(manual:Settings, active:string[]) {
  const all:Settings = {...manual}
  profiles.filter(p=>active.includes(p[1])).forEach(([,,,s])=>Object.entries(s).forEach(([k,v])=>{all[k]=Math.max(all[k]??0,v)}))
  return all
}

const female = /luciana|francisca|maria|fernanda|joana|catarina|raquel|vit[oó]ria|camila|thalita|helo[ií]sa|let[ií]cia|female|feminin|google portugu[eê]s/i

type Recognition = { lang:string; start():void; stop():void; onresult:(e:{results:{0:{0:{transcript:string}}}})=>void; onerror:()=>void; onend:()=>void }
type Editable = HTMLInputElement|HTMLTextAreaElement

function write(el:Editable, value:string) {
  const proto = el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype
  Object.getOwnPropertyDescriptor(proto,'value')!.set!.call(el,value)
  el.dispatchEvent(new Event('input',{bubbles:true}))
}

export default function Accessibility({view,onStyle}:{view:string;onStyle:(s:{attrs:string;vars:Record<string,string>;filter:string;zoom:number})=>void}) {
  const dialog=useRef<HTMLDialogElement>(null)
  const target=useRef<Editable|null>(null)
  const [manual,setManual]=useState<Settings>({})
  const [active,setActive]=useState<string[]>([])
  const [colors,setColors]=useState<Record<string,string>>({})
  const [wide,setWide]=useState(false)
  const [tab,setTab]=useState('Navegação')
  const [info,setInfo]=useState('')
  const [notice,setNotice]=useState('')
  const [help,setHelp]=useState(false)
  const [volume,setVolume]=useState(100)
  const [voices,setVoices]=useState<SpeechSynthesisVoice[]>([])
  const [voiceName,setVoiceName]=useState('')
  const [reading,setReading]=useState<'off'|'on'|'paused'>('off')
  const [listening,setListening]=useState(false)
  const [headings,setHeadings]=useState<string[]>([])
  const s=useMemo(()=>merge(manual,active),[manual,active])
  const on=(k:string)=>!!s[k]

  const stop=useCallback(()=>{if('speechSynthesis' in window)window.speechSynthesis.cancel();setReading('off')},[])
  useEffect(()=>{stop()},[view,stop])
  useEffect(()=>{if(s.mute)stop()},[s.mute,stop])

  useEffect(()=>{
    if(!('speechSynthesis' in window))return
    const load=()=>setVoices(window.speechSynthesis.getVoices().filter(v=>v.lang.toLowerCase().startsWith('pt')))
    load();window.speechSynthesis.addEventListener('voiceschanged',load)
    return()=>{window.speechSynthesis.removeEventListener('voiceschanged',load);window.speechSynthesis.cancel()}
  },[])
  const females=voices.filter(v=>female.test(v.name))
  const voice=voices.find(v=>v.name===voiceName)??females.find(v=>v.lang==='pt-BR')??females[0]

  useEffect(()=>{
    const keys=Object.keys(s).filter(k=>s[k]).map(k=>`${k} ${k}-${s[k]}`).join(' ')
    const vars:Record<string,string>={'--line-extra':`${(s.line??0)/100}`,'--letter-extra':`${(s.letter??0)/500}em`}
    if(colors.text){vars['--text']=colors.text;vars['--muted']=colors.text}
    if(colors.bg){vars['--bg']=colors.bg;vars['--surface']=colors.bg}
    if(colors.title)vars['--title']=colors.title
    const filter=[s.mono&&'grayscale(1)',s.highSat&&'saturate(1.7)',s.lowSat&&'saturate(.4)',s.boost&&'contrast(1.3)',s.invert&&'invert(1) hue-rotate(180deg)',s.daltonism&&`url(#dalton-${s.daltonism})`].filter(Boolean).join(' ')
    onStyle({attrs:[keys,colors.title?'title-color':''].join(' '),vars,filter,zoom:[1,1.1,1.25,1.5][s.zoom??0]})
    document.documentElement.style.fontSize=s.size?`${100+s.size*.75}%`:''
    document.documentElement.style.scrollBehavior=s.still?'auto':''
  },[s,colors,onStyle])

  useEffect(()=>{
    document.querySelectorAll('img').forEach(img=>{if(s.altText&&img.alt)img.title=img.alt;else img.removeAttribute('title')})
    if(s.smart)setHeadings([...document.querySelectorAll<HTMLElement>('main h1, main h2')].filter(h=>h.offsetParent).map(h=>h.innerText))
  },[s.altText,s.smart,view])

  useEffect(()=>{
    const move=(e:PointerEvent)=>document.documentElement.style.setProperty('--guide-y',`${e.clientY}px`)
    const remember=(e:FocusEvent)=>{const el=e.target as HTMLElement;if(el instanceof HTMLTextAreaElement||(el instanceof HTMLInputElement&&['text','search','email',''].includes(el.type)))target.current=el}
    const keys=(e:KeyboardEvent)=>{
      if(!s.shortcuts||!e.altKey||!e.shiftKey)return
      if(e.code==='Digit1'){e.preventDefault();document.getElementById('conteudo')?.focus()}
      if(e.code==='Digit2'){e.preventDefault();document.getElementById('menu')?.focus()}
      if(e.code==='Digit3'){e.preventDefault();dialog.current?.showModal()}
    }
    window.addEventListener('pointermove',move);window.addEventListener('focusin',remember);window.addEventListener('keydown',keys)
    return()=>{window.removeEventListener('pointermove',move);window.removeEventListener('focusin',remember);window.removeEventListener('keydown',keys)}
  },[s.shortcuts])

  function setValue(key:string,value:number){
    setManual(current=>{const next={...current,[key]:value};if(value)exclusive.filter(g=>g.includes(key)).forEach(g=>g.forEach(k=>{if(k!==key)next[k]=0}));return next})
  }
  function cycle(key:string,levels:number){
    const next=((s[key]??0)+1)%(levels+1)
    if(next===0&&merge({},active)[key]){setNotice('Este ajuste vem de um perfil ligado. Desligue o perfil para removê-lo.');return}
    setValue(key,next);setNotice('')
    if(next&&(key==='virtual'||key==='voice'||key==='smart'))dialog.current?.close()
  }
  function toggleProfile(name:string){
    const enable=!active.includes(name)
    setActive(enable?[...active,name]:active.filter(x=>x!==name))
    if(enable&&name==='Deficiência auditiva')setNotice('Os sons do site foram desativados. O recurso de tradução em Libras será ativado em breve.')
  }
  function planned(name:string){setNotice(`${name}: recurso disponível em breve.`);if(!dialog.current?.open)dialog.current?.showModal()}
  function reset(){setManual({});setActive([]);setColors({});setVolume(100);setVoiceName('');setNotice('Configurações restauradas.');stop()}
  function read(){
    if(!('speechSynthesis' in window)){setNotice('Este navegador não oferece leitura em voz alta.');return}
    if(s.mute){setNotice('Os sons estão desativados. Ative os sons para ouvir a página.');return}
    window.speechSynthesis.cancel()
    const text=document.getElementById('conteudo')?.innerText??''
    const parts=text.split(/\n+/).filter(p=>p.trim())
    parts.forEach((p,i)=>{const u=new SpeechSynthesisUtterance(p);u.lang='pt-BR';if(voice)u.voice=voice;u.volume=volume/100;u.pitch=1.05;if(i===parts.length-1)u.onend=()=>setReading('off');window.speechSynthesis.speak(u)})
    setReading('on')
  }
  function pause(){window.speechSynthesis?.pause();setReading('paused')}
  function resume(){window.speechSynthesis?.resume();setReading('on')}
  function dictate(){
    const w=window as unknown as {SpeechRecognition?:new()=>Recognition;webkitSpeechRecognition?:new()=>Recognition}
    const Speech=w.SpeechRecognition??w.webkitSpeechRecognition
    const el=target.current
    if(!Speech){setNotice('Este navegador não oferece reconhecimento de voz.');return}
    if(!el?.isConnected){setNotice('Primeiro, clique no campo de texto que você quer preencher.');return}
    const r=new Speech();r.lang='pt-BR'
    r.onresult=e=>write(el,`${el.value} ${e.results[0][0].transcript}`.trim())
    r.onerror=()=>setNotice('Não consegui ouvir. Confira a permissão do microfone.')
    r.onend=()=>setListening(false)
    try{r.start();setListening(true);setNotice('')}catch{setNotice('Não foi possível iniciar o microfone.')}
  }
  function type(key:string){
    const el=target.current
    if(!el?.isConnected){setNotice('Primeiro, clique no campo de texto que você quer preencher.');return}
    write(el,key==='⌫'?el.value.slice(0,-1):el.value+key);setNotice('')
  }
  function jump(id:string){dialog.current?.close();requestAnimationFrame(()=>document.getElementById(id)?.focus())}
  function jumpHeading(text:string){const h=[...document.querySelectorAll<HTMLElement>('main h1, main h2')].find(x=>x.innerText===text);if(h){h.tabIndex=-1;h.focus();h.scrollIntoView({block:'center'})}}

  const grid=(cards:Card[],extra?:ReactNode)=><div className={`grid grid-cols-2 gap-2 ${wide?'lg:grid-cols-4':'sm:grid-cols-3'}`}>{extra}{cards.map(([key,icon,name,levels])=>{const level=s[key]??0;return <button key={key} className={`${control} grid content-start justify-items-center gap-1 !px-2 text-center text-[.9em] leading-tight ${level?'!border-[var(--accent)] !bg-[var(--accent)] !text-[var(--on)]':''}`} aria-pressed={!!level} onClick={()=>cycle(key,levels)}><span aria-hidden="true" className="text-[1.35em]">{icon}</span><span>{name}</span><span className={level?'text-[.85em] font-normal':'sr-only'}>{level?(levels>1?`Nível ${level} de ${levels}`:'Ligado'):'Desligado'}</span>{levels>1&&level>0&&<span aria-hidden="true" className="flex w-full gap-1">{Array.from({length:levels},(_,i)=><span key={i} className={`h-1.5 flex-1 rounded ${i<level?'bg-[var(--on)]':'bg-[var(--on)]/35'}`}/>)}</span>}</button>})}</div>
  const slider=(key:string,name:string)=>{const v=s[key]??0;return <div className="grid gap-1"><label htmlFor={`slider-${key}`} className="font-bold">{name}: {v}%</label><div className="flex items-center gap-2"><button className={control} aria-label={`Diminuir ${name}`} onClick={()=>setValue(key,Math.max(0,v-10))}>−</button><input id={`slider-${key}`} type="range" min={0} max={100} step={10} value={v} className="min-h-11 flex-1 accent-[var(--accent)]" onChange={e=>setValue(key,Number(e.target.value))}/><button className={control} aria-label={`Aumentar ${name}`} onClick={()=>setValue(key,Math.min(100,v+10))}>+</button></div></div>}
  const palette=(key:string,name:string)=><fieldset className="grid gap-2"><legend className="mb-1 font-bold">{name}</legend><div className="flex flex-wrap gap-1">{COLORS.map((c,i)=><button key={c} className={`size-11 rounded-full border-2 border-[var(--line)] ${colors[key]===c?'outline outline-4 outline-offset-1 outline-[var(--accent)]':''}`} style={{background:c}} aria-label={`${name}: ${COLOR_NAMES[i]}`} aria-pressed={colors[key]===c} onClick={()=>setColors({...colors,[key]:c})}/>)}<button className={control} onClick={()=>setColors(current=>{const next={...current};delete next[key];return next})}>Padrão</button></div></fieldset>
  const section=(title:string,children:ReactNode)=><details name="secao-acessibilidade" className="group overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--surface)]"><summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 bg-[var(--blue-soft)] px-3 py-3 font-bold text-[var(--blue)] [&::-webkit-details-marker]:hidden">{title}<span aria-hidden="true" className="text-[.8em] transition-transform group-open:rotate-180">▼</span></summary><div className="grid gap-3 p-3">{children}</div></details>
  const player=<div className="flex flex-wrap gap-2"><button className={control} onClick={read}>▶️ Ler em voz alta</button><button className={control} onClick={pause} disabled={reading!=='on'}>⏸️ Pausar leitura</button><button className={control} onClick={resume} disabled={reading!=='paused'}>⏯️ Continuar leitura</button><button className={control} onClick={stop} disabled={reading==='off'}>⏹️ Parar leitura</button></div>

  return <>
    <svg aria-hidden="true" width="0" height="0" className="absolute">{[['1','1 0 0 0 0  .5 .5 0 0 0  .5 0 .5 0 0  0 0 0 1 0'],['2','.6 .4 0 0 0  0 1 0 0 0  0 .5 .5 0 0  0 0 0 1 0'],['3','1 0 0 0 0  0 .6 .4 0 0  0 0 1 0 0  0 0 0 1 0']].map(([id,m])=><filter key={id} id={`dalton-${id}`}><feColorMatrix type="matrix" values={m}/></filter>)}</svg>
    <div role="group" aria-label="Atalhos de acessibilidade" className="fixed inset-x-0 bottom-0 z-20 flex justify-center gap-4 border-t border-[var(--line)] bg-[var(--bg)] py-2 md:inset-x-auto md:bottom-auto md:right-3 md:top-1/2 md:grid md:-translate-y-1/2 md:gap-2 md:border-0 md:bg-transparent md:py-0">
      {([['Abrir painel de acessibilidade',<Human key="h"/>,()=>{setNotice('');dialog.current?.showModal()}],['Libras',<Hands key="l"/>,()=>planned('Libras')],['Navegação por face',<Face key="f"/>,()=>planned('Navegação por face')]] as const).map(([label,icon,act])=><button key={label} className={`grid size-11 place-items-center rounded-full border-2 border-white text-white shadow-lg md:size-14 bg-[#87445f]`} aria-label={label} title={label} aria-haspopup="dialog" onClick={act}>{icon}</button>)}
    </div>
    {!!s.guide&&<div aria-hidden="true" className="pointer-events-none fixed inset-x-0 z-10 border-b-4 border-[var(--accent)]" style={{top:'var(--guide-y, 50%)'}}/>}
    {!!s.mask&&<><div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-10 bg-black/65" style={{height:'calc(var(--guide-y, 50vh) - 70px)'}}/><div aria-hidden="true" className="pointer-events-none fixed inset-x-0 bottom-0 z-10 bg-black/65" style={{top:'calc(var(--guide-y, 50vh) + 70px)'}}/></>}

    {(on('virtual')||on('voice')||on('smart')||reading!=='off')&&<div role="region" aria-label="Ferramentas ativas" className="fixed bottom-20 left-2 right-2 z-20 md:bottom-3 grid max-h-[45dvh] max-w-2xl gap-2 overflow-auto rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-3 shadow-2xl md:right-24">
      {reading!=='off'&&player}
      {on('smart')&&<nav aria-label="Navegação inteligente" className="flex flex-wrap gap-2"><button className={control} onClick={()=>jump('menu')}>Menu</button><button className={control} onClick={()=>jump('conteudo')}>Conteúdo</button>{headings.map((h,i)=><button key={i} className={control} onClick={()=>jumpHeading(h)}>{h}</button>)}<button className={control} onClick={()=>cycle('smart',1)}>Fechar navegação</button></nav>}
      {on('voice')&&<div className="grid gap-1"><div className="flex flex-wrap gap-2"><button className={control} onMouseDown={e=>e.preventDefault()} onClick={dictate} disabled={listening}>🎙️ {listening?'Ouvindo…':'Falar no campo selecionado'}</button><button className={control} onClick={()=>cycle('voice',1)}>Fechar voz</button></div><p className="text-[.85em]">Clique em um campo e depois fale. O navegador pode enviar o áudio a um serviço dele para transcrever.</p></div>}
      {on('virtual')&&<div className="grid gap-1">{['1234567890','qwertyuiop','asdfghjklç','zxcvbnm,.?','áàâãéêíóôõú'].map(row=><div key={row} className="flex flex-wrap gap-1">{[...row].map(k=><button key={k} className={`${control} min-w-11 flex-1`} onMouseDown={e=>e.preventDefault()} onClick={()=>type(k)}>{k}</button>)}</div>)}<div className="flex flex-wrap gap-1"><button className={`${control} flex-1`} onMouseDown={e=>e.preventDefault()} onClick={()=>type(' ')}>Espaço</button><button className={control} aria-label="Apagar" onMouseDown={e=>e.preventDefault()} onClick={()=>type('⌫')}>⌫</button><button className={control} onClick={()=>cycle('virtual',1)}>Fechar teclado</button></div></div>}
      {notice&&<p role="status" className="font-bold">{notice}</p>}
    </div>}

    <dialog ref={dialog} aria-labelledby="access-title" className={`fixed inset-y-0 left-auto right-0 m-0 h-dvh max-h-none w-full ${wide?'max-w-4xl':'max-w-md'} overflow-auto border-l border-[var(--line)] bg-[var(--bg)] text-[var(--text)] shadow-2xl backdrop:bg-black/55`}>
      <header className="sticky top-0 z-10 flex items-center gap-2 bg-[#315f86] px-4 py-3 text-white"><h2 id="access-title" className="mr-auto flex min-w-0 items-center gap-2 text-[1.15em] font-bold"><Human/> Acessibilidade</h2><button className="min-h-11 rounded-xl border border-white px-3 text-[.9em] font-bold hover:bg-white/15" aria-pressed={wide} onClick={()=>setWide(!wide)}>{wide?'Reduzir':'Expandir'}</button><button autoFocus className="min-h-11 rounded-xl bg-white px-4 text-[.9em] font-bold text-[#315f86]" onClick={()=>dialog.current?.close()}>Fechar</button></header>
      <div className="grid gap-3 p-4">
        <div className="flex items-center justify-between gap-2"><label className="flex min-w-0 items-center gap-2 font-bold"><span className="sr-only">Alterar idioma</span><select aria-label="Idioma" className={`${control} min-w-0`} defaultValue="pt"><option value="pt">🇧🇷 Português (Brasil)</option><option disabled>🇺🇸 English (em breve)</option><option disabled>🇪🇸 Español (em breve)</option></select></label><button className={`${control} shrink-0 !text-[var(--blue)]`} onClick={reset}>↺ Restaurar</button></div>
        <p role="status" className="font-bold empty:hidden">{notice}</p>
        <p className="text-[.9em] text-[var(--muted)]">Escolha só o que ajudar você. Cada pessoa tem necessidades diferentes.</p>
        {section('Perfis de acessibilidade',profiles.map(([icon,name,desc])=><div key={name} className="grid gap-2 border-t border-[var(--soft)] pt-2"><div className="flex items-center gap-2"><span aria-hidden="true" className="text-[1.4em]">{icon}</span><span className="flex-1 font-bold">{name}</span><button className={`${control} size-11 !rounded-full !p-0`} aria-label={`Informações sobre ${name}`} aria-expanded={info===name} onClick={()=>setInfo(info===name?'':name)}>i</button><button role="switch" aria-checked={active.includes(name)} aria-label={name} className="flex h-11 w-16 shrink-0 items-center" onClick={()=>toggleProfile(name)}><span className={`flex h-8 w-16 items-center rounded-full border-2 border-[var(--line)] px-1 ${active.includes(name)?'justify-end bg-[var(--accent)]':'justify-start'}`}><span className={`size-5 rounded-full ${active.includes(name)?'bg-[var(--on)]':'bg-[var(--line)]'}`}/></span></button></div>{info===name&&<p>{desc}</p>}</div>))}
        {section('Ajustes de texto',<>{slider('size','Tamanho da letra')}{slider('line','Espaço entre linhas')}{slider('letter','Espaço entre letras')}{grid(textCards)}</>)}
        {section('Ajustes de cores',<>{grid(colorCards)}{palette('text','Cor do texto')}{palette('title','Cor do título')}{palette('bg','Cor do fundo')}<p className="text-[.9em]">Cores personalizadas podem reduzir o contraste. Use “Padrão” para voltar.</p></>)}
        <div><div role="tablist" aria-label="Categorias" className="flex">{['Navegação','Conteúdo','Som'].map(t=><button key={t} role="tab" id={`tab-${t}`} aria-controls="tab-panel" aria-selected={tab===t} className={`min-h-11 flex-1 rounded-t-xl border border-b-0 border-[var(--line)] font-bold ${tab===t?'bg-[var(--accent)] text-[var(--on)]':'bg-[var(--blue-soft)] text-[var(--blue)]'}`} onClick={()=>setTab(t)}>{t}</button>)}</div>
          <div role="tabpanel" id="tab-panel" aria-labelledby={`tab-${tab}`} className="grid gap-3 rounded-b-xl border border-[var(--line)] bg-[var(--surface)] p-3">
            {tab==='Navegação'&&<>{grid(navCards,<button className={`${control} grid content-start justify-items-center gap-1 text-center`} onClick={()=>planned('Navegação por face')}><span aria-hidden="true"><Face/></span>Navegação por face<span className="text-[.8em] font-normal">Em breve</span></button>)}<p className="text-[.9em]">Use Tab para avançar, Shift + Tab para voltar e Esc para fechar o painel.</p></>}
            {tab==='Conteúdo'&&<>{player}{grid(contentCards)}</>}
            {tab==='Som'&&<><button className={control} aria-pressed={!s.mute} onClick={()=>cycle('mute',1)}>{s.mute?'🔇 Sons desativados (ativar)':'🔊 Sons ativados (desativar)'}</button><label className="grid gap-1 font-bold">Volume da leitura: {volume}%<input type="range" min={0} max={100} step={10} value={volume} className="min-h-11 accent-[var(--accent)]" onChange={e=>setVolume(Number(e.target.value))}/></label><label className="grid gap-1 font-bold">Voz de leitura<select className={control} value={voice?.name??''} onChange={e=>setVoiceName(e.target.value)}>{!voice&&<option value="">Voz padrão do navegador</option>}{voices.map(v=><option key={v.name} value={v.name}>{v.name}{female.test(v.name)?' (feminina)':''}</option>)}</select></label>{!females.length&&<p>Não encontrei uma voz feminina em português neste dispositivo. Instale uma nas configurações do sistema.</p>}{player}<p className="text-[.9em]">Volume e voz valem a partir da próxima leitura.</p></>}
          </div>
        </div>
        <footer className="flex items-center justify-between gap-2 border-t border-[var(--line)] pt-3"><p className="text-[.9em] text-[var(--muted)]">Acessibilidade própria</p><button className={`${control} !text-[var(--blue)]`} aria-expanded={help} onClick={()=>setHelp(!help)}>Declarações e ajuda</button></footer>
        {help&&<div className="grid gap-2"><p>Seguimos as diretrizes internacionais de acessibilidade WCAG 2.2 nível AA.</p><p>Recursos de leitura em voz alta e ditado utilizam o suporte nativo do seu navegador.</p></div>}
      </div>
    </dialog>
  </>
}
