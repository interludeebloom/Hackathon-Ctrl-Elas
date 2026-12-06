const drawings = {
  '01': <><rect x="31" y="25" width="64" height="48" rx="9"/><path d="M50 25v-7q0-5 5-5h16q5 0 5 5v7M31 45q32 15 64 0"/><rect x="56" y="45" width="14" height="11" rx="3" fill="var(--surface)"/><path d="m102 17 4-6m0 14 8-1"/></>,
  '02': <><rect x="28" y="17" width="65" height="54" rx="7"/><path d="m35 62 18-19 15 12 11-9 11 15M71 34h.1"/><path fill="var(--surface)" d="m76 69 21-35 9 6-21 35-12 8z"/><path d="m97 34 4-6q2-3 5-1l4 3q3 2 1 5l-5 5"/></>,
  '03': <><path d="M33 27h61l9 16H24zM32 45v27h63V45M52 72V53h21v19M24 43c0 11 17 11 17 0 0 11 15 11 15 0 0 11 16 11 16 0 0 11 15 11 15 0 0 11 16 11 16 0M45 27l-4 16m17-16-2 16m13-16 3 16m11-16 4 16"/><path d="M100 21h10m-5-5v10"/></>,
  '04': <><path d="M79 23a13 13 0 0 0-18 0l-3 3-3-3a13 13 0 0 0-18 18l21 21 21-21a13 13 0 0 0 0-18Z"/><path d="M20 46c7 2 10 5 13 10l9 14 17 7m49-31c-7 2-10 5-13 10l-9 14-17 7M15 56l11 23m87-23-11 23m-10-59 5-6m-1 13 9-1"/></>,
}

export default function PathArt({kind}:{kind:keyof typeof drawings}) {
  return <svg aria-hidden="true" viewBox="0 0 128 90" className="h-24 w-32 max-w-full" fill="none">
    <path d="M21 52C17 29 40 9 68 9c25 0 43 17 39 39-4 24-24 35-52 33C35 80 24 69 21 52Z" fill="var(--tint)"/>
    <path d="M14 22h10m-5-5v10m88 45h10m-5-5v10" stroke="currentColor" opacity=".65" strokeWidth="2" strokeLinecap="round"/>
    <g stroke="var(--accent)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">{drawings[kind]}</g>
  </svg>
}
