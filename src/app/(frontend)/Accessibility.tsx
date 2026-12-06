'use client'
import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react'

type Settings = Record<string, number>
const COLORS = ['#000000','#243247','#315f86','#0b5394','#87445f','#8b1e3f','#4a235a','#14532d','#7c2d12','#f7f8fa','#ffffff','#ffeb66']
const COLOR_NAMES = ['Preto','Azul noite','Azul profissional','Azul forte','Rosa fechado','Vinho','Roxo','Verde escuro','Marrom','Cinza claro','Branco','Amarelo']

type IconTone = 'blue' | 'rose'
const toneClass = (tone: IconTone) => (tone === 'rose' ? 'text-[var(--rose)]' : 'text-[var(--accent)]')

function AccessIcon({ kind, tone = 'blue', size = 20 }: { kind: string; tone?: IconTone; size?: number }) {
  const p = {
    'aria-hidden': true as const,
    viewBox: '0 0 24 24',
    width: size,
    height: size,
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className: `shrink-0 ${toneClass(tone)}`,
  }
  switch (kind) {
    case 'eye':
      return <svg {...p}><path d="M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="2.7"/></svg>
    case 'search':
      return <svg {...p}><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/><path d="M11 8.5v5M8.5 11h5"/></svg>
    case 'hand':
      return <svg {...p}><path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11m0-1V4a1.5 1.5 0 0 1 3 0v7m0-5V4.5a1.5 1.5 0 0 1 3 0V14c0 4.5-2.8 6.5-5.5 6.5S6 18.5 5 15l-1-2c-.7-1.4 1.2-2.3 2.2-1L8 14"/></svg>
    case 'palette':
      return <svg {...p}><path d="M12 3a9 9 0 0 0 0 18h1.5a2 2 0 0 0 0-4H13a1.5 1.5 0 0 1 0-3h4.5a3.5 3.5 0 0 0 3.5-3.5A7.5 7.5 0 0 0 12 3z"/><circle cx="8" cy="10" r="1" fill="currentColor"/><circle cx="11.5" cy="7.5" r="1" fill="currentColor"/><circle cx="15.5" cy="8.5" r="1" fill="currentColor"/></svg>
    case 'bolt':
      return <svg {...p}><path d="M13 2 4.5 13.5H11L10 22l9.5-11.5H13L13 2z"/></svg>
    case 'target':
      return <svg {...p}><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>
    case 'abc':
      return <svg {...p}><path d="M4 17V9a2.5 2.5 0 0 1 5 0v8M4.5 13h4"/><path d="M12 7v10M12 12.5a2.5 2.5 0 1 1 0 3.5"/><path d="M21 11.5a2.5 2.5 0 1 0 0 4"/></svg>
    case 'ear':
      return <svg {...p}><path d="M6 8.5a6 6 0 0 1 12 0c0 4.2-3 5.5-3 8.5a2.5 2.5 0 0 1-5 0"/><path d="M9.5 8.5a2.5 2.5 0 0 1 5 0c0 2-1.5 2.8-2.2 4.2"/><path d="M3.5 6.5a9.5 9.5 0 0 1 2.5-2.8M20.5 6.5a9.5 9.5 0 0 0-2.5-2.8"/></svg>
    case 'wave':
      return <svg {...p}><path d="M3 8c3-3 6-3 9 0s6 3 9 0"/><path d="M3 16c3-3 6-3 9 0s6 3 9 0"/></svg>
    case 'font-size':
      return <svg {...p}><path d="M4 18 9.5 5 15 18M6.2 13.5h6.6"/><path d="M16.5 18l3-7 3 7M17.5 15.8h4"/></svg>
    case 'upper':
      return <svg {...p}><path d="M3.5 18 8 6l4.5 12M5.2 14h5.6"/><path d="M15.5 18V7h3.2a2.3 2.3 0 0 1 0 4.6h-3.2m0 0h3.6a2.3 2.3 0 0 1 0 4.6h-3.6"/></svg>
    case 'pin':
      return <svg {...p}><path d="M12 3v18M8 7h8l-1 5 2 3H7l2-3-1-5z"/></svg>
    case 'width':
      return <svg {...p}><path d="M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4"/></svg>
    case 'align':
      return <svg {...p}><path d="M4 6h16M4 10h11M4 14h16M4 18h12"/></svg>
    case 'paragraph':
      return <svg {...p}><path d="M10 4v16M14 4v16M10 4h5a4 4 0 0 1 0 8h-5"/></svg>
    case 'word':
      return <svg {...p}><path d="M4 15v2h16v-2M7 8l3 4 3-4M17 8l-2.5 4L12 8"/></svg>
    case 'book':
      return <svg {...p}><path d="M12 6.5C9.8 5 6.5 4.8 3.5 5.5v12.5c3-.7 6.3-.5 8.5 1 2.2-1.5 5.5-1.7 8.5-1V5.5c-3-.7-6.3-.5-8.5 1zm0 0v13"/></svg>
    case 'moon':
      return <svg {...p}><path d="M20 14.5A7.5 7.5 0 0 1 9.5 4a7.5 7.5 0 1 0 10.5 10.5z"/></svg>
    case 'sun':
      return <svg {...p}><circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M2 12h2.5M19.5 12H22M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>
    case 'contrast':
      return <svg {...p}><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18V3z" fill="currentColor"/></svg>
    case 'mono':
      return <svg {...p}><circle cx="12" cy="12" r="9"/><path d="M12 3v18" strokeDasharray="2 2"/></svg>
    case 'sat-high':
      return <svg {...p}><path d="M12 3c4.5 5.5 7 9.2 7 12.2a7 7 0 0 1-14 0C5 12.2 7.5 8.5 12 3z"/><path d="M9 15.5a3 3 0 0 0 3 3"/></svg>
    case 'sat-low':
      return <svg {...p}><path d="M12 3c4.5 5.5 7 9.2 7 12.2a7 7 0 0 1-14 0C5 12.2 7.5 8.5 12 3z" strokeDasharray="3 2"/></svg>
    case 'invert':
      return <svg {...p}><path d="M20 9a8 8 0 0 0-13.7-5.6L4 5.7M4 4v2.5h2.5M4 15a8 8 0 0 0 13.7 5.6l2.3-2.3M20 20v-2.5h-2.5"/></svg>
    case 'keyboard':
      return <svg {...p}><rect x="2.5" y="6" width="19" height="12" rx="2.5"/><path d="M6.5 10h1M10 10h1M13.5 10h1M17 10h1M7.5 14h9"/></svg>
    case 'compass':
      return <svg {...p}><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2z"/></svg>
    case 'cursor':
      return <svg {...p}><path d="m5 3 14 8.5-6.2 1.8L9 19.5 5 3z"/></svg>
    case 'zoom':
      return <svg {...p}><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5M8.5 11h5"/></svg>
    case 'mic':
      return <svg {...p}><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/></svg>
    case 'focus':
      return <svg {...p}><rect x="4" y="4" width="16" height="16" rx="2" strokeDasharray="4 2"/><rect x="8" y="8" width="8" height="8" rx="1"/></svg>
    case 'link':
      return <svg {...p}><path d="M10 13a5 5 0 0 0 7.1 0l2.2-2.2a5 5 0 0 0-7.1-7.1L11 5"/><path d="M14 11a5 5 0 0 0-7.1 0l-2.2 2.2a5 5 0 0 0 7.1 7.1L13 19"/></svg>
    case 'broom':
      return <svg {...p}><path d="M14 4l6 6-5 5-6-6 5-5zM9 9l-5.5 7.5a1.5 1.5 0 0 0 2.2 2.1L13 13"/></svg>
    case 'line2':
      return <svg {...p}><path d="M4 6h16M4 12h16M4 18h16M19 4v16m-2.5-2.5L19 20l2.5-2.5"/></svg>
    case 'columns':
      return <svg {...p}><rect x="3.5" y="4" width="17" height="6" rx="1.5"/><rect x="3.5" y="14" width="17" height="6" rx="1.5"/></svg>
    case 'ruler':
      return <svg {...p}><path d="M3 12h18M7 9.5v5M12 8.5v7M17 9.5v5"/></svg>
    case 'mask':
      return <svg {...p}><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M3 15h18" strokeDasharray="3 2"/></svg>
    case 'image':
      return <svg {...p}><rect x="3.5" y="4.5" width="17" height="15" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="m20.5 15.5-4.5-4.5-6.5 6.5"/></svg>
    case 'pause':
      return <svg {...p}><rect x="6" y="4.5" width="4" height="15" rx="1"/><rect x="14" y="4.5" width="4" height="15" rx="1"/></svg>
    case 'play':
      return <svg {...p}><path d="m7 5 12 7-12 7V5z" fill="currentColor"/></svg>
    case 'resume':
      return <svg {...p}><path d="m5 5 9 7-9 7V5z" fill="currentColor"/><path d="M18 5v14"/></svg>
    case 'stop':
      return <svg {...p}><rect x="6" y="6" width="12" height="12" rx="1.5" fill="currentColor"/></svg>
    case 'volume-on':
      return <svg {...p}><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4v-5z"/><path d="M15.5 8.8a4.5 4.5 0 0 1 0 6.4M18.2 6.2a8 8 0 0 1 0 11.6"/></svg>
    case 'volume-off':
      return <svg {...p}><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4v-5z"/><path d="m16 9.5 5 5M21 9.5l-5 5"/></svg>
    case 'reset':
      return <svg {...p}><path d="M3.5 12a8.5 8.5 0 1 0 2.5-6"/><path d="M3.5 4.5V9H8"/></svg>
    default:
      return <svg {...p}><circle cx="12" cy="12" r="8"/></svg>
  }
}

