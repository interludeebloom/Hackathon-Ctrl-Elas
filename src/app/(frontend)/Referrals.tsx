import { useState } from 'react'
import type { Company } from './data'
import { mentors, type Job } from './people'
import { box, button, field, heading, initials, personalData, primary, share } from './ui'

const actions = [
  'Indicar uma mulher',
  'Recomendar uma empresa',
  'Compartilhar uma oportunidade',
] as const

type Action = (typeof actions)[number]
export type InviteStatus = 'Pendente' | 'Aceita' | 'Recusada'

type Entry = {
  id: number
  action: Action
  subject: string
  meta?: string
  highlights?: string[]
  text: string
  status: string
}

const actionMeta: Record<
  Action,
  {
    on: string
    off: string
    badge: string
    icon: string
    subtitle: string
    subjectLabel: string
    subjectPlaceholder: string
    textLabel: string
    textPlaceholder: string
    submitLabel: string
  }
> = {
  'Indicar uma mulher': {
    on: 'border-[#9d3b64] bg-[#9d3b64] text-white shadow-md shadow-[#9d3b64]/25',
    off: 'border-[#9d3b64]/35 bg-[#f7e1ea]/75 text-[#7a294b] hover:border-[#9d3b64] hover:bg-[#f7e1ea]',
    badge: 'bg-[#f7e1ea] text-[#7a294b]',
    icon: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8M20 8v6M23 11h-6',
    subtitle: 'Conecte uma profissional a uma vaga ou à rede. Ela sempre precisa aceitar antes de qualquer envio.',
    subjectLabel: 'Quem você quer indicar?',
    subjectPlaceholder: 'Selecione uma profissional',
    textLabel: 'Por que você indica essa profissional?',
    textPlaceholder: 'Destaque competências, entregas ou experiências relevantes (sem dados pessoais)...',
    submitLabel: 'Enviar indicação',
  },
  'Recomendar uma empresa': {
    on: 'border-[#157347] bg-[#157347] text-white shadow-md shadow-[#157347]/25',
    off: 'border-[#157347]/35 bg-[#dcfce7]/75 text-[#14532d] hover:border-[#157347] hover:bg-[#dcfce7]',
    badge: 'bg-[#dcfce7] text-[#14532d]',
    icon: 'M3 21h18M5 21V7l7-4 7 4v14M9 10h.01M15 10h.01M9 14h.01M15 14h.01',
    subtitle: 'Compartilhe ambientes respeitosos e acessíveis para ajudar outras mulheres na escolha.',
    subjectLabel: 'Qual empresa você recomenda?',
    subjectPlaceholder: 'Selecione uma empresa',
    textLabel: 'Conte sua experiência ou motivo da recomendação',
    textPlaceholder: 'O que torna essa empresa um bom ambiente de trabalho?',
    submitLabel: 'Registrar recomendação',
  },
  'Compartilhar uma oportunidade': {
    on: 'border-[#4338ca] bg-[#4338ca] text-white shadow-md shadow-[#4338ca]/25',
    off: 'border-[#4338ca]/35 bg-[#e0e7ff]/75 text-[#312e81] hover:border-[#4338ca] hover:bg-[#e0e7ff]',
    badge: 'bg-[#e0e7ff] text-[#312e81]',
    icon: 'M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M16 6l-4-4-4 4M12 2v13',
    subtitle: 'Gere um texto pronto para enviar uma vaga da plataforma para alguém da sua rede.',
    subjectLabel: 'Qual oportunidade deseja compartilhar?',
    subjectPlaceholder: 'Selecione uma vaga',
    textLabel: 'Mensagem de acompanhamento (opcional)',
    textPlaceholder: 'Ex.: Lembrei de você para essa vaga remota...',
    submitLabel: 'Copiar para compartilhar',
  },
}

const companyHighlights = [
  'Acessibilidade',
  'Comunicação clara',
  'Acolhimento',
  'Flexibilidade',
  'Processo seletivo inclusivo',
]

function Icon({ d }: { d: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  )
}

const CUSTOM = '__custom__'

