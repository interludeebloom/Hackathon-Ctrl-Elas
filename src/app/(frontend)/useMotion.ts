import { useEffect } from 'react'

// Animações descritas em ANIMACOES.md. Sem JavaScript, ou com movimento reduzido, tudo aparece parado e visível.
const reveal = '#site main :is(section h2, article, ol > li:not([data-static]), section ul > li)'

export default function useMotion(view:string, blocked:boolean) {
  useEffect(()=>{
    const header = document.querySelector<HTMLElement>('#site > header')
    const scrolled = () => { if (header) header.dataset.scrolled = String(window.scrollY>8) }
    scrolled(); window.addEventListener('scroll',scrolled,{passive:true})
    return () => window.removeEventListener('scroll',scrolled)
  },[])

  useEffect(()=>{
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (blocked||media.matches) return
    const running:Animation[] = []
    const observer = new IntersectionObserver(entries=>{
      entries.filter(e=>e.isIntersecting).forEach((entry,i)=>{
        const el = entry.target as HTMLElement
        const title = el.tagName==='H2'
        delete el.dataset.anim
        observer.unobserve(el)
        running.push(el.animate([{opacity:0,transform:`translateY(${title?24:20}px)`},{opacity:1,transform:'none'}],{duration:title?600:400,delay:Math.min(i,5)*80,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'}))
      })
    },{threshold:.08})
    const waiting = [...document.querySelectorAll<HTMLElement>(reveal)].filter(el=>{
      const box = el.getBoundingClientRect()
      return !box.height || box.top>window.innerHeight*.92
    })
    waiting.forEach(el=>{el.dataset.anim='wait';observer.observe(el)})
    const stop = () => { observer.disconnect(); waiting.forEach(el=>delete el.dataset.anim); running.forEach(a=>a.cancel()) }
    media.addEventListener('change',stop)
    return () => { stop(); media.removeEventListener('change',stop) }
  },[view,blocked])
}