const profiles: [string,string,string,Settings][] = [
  ['eye','Usuário cego (leitor de tela)','Ativa a navegação por teclado, mostra textos alternativos e habilita atalhos: Alt+Shift+1 conteúdo, 2 menu, 3 acessibilidade.',{keyboard:1,altText:1,shortcuts:1}],
  ['search','Baixa visão','Sublinha links e títulos, formata fontes, amplia texto, mostra textos alternativos, aplica zoom, alta saturação e cursor branco.',{links:1,titles:1,font:1,size:30,altText:1,zoom:1,highSat:1,cursor:2}],
  ['hand','Distúrbio de habilidades motoras','Ativa a navegação por teclado.',{keyboard:1}],
  ['palette','Daltonismo','Ativa o modo daltonismo e destaca estados com sublinhado e contorno, sem depender só da cor.',{daltonism:1,cues:1}],
  ['bolt','Epilepsia','Diminui a saturação, formata fontes, bloqueia animações e desativa os sons do site.',{lowSat:1,font:1,still:1,mute:1}],
  ['target','TDAH','Formata fontes, bloqueia animações e ativa a máscara e o guia de leitura.',{font:1,still:1,mask:1,guide:1}],
  ['abc','Dislexia','Usa fonte para dislexia, bloqueia animações e sublinha links e títulos.',{dyslexia:1,still:1,links:1,titles:1}],
  ['ear','Deficiência auditiva','Desativa os sons do site e abre o aviso sobre Libras, prevista para integração.',{libras:1,mute:1}],
  ['wave','Sensibilidade a movimentos','Bloqueia animações e rolagem suave.',{still:1}],
]
// [chave, ícone, nome, níveis]
type Card = [string,string,string,number]
const textCards: Card[] = [['font','font-size','Formatar fontes',4],['upper','upper','Fonte maiúscula',1],['dyslexia','abc','Fonte para dislexia',3],['titles','pin','Sublinhar títulos',1],['width','width','Largura dos blocos de texto',3],['align','align','Alinhamento',4],['paragraph','paragraph','Espaçamento entre parágrafos',3],['word','word','Espaçamento entre palavras',3],['reading','book','Modo de leitura',2]]
const colorCards: Card[] = [['dark','moon','Alto contraste escuro',1],['light','sun','Alto contraste claro',1],['boost','contrast','Modo de contraste',1],['mono','mono','Monocromático',1],['highSat','sat-high','Alta saturação',1],['lowSat','sat-low','Baixa saturação',1],['invert','invert','Inverter cores',1],['daltonism','palette','Modo daltonismo',3]]
const navCards: Card[] = [['keyboard','keyboard','Navegação pelo teclado',1],['smart','compass','Navegação inteligente',1],['cursor','cursor','Cursores',4],['zoom','zoom','Zoom no conteúdo',3],['virtual','keyboard','Teclado virtual',1],['voice','mic','Falar e preencher',1],['reading','book','Modo de leitura',2],['focus','focus','Foco visível',1]]
const contentCards: Card[] = [['reading','book','Modo de leitura',2],['links','link','Destaque de links',1],['simple','broom','Simplificação visual',1],['line2','line2','Ajuste de espaçamento',1],['organize','columns','Organização em uma coluna',1],['guide','ruler','Guia de leitura',1],['mask','mask','Máscara de leitura',1],['altText','image','Texto alternativo',1],['still','pause','Bloquear animações',1]]
// Ajustes que não podem valer ao mesmo tempo
const exclusive = [['dark','light'],['highSat','lowSat','mono']]