export default function Referrals({
  jobs,
  companies,
  job,
  inviteStatus,
  setInviteStatus,
  onViewApplication,
}: {
  jobs: Job[]
  companies: Company[]
  job: Job
  inviteStatus: InviteStatus
  setInviteStatus: (s: InviteStatus) => void
  onViewApplication: () => void
}) {
  const [action, setAction] = useState<Action>(actions[0])
  const [subject, setSubject] = useState('')
  const [customSubject, setCustomSubject] = useState('')
  const [targetJob, setTargetJob] = useState('')
  const [highlights, setHighlights] = useState<string[]>([])
  const [consent, setConsent] = useState(false)
  const [text, setText] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [done, setDone] = useState<Entry[]>([])

  const meta = actionMeta[action]
  const people = [...new Set(mentors.map(m => m.name))]
  const options =
    action === 'Recomendar uma empresa'
      ? companies.map(c => c.name)
      : action === 'Compartilhar uma oportunidade'
        ? jobs.map(j => `${j.title} · ${j.company}`)
        : people
  const sharing = action.startsWith('Compartilhar')
  const allowCustom = !sharing
  const customOptionLabel =
    action === 'Recomendar uma empresa' ? 'Outra empresa (digitar nome)' : 'Outra profissional (digitar nome)'
  const customInputLabel =
    action === 'Recomendar uma empresa' ? 'Nome da empresa' : 'Nome da profissional'
  const resolvedSubject = subject === CUSTOM ? customSubject.trim() : subject

  function switchAction(next: Action) {
    setAction(next)
    setSubject('')
    setCustomSubject('')
    setTargetJob('')
    setHighlights([])
    setConsent(false)
    setText('')
    setError('')
    setSuccess('')
  }

  function toggleHighlight(tag: string) {
    setHighlights(c => (c.includes(tag) ? c.filter(x => x !== tag) : [...c, tag]))
  }

  const sharePreview = resolvedSubject
    ? `Acessa Elas · ${action}: ${resolvedSubject}${text.trim() ? ` — ${text.trim()}` : ''}`
    : ''

  async function submit() {
    setError('')
    setSuccess('')
    if (!subject) {
      setError(`Selecione uma opção em "${meta.subjectLabel}".`)
      return
    }
    if (subject === CUSTOM && !customSubject.trim()) {
      setError(`Escreva o campo "${customInputLabel}".`)
      return
    }
    const foundName = personalData(customSubject)
    if (foundName) {
      setError(`O nome parece conter ${foundName}. Informe apenas o nome, sem dados pessoais.`)
      return
    }
    const found = personalData(text)
    if (found) {
      setError(`O texto parece conter ${found}. Apague antes de continuar para proteger a privacidade.`)
      return
    }
    if (!sharing && !text.trim()) {
      setError('Escreva uma mensagem antes de registrar.')
      return
    }
    if (action === 'Indicar uma mulher' && !consent) {
      setError('Confirme que a profissional autorizou a indicação antes de continuar.')
      return
    }

    if (sharing) {
      setSuccess(await share(sharePreview))
      return
    }

    const extra = action === 'Indicar uma mulher' ? targetJob || 'Indicação geral para a rede' : undefined

    setDone(c => [
      {
        id: Date.now(),
        action,
        subject: resolvedSubject,
        meta: extra,
        highlights: action === 'Recomendar uma empresa' && highlights.length ? highlights : undefined,
        text: text.trim(),
        status: action === 'Indicar uma mulher' ? 'Aguardando aceite' : 'Publicado',
      },
      ...c,
    ])
    setSuccess(
      action === 'Indicar uma mulher'
        ? 'Indicação enviada com sucesso. Ela permanece pendente até o aceite da profissional.'
        : 'Recomendação publicada com sucesso.'
    )
    setSubject('')
    setCustomSubject('')
    setTargetJob('')
    setHighlights([])
    setConsent(false)
    setText('')
  }

  const inviteBadge =
    inviteStatus === 'Aceita'
      ? 'bg-[#dcfce7] text-[#14532d]'
      : inviteStatus === 'Recusada'
        ? 'bg-[#f7e1ea] text-[#7a294b]'
        : 'bg-[#fef3c7] text-[#784304]'

  return (
    <div className="grid gap-4">
      <p className="text-[1.15em]">
        Colaborar abre portas. Indique com consentimento, recomende empresas inclusivas e fortaleça a rede.
      </p>
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <section aria-label="Ações de indicação" className="grid min-w-0 gap-5">
          <form
            noValidate
            className={`${box} grid gap-4`}
            onSubmit={e => {
              e.preventDefault()
              submit()
            }}
          >
            <fieldset className="grid gap-2">
              <legend className="mb-1 font-bold text-[.95em]">O que você quer fazer agora?</legend>
              <div className="flex flex-wrap gap-1.5">
                {actions.map(a => {
                  const on = a === action
                  const c = actionMeta[a]
                  return (
                    <label
                      key={a}
                      className={`inline-flex min-h-9 cursor-pointer select-none items-center gap-1.5 rounded-full border px-3 py-1 text-[.8em] font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--accent)] ${on ? c.on : c.off}`}
                    >
                      <input type="radio" name="referral-action" value={a} checked={on} onChange={() => switchAction(a)} className="sr-only" />
                      <Icon d={c.icon} />
                      {a}
                    </label>
                  )
                })}
              </div>
            </fieldset>

            <div className="grid gap-1 border-t border-[var(--soft)] pt-3">
              <h2 className={heading}>{action}</h2>
              <p className="text-[.92em] text-[var(--muted)]">{meta.subtitle}</p>
            </div>

            <div className={`grid gap-3 ${action === 'Indicar uma mulher' || subject === CUSTOM ? 'sm:grid-cols-2' : ''}`}>
              <label className="grid gap-1 font-bold">
                {meta.subjectLabel}
                <select
                  className={field}
                  value={subject}
                  onChange={e => {
                    setSubject(e.target.value)
                    setError('')
                    setSuccess('')
                  }}
                >
                  <option value="">{meta.subjectPlaceholder}</option>
                  {options.map(o => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                  {allowCustom && <option value={CUSTOM}>{customOptionLabel}</option>}
                </select>
              </label>

              {subject === CUSTOM && (
                <label className="grid gap-1 font-bold">
                  {customInputLabel}
                  <input
                    className={field}
                    maxLength={80}
                    placeholder={action === 'Recomendar uma empresa' ? 'Ex.: Estúdio Aurora' : 'Ex.: Mariana Silva'}
                    value={customSubject}
                    onChange={e => {
                      setCustomSubject(e.target.value)
                      setError('')
                      setSuccess('')
                    }}
                  />
                </label>
              )}

              {action === 'Indicar uma mulher' && (
                <label className="grid gap-1 font-bold">
                  Para qual oportunidade? (opcional)
                  <select className={field} value={targetJob} onChange={e => setTargetJob(e.target.value)}>
                    <option value="">Indicação geral para a rede</option>
                    {jobs.map(j => (
                      <option key={`${j.title}-${j.company}`} value={`${j.title} · ${j.company}`}>
                        {j.title} · {j.company}
                      </option>
                    ))}
                  </select>
                </label>
              )}
            </div>

            {action === 'Recomendar uma empresa' && (
              <fieldset className="grid gap-2">
                <legend className="text-[.95em] font-bold">O que você destaca nessa empresa? (opcional)</legend>
                <div className="flex flex-wrap gap-1.5">
                  {companyHighlights.map(tag => {
                    const on = highlights.includes(tag)
                    return (
                      <label
                        key={tag}
                        className={`inline-flex min-h-8 cursor-pointer select-none items-center gap-1 rounded-full border px-3 py-1 text-[.8em] font-semibold transition focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--accent)] ${on ? 'border-[#157347] bg-[#157347] text-white' : 'border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:border-[#157347] hover:text-[#14532d]'}`}
                      >
                        <input type="checkbox" checked={on} onChange={() => toggleHighlight(tag)} className="sr-only" />
                        <span aria-hidden="true">{on ? '✓' : '+'}</span>
                        {tag}
                      </label>
                    )
                  })}
                </div>
              </fieldset>
            )}

            <label className="grid gap-1 font-bold">
              <span className="flex items-baseline justify-between gap-2">
                <span>{meta.textLabel}</span>
                <span className="text-[.8em] font-normal text-[var(--muted)]">{text.length}/500</span>
              </span>
              <textarea
                rows={3}
                maxLength={500}
                placeholder={meta.textPlaceholder}
                className={field}
                value={text}
                onChange={e => {
                  setText(e.target.value)
                  setError('')
                  setSuccess('')
                }}
              />
            </label>

            {sharing && sharePreview && (
              <div className="grid gap-1 rounded-xl border border-[var(--soft)] bg-[var(--bg)] p-3">
                <span className="text-[.8em] font-bold uppercase tracking-wider text-[var(--muted)]">
                  Prévia do texto que será copiado
                </span>
                <p className="text-[.92em] leading-relaxed">{sharePreview}</p>
              </div>
            )}

            {action === 'Indicar uma mulher' && (
              <label className="flex min-h-11 cursor-pointer items-center gap-2 text-[.95em]">
                <input
                  type="checkbox"
                  className="size-5 shrink-0 accent-[var(--accent)]"
                  checked={consent}
                  onChange={e => {
                    setConsent(e.target.checked)
                    setError('')
                  }}
                />
                Confirmo que esta profissional autorizou a indicação.
              </label>
            )}

            {error && (
              <p role="alert" className="rounded-xl bg-[var(--rose-soft)] px-4 py-3 text-[.95em] font-bold text-[var(--rose)]">
                {error}
              </p>
            )}
            {success && (
              <p role="status" className="rounded-xl bg-[#dcfce7] px-4 py-3 text-[.95em] font-semibold text-[#14532d]">
                {success}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button className={primary}>{meta.submitLabel}</button>
              <p className="text-[.85em] text-[var(--muted)]">Indique apenas profissionais que autorizaram o compartilhamento.</p>
            </div>
          </form>

          {done.length > 0 && (
            <section aria-labelledby="feitas" className="grid gap-3">
              <div className="flex items-baseline justify-between gap-2">
                <h2 id="feitas" className={heading}>
                  Suas indicações recentes
                </h2>
                <span className="text-[.9em] font-semibold text-[var(--muted)]">
                  {done.length} {done.length === 1 ? 'registro' : 'registros'}
                </span>
              </div>
              <ul className="grid gap-3">
                {done.map(item => (
                  <li key={item.id} className={`${box} grid gap-2`}>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`rounded-full px-2.5 py-0.5 text-[.75em] font-semibold ${actionMeta[item.action].badge}`}>
                        {item.action}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[.75em] font-semibold ${
                          item.status === 'Aguardando aceite' ? 'bg-[#fef3c7] text-[#784304]' : 'bg-[var(--blue-soft)] text-[var(--blue)]'
                        }`}
                      >
                        {item.status}
                      </span>
                      <button
                        type="button"
                        onClick={() => setDone(c => c.filter(x => x.id !== item.id))}
                        className="ml-auto min-h-9 rounded-lg px-2 text-[.8em] font-semibold text-[var(--muted)] hover:bg-[var(--tint)] hover:text-[var(--text)]"
                      >
                        Remover
                      </button>
                    </div>
                    <div>
                      <h3 className="font-bold">{item.subject}</h3>
                      {item.meta && <p className="text-[.88em] text-[var(--muted)]">{item.meta}</p>}
                    </div>
                    {item.highlights && (
                      <div className="flex flex-wrap gap-1">
                        {item.highlights.map(h => (
                          <span key={h} className="rounded-full border border-[var(--soft)] px-2.5 py-0.5 text-[.75em] text-[var(--muted)]">
                            {h}
                          </span>
                        ))}
                      </div>
                    )}
                    <p className="whitespace-pre-wrap leading-relaxed">{item.text}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </section>

        <aside className="lg:sticky lg:top-24">
          <section aria-labelledby="convite" className={`${box} grid gap-3`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 id="convite" className="text-[1.15em] font-bold">
                Convite recebido
              </h2>
              <span className={`rounded-full px-2.5 py-0.5 text-[.75em] font-semibold ${inviteBadge}`}>{inviteStatus}</span>
            </div>

            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="grid size-11 shrink-0 place-items-center rounded-full bg-[var(--blue-soft)] font-bold text-[var(--blue)]"
              >
                {initials('Joana Alves')}
              </span>
              <div className="min-w-0">
                <p className="font-bold leading-tight">Joana Alves</p>
                <p className="text-[.85em] text-[var(--muted)]">quer indicar você para uma vaga</p>
              </div>
            </div>

            <div className="rounded-xl border border-[var(--soft)] bg-[var(--bg)] p-3">
              <p className="font-bold leading-snug">{job.title}</p>
              <p className="text-[.88em] text-[var(--muted)]">{job.company}</p>
            </div>

            <p className="text-[.88em] leading-relaxed text-[var(--muted)]">
              A empresa não recebe nenhum dado seu sem o seu aceite explícito.
            </p>

            {inviteStatus === 'Pendente' && (
              <div className="grid gap-2">
                <button type="button" className={primary} onClick={() => setInviteStatus('Aceita')}>
                  Aceitar indicação
                </button>
                <button type="button" className={button} onClick={() => setInviteStatus('Recusada')}>
                  Recusar convite
                </button>
              </div>
            )}

            {inviteStatus === 'Aceita' && (
              <div className="grid gap-2">
                <p role="status" className="rounded-xl bg-[#dcfce7] px-3 py-2 text-[.88em] font-semibold text-[#14532d]">
                  Indicação aceita! Você já pode seguir para a candidatura.
                </p>
                <button type="button" className={primary} onClick={onViewApplication}>
                  Ver candidatura
                </button>
                <button
                  type="button"
                  onClick={() => setInviteStatus('Pendente')}
                  className="min-h-9 justify-self-start text-[.82em] font-semibold text-[var(--muted)] underline underline-offset-4 hover:text-[var(--text)]"
                >
                  Alterar resposta
                </button>
              </div>
            )}

            {inviteStatus === 'Recusada' && (
              <div className="grid gap-2">
                <p role="status" className="rounded-xl bg-[var(--rose-soft)] px-3 py-2 text-[.88em] font-semibold text-[var(--rose)]">
                  Convite recusado. Nada foi compartilhado com a empresa.
                </p>
                <button
                  type="button"
                  onClick={() => setInviteStatus('Pendente')}
                  className="min-h-9 justify-self-start text-[.82em] font-semibold text-[var(--muted)] underline underline-offset-4 hover:text-[var(--text)]"
                >
                  Alterar resposta
                </button>
              </div>
            )}
          </section>
        </aside>
      </div>

      <section aria-labelledby="seguranca-indicacao" className={`${box} grid gap-4`}>
        <h2 id="seguranca-indicacao" className="text-[1.05em] font-bold">
          Indicação segura
        </h2>
        <ul className="grid gap-4 sm:grid-cols-3">
          <li className="flex items-start gap-2.5 text-[.9em] text-[var(--muted)]">
            <span aria-hidden="true" className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg bg-[var(--blue-soft)] text-[var(--blue)]">
              <Icon d="M20 6 9 17l-5-5" />
            </span>
            <span>
              <strong className="block text-[var(--text)]">Consentimento prévio</strong>
              Ninguém é indicada sem autorizar antes.
            </span>
          </li>
          <li className="flex items-start gap-2.5 text-[.9em] text-[var(--muted)]">
            <span aria-hidden="true" className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg bg-[var(--rose-soft)] text-[var(--rose)]">
              <Icon d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </span>
            <span>
              <strong className="block text-[var(--text)]">Privacidade protegida</strong>
              Não inclua telefone, e-mail ou diagnósticos.
            </span>
          </li>
          <li className="flex items-start gap-2.5 text-[.9em] text-[var(--muted)]">
            <span aria-hidden="true" className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg bg-[#dcfce7] text-[#14532d]">
              <Icon d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21 7 14.2 2 9.3l6.9-1z" />
            </span>
            <span>
              <strong className="block text-[var(--text)]">Foco em talentos</strong>
              Destaque competências, entregas e aprendizados.
            </span>
          </li>
        </ul>
      </section>
    </div>
  )
}
