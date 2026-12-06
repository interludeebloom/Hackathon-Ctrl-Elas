import { useEffect, useRef, useState } from 'react'

const steps = [
  { target:'Empresas', title:'Explore empresas', text:'Conheça ambientes de trabalho e avaliações de mulheres PcD.', action:'Explorar' },
  { target:'Vagas', title:'Encontre oportunidades', text:'Descubra vagas compatíveis com seu perfil profissional.', action:'Ver vagas' },
  { target:'Feed', title:'Participe da comunidade', text:'Compartilhe experiências e fortaleça outras mulheres.', action:'Participar' },
  { target:'Madrinha', title:'Conte com uma madrinha', text:'Receba apoio e orientação durante sua trajetória.', action:'Conversar' },
]

export default function HowItWorks({go,blocked}:{go:(v:string)=>void;blocked:boolean}) {
  const area = useRef<HTMLDivElement>(null)
  const line = useRef<SVGPathElement>(null)
  const reached = useRef<number[]>([])
  const current = useRef(0)
  const [shape,setShape] = useState({width:0,height:0,path:''})

  // A linha passa pelos números, então é recalculada quando o tamanho muda.
  useEffect(()=>{
    const box = area.current!
    const draw = () => {
      const width = box.offsetWidth, height = box.offsetHeight
      const points = [...box.querySelectorAll<HTMLElement>('[data-mark]')].map(m=>[m.offsetLeft+m.offsetWidth/2, m.offsetTop+m.offsetHeight/2])
      if (!width||points.length<2) return
      const across = points[1][0]-points[0][0]>10
      const first = points[0], last = points[points.length-1]
      const all = across ? [[-30,first[1]+36],...points,[width+30,last[1]-36]] : [[first[0],0],...points,[last[0],height]]
      let path = `M ${all[0][0]} ${all[0][1]}`
      for (let i=1;i<all.length;i++) {
        const [x,y] = all[i-1], [nx,ny] = all[i]
        path += across ? ` C ${(x+nx)/2} ${y}, ${(x+nx)/2} ${ny}, ${nx} ${ny}` : ` C ${x+22} ${y+(ny-y)/3}, ${nx-22} ${ny-(ny-y)/3}, ${nx} ${ny}`
      }
      reached.current = points.map(([x,y])=>across?(x+30)/(width+60):y/height)
      setShape({width,height,path})
    }
    const observer = new ResizeObserver(draw)
    observer.observe(box)
    return () => observer.disconnect()
  },[])

  // A linha segue a rolagem com suavização. Com movimento reduzido ou bloqueado, aparece inteira.
  useEffect(()=>{
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0, target = 1
    const paint = () => {
      line.current?.setAttribute('stroke-dashoffset',String(1-current.current))
      line.current?.setAttribute('opacity',current.current>.002?'1':'0')
      area.current?.querySelectorAll<HTMLElement>('[data-mark]').forEach((m,i)=>{m.dataset.on=String(current.current>=(reached.current[i]??1)-.01)})
    }
    const step = () => {
      const gap = target-current.current
      current.current = Math.abs(gap)<.002 ? target : current.current+gap*.1
      paint()
      frame = current.current===target ? 0 : requestAnimationFrame(step)
    }
    const update = () => {
      const box = area.current!.getBoundingClientRect()
      if (!box.height) return
      const still = blocked||media.matches
      target = still ? 1 : Math.min(1,Math.max(0,(window.innerHeight*.9-box.top)/Math.max(box.height,window.innerHeight*.7)))
      if (still) { cancelAnimationFrame(frame); frame = 0; current.current = 1; paint() }
      else if (!frame) frame = requestAnimationFrame(step)
    }
    update()
    window.addEventListener('scroll',update,{passive:true}); window.addEventListener('resize',update); media.addEventListener('change',update)
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll',update); window.removeEventListener('resize',update); media.removeEventListener('change',update) }
  },[blocked,shape])

  return <section id="como-funciona" tabIndex={-1} aria-labelledby="como" className="scroll-mt-24 overflow-hidden border-y border-[var(--soft)] bg-[var(--blue-soft)] py-12">
    <div className="mx-auto grid w-full max-w-6xl gap-8 px-5">
      <h2 id="como" className="text-center text-[1.9em] font-bold leading-tight tracking-tight md:text-[2.3em]">Como funciona</h2>
      <div ref={area} className="relative">
        {shape.path&&<svg aria-hidden="true" className="pointer-events-none absolute left-0 top-0 overflow-visible" width={shape.width} height={shape.height} fill="none">
          <path d={shape.path} stroke="var(--surface)" strokeWidth="8" strokeLinecap="round"/>
          <path ref={line} data-line d={shape.path} pathLength={1} stroke="var(--rose)" strokeWidth="8" strokeLinecap="round" strokeDasharray="1 2"/>
        </svg>}
        <ol className="grid gap-7 md:grid-cols-4 md:gap-5">{steps.map((s,i)=><li key={s.title} data-static className="flex gap-4 md:flex-col md:items-center md:gap-3 md:text-center">
          <span data-mark aria-hidden="true" className={`relative grid size-14 shrink-0 place-items-center rounded-full border-4 border-[var(--rose)] bg-[var(--surface)] text-[1.3em] font-bold text-[var(--rose)] transition-colors duration-300 data-[on=true]:bg-[var(--rose)] data-[on=true]:text-[var(--on)] ${i%2?'md:mb-0 md:mt-12':'md:mb-12'}`}>{i+1}</span>
          <div className="relative grid content-start justify-items-start gap-1 rounded-2xl bg-[var(--surface)] p-4 md:flex-1 md:justify-items-center">
            <h3 className="text-[1.1em] font-bold leading-snug">{s.title}</h3>
            <p className="text-[.95em] text-[var(--muted)] md:flex-1">{s.text}</p>
            <button className="min-h-11 font-bold text-[var(--accent)] underline-offset-4 hover:underline" aria-label={`${s.action}: ${s.title}`} onClick={()=>go(s.target)}>{s.action} <span aria-hidden="true" className="arrow">→</span></button>
          </div>
        </li>)}</ol>
      </div>
    </div>
  </section>
}