const control = 'min-h-11 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2 font-bold'

export function Human(){return <svg aria-hidden="true" viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="12" cy="4" r="2.2" fill="currentColor"/><path d="m4 8 8 2 8-2m-8 2v5m0 0-4 6m4-6 4 6"/></svg>}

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
  const drag=useRef<{pointerId:number;startX:number;startY:number;origX:number;origY:number;moved:boolean}|null>(null)
  const [pos,setPos]=useState<{x:number;y:number}|null>(null)
  const [dragging,setDragging]=useState(false)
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

  function handlePointerDown(e:ReactPointerEvent<HTMLButtonElement>){
    const rect=e.currentTarget.getBoundingClientRect()
    const origX=pos?pos.x:rect.left
    const origY=pos?pos.y:rect.top
    drag.current={pointerId:e.pointerId,startX:e.clientX,startY:e.clientY,origX,origY,moved:false}
    setDragging(true)
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  function handlePointerMove(e:ReactPointerEvent<HTMLButtonElement>){
    const d=drag.current
    if(!d||d.pointerId!==e.pointerId)return
    const dx=e.clientX-d.startX
    const dy=e.clientY-d.startY
    if(Math.hypot(dx,dy)>5)d.moved=true
    if(!d.moved)return
    const size=e.currentTarget.offsetWidth||64
    const maxX=Math.max(8,window.innerWidth-size-8)
    const maxY=Math.max(8,window.innerHeight-size-8)
    const nextX=Math.min(maxX,Math.max(8,d.origX+dx))
    const nextY=Math.min(maxY,Math.max(8,d.origY+dy))
    setPos({x:nextX,y:nextY})
  }

  function handlePointerUp(e:ReactPointerEvent<HTMLButtonElement>){
    const d=drag.current
    if(!d||d.pointerId!==e.pointerId)return
    if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId)
    const wasMoved=d.moved
    drag.current=null
    setDragging(false)
    if(!wasMoved){setNotice('');dialog.current?.showModal()}
  }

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
    if(enable&&name==='Deficiência auditiva')setNotice('Libras: funcionalidade prevista para integração. Os sons do site foram desativados.')
  }
  function reset(){setManual({});setActive([]);setColors({});setPos(null);setVolume(100);setVoiceName('');setNotice('Configurações restauradas.');stop()}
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

  const grid=(cards:Card[],tone:IconTone='blue')=><div className={`grid grid-cols-2 gap-2 ${wide?'lg:grid-cols-4':'sm:grid-cols-3'}`}>{cards.map(([key,icon,name,levels],idx)=>{const level=s[key]??0;const cardTone:IconTone=idx%2===1?'rose':tone;return <button key={key} className={`${control} grid content-start justify-items-center gap-1 text-center ${level?'!border-[var(--accent)] !bg-[var(--blue-soft)]':''}`} aria-pressed={!!level} onClick={()=>cycle(key,levels)}><AccessIcon kind={icon} tone={cardTone} size={22}/><span>{name}</span><span className="text-[.8em] font-normal">{level?(levels>1?`Nível ${level} de ${levels}`:'Ligado'):'Desligado'}</span>{levels>1&&<span aria-hidden="true" className="flex w-full gap-1">{Array.from({length:levels},(_,i)=><span key={i} className={`h-1.5 flex-1 rounded ${i<level?'bg-[var(--accent)]':'bg-[var(--soft)]'}`}/>)}</span>}</button>})}</div>
  const slider=(key:string,name:string)=>{const v=s[key]??0;return <div className="grid gap-1"><label htmlFor={`slider-${key}`} className="font-bold">{name}: {v}%</label><div className="flex items-center gap-2"><button className={control} aria-label={`Diminuir ${name}`} onClick={()=>setValue(key,Math.max(0,v-10))}>−</button><input id={`slider-${key}`} type="range" min={0} max={100} step={10} value={v} className="min-h-11 flex-1" onChange={e=>setValue(key,Number(e.target.value))}/><button className={control} aria-label={`Aumentar ${name}`} onClick={()=>setValue(key,Math.min(100,v+10))}>+</button></div></div>}
  const palette=(key:string,name:string)=><fieldset className="grid gap-2"><legend className="mb-1 font-bold">{name}</legend><div className="flex flex-wrap gap-1">{COLORS.map((c,i)=><button key={c} className={`size-11 rounded-full border-2 border-[var(--line)] ${colors[key]===c?'outline outline-4 outline-offset-1 outline-[var(--accent)]':''}`} style={{background:c}} aria-label={`${name}: ${COLOR_NAMES[i]}`} aria-pressed={colors[key]===c} onClick={()=>setColors({...colors,[key]:c})}/>)}<button className={control} onClick={()=>setColors(current=>{const next={...current};delete next[key];return next})}>Padrão</button></div></fieldset>
  const section=(title:string,children:ReactNode)=><details className="rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3"><summary className="min-h-11 cursor-pointer py-3 font-bold uppercase tracking-wide">{title}</summary><div className="grid gap-3 pb-3">{children}</div></details>
  const player=<div className="flex flex-wrap gap-2"><button className={`${control} inline-flex items-center gap-1.5`} onClick={read}><AccessIcon kind="play" tone="blue" size={18}/>Ler em voz alta</button><button className={`${control} inline-flex items-center gap-1.5`} onClick={pause} disabled={reading!=='on'}><AccessIcon kind="pause" tone="rose" size={18}/>Pausar leitura</button><button className={`${control} inline-flex items-center gap-1.5`} onClick={resume} disabled={reading!=='paused'}><AccessIcon kind="resume" tone="blue" size={18}/>Continuar leitura</button><button className={`${control} inline-flex items-center gap-1.5`} onClick={stop} disabled={reading==='off'}><AccessIcon kind="stop" tone="rose" size={18}/>Parar leitura</button></div>

  return <>
    <svg aria-hidden="true" width="0" height="0" className="absolute">{[['1','1 0 0 0 0  .5 .5 0 0 0  .5 0 .5 0 0  0 0 0 1 0'],['2','.6 .4 0 0 0  0 1 0 0 0  0 .5 .5 0 0  0 0 0 1 0'],['3','1 0 0 0 0  0 .6 .4 0 0  0 0 1 0 0  0 0 0 1 0']].map(([id,m])=><filter key={id} id={`dalton-${id}`}><feColorMatrix type="matrix" values={m}/></filter>)}</svg>

    <div
      style={pos ? { left: `${pos.x}px`, top: `${pos.y}px`, right: 'auto', bottom: 'auto' } : undefined}
      className="group fixed bottom-4 right-4 z-20"
    >
      {!dragging && (
        <span
          role="tooltip"
          className="pointer-events-none absolute bottom-full left-1/2 mb-2.5 -translate-x-1/2 whitespace-nowrap rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 text-[.9em] font-bold text-[var(--accent)] opacity-0 shadow-md transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100"
        >
          acessibilidade
        </span>
      )}
      <button
        type="button"
        aria-label="acessibilidade"
        aria-haspopup="dialog"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        className="grid size-16 cursor-grab touch-none place-items-center rounded-full border-2 border-[var(--rose)] bg-[var(--accent)] text-[var(--on)] shadow-lg transition-transform active:cursor-grabbing active:scale-105"
      >
        <Human/>
      </button>
    </div>

    {!!s.guide&&<div aria-hidden="true" className="pointer-events-none fixed inset-x-0 z-10 border-b-4 border-[var(--accent)]" style={{top:'var(--guide-y, 50%)'}}/>}
    {!!s.mask&&<><div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-10 bg-black/65" style={{height:'calc(var(--guide-y, 50vh) - 70px)'}}/><div aria-hidden="true" className="pointer-events-none fixed inset-x-0 bottom-0 z-10 bg-black/65" style={{top:'calc(var(--guide-y, 50vh) + 70px)'}}/></>}

    {(on('virtual')||on('voice')||on('smart')||reading!=='off')&&<div role="region" aria-label="Ferramentas ativas" className="fixed bottom-20 left-2 right-2 z-20 md:bottom-3 grid max-h-[45dvh] max-w-2xl gap-2 overflow-auto rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-3 shadow-2xl md:right-24">
      {reading!=='off'&&player}
      {on('smart')&&<nav aria-label="Navegação inteligente" className="flex flex-wrap gap-2"><button className={control} onClick={()=>jump('menu')}>Menu</button><button className={control} onClick={()=>jump('conteudo')}>Conteúdo</button>{headings.map((h,i)=><button key={i} className={control} onClick={()=>jumpHeading(h)}>{h}</button>)}<button className={control} onClick={()=>cycle('smart',1)}>Fechar navegação</button></nav>}
      {on('voice')&&<div className="grid gap-1"><div className="flex flex-wrap gap-2"><button className={`${control} inline-flex items-center gap-1.5`} onMouseDown={e=>e.preventDefault()} onClick={dictate} disabled={listening}><AccessIcon kind="mic" tone="rose" size={18}/>{listening?'Ouvindo…':'Falar no campo selecionado'}</button><button className={control} onClick={()=>cycle('voice',1)}>Fechar voz</button></div><p className="text-[.85em]">Clique em um campo e depois fale. O navegador pode enviar o áudio a um serviço dele para transcrever.</p></div>}
      {on('virtual')&&<div className="grid gap-1">{['1234567890','qwertyuiop','asdfghjklç','zxcvbnm,.?','áàâãéêíóôõú'].map(row=><div key={row} className="flex flex-wrap gap-1">{[...row].map(k=><button key={k} className={`${control} min-w-11 flex-1`} onMouseDown={e=>e.preventDefault()} onClick={()=>type(k)}>{k}</button>)}</div>)}<div className="flex flex-wrap gap-1"><button className={`${control} flex-1`} onMouseDown={e=>e.preventDefault()} onClick={()=>type(' ')}>Espaço</button><button className={control} aria-label="Apagar" onMouseDown={e=>e.preventDefault()} onClick={()=>type('⌫')}>⌫</button><button className={control} onClick={()=>cycle('virtual',1)}>Fechar teclado</button></div></div>}
      {notice&&<p role="status" className="font-bold">{notice}</p>}
    </div>}

    <dialog ref={dialog} aria-labelledby="access-title" className={`fixed inset-y-0 left-auto right-0 m-0 h-dvh max-h-none w-full ${wide?'max-w-4xl':'max-w-md'} overflow-auto border-l border-[var(--line)] bg-[var(--bg)] text-[var(--text)] shadow-2xl backdrop:bg-black/55`}>
      <header className="sticky top-0 z-10 flex flex-wrap items-center gap-2 border-b border-[var(--soft)] bg-[var(--blue-soft)] p-4 text-[var(--accent)]">
        <h2 id="access-title" className="mr-auto flex items-center gap-2 text-[1.2em] font-bold"><span className="text-[var(--rose)]"><Human/></span> Acessa Elas · Acessibilidade</h2>
        <button className={control} aria-pressed={wide} onClick={()=>setWide(!wide)}>{wide?'Reduzir tela':'Expandir tela'}</button>
        <button autoFocus className="min-h-11 rounded-xl bg-[var(--rose)] px-3 font-bold text-[var(--on)]" onClick={()=>dialog.current?.close()}>Fechar</button>
      </header>
      <div className="grid gap-3 p-4">
        <div className="flex flex-wrap items-end justify-between gap-2"><label className="grid gap-1 font-bold">Alterar idioma<select className={control} defaultValue="pt"><option value="pt">Português (Brasil)</option><option disabled>English (previsto)</option><option disabled>Español (previsto)</option></select></label><button className={`${control} inline-flex items-center gap-1.5`} onClick={reset}><AccessIcon kind="reset" tone="blue" size={18}/>Restaurar configurações</button></div>
        <p role="status" className="font-bold empty:hidden">{notice}</p>
        <p className="text-[.9em]">Escolha só o que ajudar você. Cada pessoa tem necessidades diferentes.</p>
        {section('Perfis de acessibilidade',profiles.map(([icon,name,desc],idx)=><div key={name} className="grid gap-2 border-t border-[var(--soft)] pt-2"><div className="flex items-center gap-2"><AccessIcon kind={icon} tone={idx%2===1?'rose':'blue'} size={22}/><span className="flex-1 font-bold">{name}</span><button className={`${control} size-11 !rounded-full !p-0`} aria-label={`Informações sobre ${name}`} aria-expanded={info===name} onClick={()=>setInfo(info===name?'':name)}>i</button><button role="switch" aria-checked={active.includes(name)} aria-label={name} className="flex h-11 w-16 shrink-0 items-center" onClick={()=>toggleProfile(name)}><span className={`flex h-8 w-16 items-center rounded-full border-2 border-[var(--line)] px-1 ${active.includes(name)?'justify-end bg-[var(--accent)]':'justify-start'}`}><span className={`size-5 rounded-full ${active.includes(name)?'bg-[var(--on)]':'bg-[var(--line)]'}`}/></span></button></div>{info===name&&<p>{desc}</p>}</div>))}
        {section('Ajustes de texto',<>{slider('size','Tamanho da letra')}{slider('line','Espaço entre linhas')}{slider('letter','Espaço entre letras')}{grid(textCards,'blue')}</>)}
        {section('Ajustes de cores',<>{grid(colorCards,'rose')}{palette('text','Cor do texto')}{palette('title','Cor do título')}{palette('bg','Cor do fundo')}<p className="text-[.9em]">Cores personalizadas podem reduzir o contraste. Use “Padrão” para voltar.</p></>)}
        <div><div role="tablist" aria-label="Categorias" className="flex">{['Navegação','Conteúdo','Som'].map(t=><button key={t} role="tab" id={`tab-${t}`} aria-controls="tab-panel" aria-selected={tab===t} className={`min-h-11 flex-1 rounded-t-xl border border-b-0 border-[var(--line)] font-bold ${tab===t?'bg-[var(--surface)] text-[var(--accent)]':'bg-[var(--blue-soft)] text-[var(--text)]'}`} onClick={()=>setTab(t)}>{t}</button>)}</div>
          <div role="tabpanel" id="tab-panel" aria-labelledby={`tab-${tab}`} className="grid gap-3 rounded-b-xl border border-[var(--line)] bg-[var(--surface)] p-3">
            {tab==='Navegação'&&<>{grid(navCards,'blue')}<p className="text-[.9em]">Use Tab para avançar, Shift + Tab para voltar e Esc para fechar o painel.</p></>}
            {tab==='Conteúdo'&&<>{player}{grid(contentCards,'rose')}</>}
            {tab==='Som'&&<><button className={`${control} inline-flex items-center gap-1.5`} aria-pressed={!s.mute} onClick={()=>cycle('mute',1)}>{s.mute?<><AccessIcon kind="volume-off" tone="rose" size={18}/>Sons desativados (ativar)</>:<><AccessIcon kind="volume-on" tone="blue" size={18}/>Sons ativados (desativar)</>}</button><label className="grid gap-1 font-bold">Volume da leitura: {volume}%<input type="range" min={0} max={100} step={10} value={volume} className="min-h-11" onChange={e=>setVolume(Number(e.target.value))}/></label><label className="grid gap-1 font-bold">Voz de leitura<select className={control} value={voice?.name??''} onChange={e=>setVoiceName(e.target.value)}>{!voice&&<option value="">Voz padrão do navegador</option>}{voices.map(v=><option key={v.name} value={v.name}>{v.name}{female.test(v.name)?' (feminina)':''}</option>)}</select></label>{!females.length&&<p>Não encontrei uma voz feminina em português neste dispositivo. Instale uma nas configurações do sistema.</p>}{player}<p className="text-[.9em]">Volume e voz valem a partir da próxima leitura.</p></>}
          </div>
        </div>
        <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line)] pt-3"><p className="font-bold">Acessa Elas · acessibilidade própria</p><button className={control} aria-expanded={help} onClick={()=>setHelp(!help)}>Declarações e Ajuda</button></footer>
        {help&&<div className="grid gap-2"><p>Buscamos seguir as diretrizes WCAG 2.2 nível AA. Esta prévia ainda não passou por auditoria nem por testes com usuárias.</p><p>Libras e outros idiomas estão previstos para integração. Leitura em voz alta e voz para texto dependem do navegador.</p><p>Os ajustes valem até você recarregar a página.</p></div>}
      </div>
    </dialog>
  </>
}