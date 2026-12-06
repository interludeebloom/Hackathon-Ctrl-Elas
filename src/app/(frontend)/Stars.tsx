// Estrelas de nota (0 a 5), com preenchimento parcial. A nota em texto fica ao lado, por isso o desenho é decorativo.
const star = 'M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z'
const row = (color:string) => <span className="flex">{[0,1,2,3,4].map(i=><svg key={i} viewBox="0 0 24 24" className="size-[1.1em] shrink-0" fill={color}><path d={star}/></svg>)}</span>

export default function Stars({score}:{score:number|null}) {
  const value = score===null ? 0 : Math.max(0,Math.min(5,score))
  return <span aria-hidden="true" className="relative inline-flex">
    <span className="text-[var(--soft)]">{row('currentColor')}</span>
    <span className="absolute inset-y-0 left-0 overflow-hidden text-[#c0587f]" style={{width:`${value/5*100}%`}}>{row('currentColor')}</span>
  </span>
}
