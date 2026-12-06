import type { Company } from './data'

// Logos fictícias e originais de cada empresa, nas cores da identidade. Empresas sem logo própria usam as iniciais.
const marks: Record<string,{bg:string;art:React.ReactNode}> = {
  'Ateliê Horizonte': { bg:'#315f86', art:<><path d="M8 33a16 16 0 0 1 32 0z" fill="#f1dfe6"/><path d="M6 38h36M12 43h24" stroke="#dceaf4" strokeWidth="2.6" strokeLinecap="round"/></> },
  'Estúdio Ipê': { bg:'#f1dfe6', art:<><g fill="#87445f">{[0,72,144,216,288].map(a=><ellipse key={a} cx="24" cy="14" rx="5.5" ry="9" transform={`rotate(${a} 24 24)`}/>)}</g><circle cx="24" cy="24" r="4.500" fill="#f1dfe6"/></> },
  'Coletivo Vereda': { bg:'#243247', art:<><circle cx="18" cy="24" r="10" fill="#c0587f"/><circle cx="30" cy="24" r="10" fill="#dceaf4" fillOpacity=".85"/></> },
  'Oficina Aurora': { bg:'#87445f', art:<><path d="M10 34a14 14 0 0 1 28 0z" fill="#f1dfe6"/><path d="M24 8v8M11 14l5 5M37 14l-5 5M5 26h7M36 26h7" stroke="#f1dfe6" strokeWidth="2.6" strokeLinecap="round"/></> },
}

export default function CompanyLogo({company,size='size-16'}:{company:Company;size?:string}) {
  const mark = marks[company.name]
  if (!mark) return <span aria-hidden="true" className={`${size} grid shrink-0 place-items-center rounded-2xl bg-[var(--blue-soft)] font-bold text-[var(--blue)]`}>{company.initials}</span>
  return <svg role="img" aria-label={`Logo de ${company.name}`} viewBox="0 0 48 48" className={`${size} shrink-0 rounded-2xl`}><rect width="48" height="48" fill={mark.bg}/>{mark.art}</svg>
}
