import { useEffect, useRef, useState } from 'react'

// Introdução curta com a logo, mostrada a cada abertura da página antes de entrar no site.
export default function Intro({still}:{still:boolean}) {
  const [shown,setShown] = useState(true)
  const [leaving,setLeaving] = useState(false)
  const enter = useRef<HTMLButtonElement>(null)

  const close = () => { setLeaving(true); setTimeout(()=>setShown(false), still||matchMedia('(prefers-reduced-motion: reduce)').matches?0:800) }

  useEffect(()=>{
    // ?intro=0 pula a abertura (usado pelo deck do pitch ao embutir o site).
    try { if (sessionStorage.getItem('pular-intro') || new URLSearchParams(window.location.search).get('intro')==='0') { setShown(false); return } } catch {}
    enter.current?.focus()
    const reduced = still||matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = setTimeout(close, reduced?5000:5200)
    return () => clearTimeout(timer)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[still])

  useEffect(()=>{
    if (!shown) return
    const site = document.getElementById('site'); site?.setAttribute('inert','')
    return () => site?.removeAttribute('inert')
  },[shown])

  if (!shown) return null
  return <div role="dialog" aria-modal="true" aria-label="Bem-vinda ao Acessa Elas" data-leaving={leaving} className="intro fixed inset-0 z-[60] grid place-items-center bg-[var(--bg)] bg-[url(/fundo-abertura.jpg)] bg-cover bg-center px-5 data-[leaving=true]:pointer-events-none data-[leaving=true]:opacity-0 [[data-access~=dark]_&]:bg-none">
    <div className="grid justify-items-center gap-5 text-center">
      <img src="/logo-acessa-elas.png" alt="" aria-hidden="true" width={256} height={256} className="intro-logo size-36 rounded-[2rem] shadow-[var(--shadow)] sm:size-44"/>
      <p className="intro-name text-[2.2em] font-bold tracking-tight">Acessa <span className="text-[var(--accent)]">Elas</span></p>
      <p className="intro-line max-w-xs text-[var(--muted)]">Mais oportunidades. Mais autonomia.</p>
      <button ref={enter} className="intro-line min-h-11 rounded-full border-2 border-[var(--blue)] px-6 font-bold text-[var(--accent)]" onClick={close}>Entrar</button>
    </div>
  </div>
}
