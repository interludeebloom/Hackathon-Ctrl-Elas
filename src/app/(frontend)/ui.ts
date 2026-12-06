export const button = 'min-h-11 rounded-full border border-[var(--line)] bg-[var(--surface)] px-5 py-2 font-bold hover:bg-[var(--tint)]'
export const primary = 'min-h-11 rounded-full bg-[var(--accent)] px-6 py-2 font-bold text-[var(--on)] hover:brightness-110'
export const textButton = 'min-h-11 font-bold text-[var(--accent)] underline underline-offset-4'
export const field = 'min-h-11 w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-2 font-normal'
export const box = 'rounded-2xl border border-[var(--soft)] bg-[var(--surface)] p-5 sm:p-6'
export const heading = 'text-[1.4em] font-bold'
export const notice = 'rounded-xl bg-[var(--rose-soft)] p-4 font-bold'

export const initials = (name:string) => name.split(' ').filter(Boolean).slice(0,2).map(n=>n[0]).join('').toUpperCase()

// Barreira simples contra dados pessoais. Não substitui a moderação humana.
export function personalData(text:string) {
  if (/\S+@\S+\.\S+/.test(text)) return 'um e-mail'
  if (/\d{3}\.?\d{3}\.?\d{3}-?\d{2}/.test(text)) return 'um número de documento'
  if (/(\(?\d{2}\)?\s?)?9?\d{4}[-\s]?\d{4}(?!\d)/.test(text)) return 'um telefone'
  if (/(^|\s)@\w{2,}/.test(text)) return 'um perfil de rede social'
  if (/\bCID[\s-]*[A-Z]\d{2}/i.test(text)) return 'um código de diagnóstico'
  return ''
}

export async function share(text:string) {
  try { await navigator.clipboard.writeText(text); return 'Texto copiado. Cole onde quiser compartilhar.' }
  catch { return `Não foi possível copiar automaticamente. Copie este texto: ${text}` }
}
