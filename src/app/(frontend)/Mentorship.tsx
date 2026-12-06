import { useEffect, useId, useRef, useState } from 'react'
import { mentors, type Mentor } from './people'
import { box, button, initials, primary } from './ui'

export type Message = {
  mine: boolean
  text: string
  time?: string
  file?: { name: string; url: string }
}

export type MentorRole = 'comunidade' | 'empresa'

export type MentorSlot = {
  role: MentorRole
  label: string
  shortLabel: string
  mentor?: Mentor
  messages: Message[]
  unread: number
  send: (m: Message) => void
  fixed?: boolean
}

const Avatar = ({ name, blue, size = 'lg' }: { name: string; blue?: boolean; size?: 'sm' | 'md' | 'lg' }) => {
  const dims =
    size === 'sm' ? 'size-10 text-[.95em]' : size === 'md' ? 'size-12 text-[1.05em]' : 'size-16 text-[1.2em]'
  return (
    <span
      aria-hidden="true"
      className={`grid shrink-0 place-items-center rounded-full font-bold ${dims} ${blue ? 'bg-[var(--blue-soft)] text-[var(--blue)]' : 'bg-[var(--rose-soft)] text-[var(--rose)]'}`}
    >
      {initials(name)}
    </span>
  )
}

const disclaimer =
  'A madrinha oferece orientação, troca de experiências e incentivo profissional. Ela não substitui profissionais de saúde, assistência jurídica ou outros serviços especializados.'

function nowTime() {
  return new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
}

const norm = (t: string) => t.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

export function MentorPhone({
  slots,
  activeRole,
  onSelectRole,
  find,
  leave,
  blocked,
  screen,
  openKey,
  onClose,
  userName,
  userPhoto,
}: {
  slots: [MentorSlot, MentorSlot]
  activeRole: MentorRole
  onSelectRole: (r: MentorRole) => void
  find: () => void
  leave: () => void
  blocked?: boolean
  screen?: 'list' | 'chat'
  openKey?: number
  onClose?: () => void
  userName?: string
  userPhoto?: string
}) {
  const [viewMode, setViewMode] = useState<'list' | 'chat'>(screen ?? 'list')
  const [search, setSearch] = useState('')
  const [tab, setTab] = useState<'todas' | MentorRole>('todas')
  const [text, setText] = useState('')
  const [file, setFile] = useState<Message['file']>()
  const [reset, setReset] = useState(0)
  const listRef = useRef<HTMLDivElement>(null)
  const inputId = useId()
  const searchId = useId()

  useEffect(() => {
    setViewMode(screen ?? 'list')
    setSearch('')
    setTab('todas')
  }, [screen, openKey])

  const active = slots.find(s => s.role === activeRole) ?? slots[0]
  const fixed = active.role === 'empresa'
  const mentor = active.mentor
  const messages = active.messages

  useEffect(() => {
    setText('')
    setFile(undefined)
    setReset(r => r + 1)
  }, [activeRole, mentor?.name])

  useEffect(() => {
    if (viewMode !== 'chat') return
    const el = listRef.current
    if (!el) return
    const reduced = Boolean(blocked) || window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollTo({ top: el.scrollHeight, behavior: reduced ? 'auto' : 'smooth' })
  }, [messages.length, activeRole, viewMode, blocked])

  const canSend = Boolean(text.trim() || file)

  function submit() {
    if (!canSend || !mentor) return
    active.send({ mine: true, text: text.trim(), time: nowTime(), file })
    setText('')
    setFile(undefined)
    setReset(r => r + 1)
  }

  const q = norm(search.trim())
  const visibleSlots = slots.filter(s => {
    if (tab !== 'todas' && s.role !== tab) return false
    if (!q) return true
    const lastText = s.messages[s.messages.length - 1]?.text ?? ''
    return norm(`${s.mentor?.name ?? ''} ${s.label} ${lastText}`).includes(q)
  })

  const statusTone =
    viewMode === 'list'
      ? 'bg-[var(--surface)] text-[var(--text)]'
      : fixed
        ? 'bg-[var(--blue)] text-[var(--on)]'
        : 'bg-[var(--rose)] text-[var(--on)]'

  return (
    <div className="relative mx-auto h-[min(calc(100dvh-11.5rem),42rem)] min-h-[35rem] w-[min(86vw,19rem)] min-w-0">
      <span aria-hidden="true" className="hidden sm:block absolute top-[5rem] -left-[3px] h-5 w-[3px] rounded-l-sm bg-[var(--deep)]" />
      <span aria-hidden="true" className="hidden sm:block absolute top-[7.25rem] -left-[3px] h-9 w-[3px] rounded-l-sm bg-[var(--deep)]" />
      <span aria-hidden="true" className="hidden sm:block absolute top-[10rem] -left-[3px] h-9 w-[3px] rounded-l-sm bg-[var(--deep)]" />
      <span aria-hidden="true" className="hidden sm:block absolute top-[8rem] -right-[3px] h-12 w-[3px] rounded-r-sm bg-[var(--deep)]" />

      <div className="flex h-full w-full rounded-[2.85rem] bg-[var(--deep)] p-[9px] shadow-[0_24px_60px_-15px_rgba(36,50,71,0.55)] ring-1 ring-[var(--deep-line)]">
        <div className="relative flex h-full w-full min-w-0 flex-col overflow-hidden rounded-[2.25rem] bg-[var(--surface)] text-[var(--text)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-1/2 z-10 flex h-5 w-28 -translate-x-1/2 items-center justify-center gap-2 rounded-b-2xl bg-[var(--deep)]"
          >
            <span className="h-1 w-10 rounded-full bg-[var(--deep-line)]/80" />
            <span className="size-1.5 rounded-full bg-[var(--deep-line)]/90" />
          </div>

          <div
            aria-hidden="true"
            className={`flex shrink-0 items-center justify-between px-5 pt-2 pb-1.5 text-[.72em] font-bold leading-none ${statusTone}`}
          >
            <span>9:41</span>
            <span className="flex items-center gap-1.5">
              <svg viewBox="0 0 18 12" className="h-2.5 w-3.5" fill="currentColor">
                <rect x="0" y="8" width="2.5" height="4" rx="0.6" />
                <rect x="4" y="5.5" width="2.5" height="6.5" rx="0.6" />
                <rect x="8" y="3" width="2.5" height="9" rx="0.6" />
                <rect x="12" y="0.5" width="2.5" height="11.5" rx="0.6" />
              </svg>
              <svg viewBox="0 0 16 12" className="h-2.5 w-3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                <path d="M1.5 4.2a9.5 9.5 0 0 1 13 0" />
                <path d="M4.2 7a5.6 5.6 0 0 1 7.6 0" />
                <circle cx="8" cy="10" r="1" fill="currentColor" stroke="none" />
              </svg>
              <svg viewBox="0 0 20 12" className="h-2.5 w-4" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="1" y="1.5" width="15" height="9" rx="2" />
                <rect x="3" y="3.5" width="10" height="5" rx="0.8" fill="currentColor" stroke="none" />
                <path d="M17.5 4.5v3" strokeLinecap="round" />
              </svg>
            </span>
          </div>

      {viewMode === 'list' ? (
        <>
          <header className="flex shrink-0 items-center gap-2.5 px-4 pt-2 pb-2">
            {userPhoto ? (
              <img src={userPhoto} alt="" className="size-9 shrink-0 rounded-full object-cover" />
            ) : (
              <span
                aria-hidden="true"
                className="grid size-9 shrink-0 place-items-center rounded-full bg-[var(--rose-soft)] text-[.85em] font-bold text-[var(--rose)]"
              >
                {initials(userName || 'Você')}
              </span>
            )}
            <h2 className="min-w-0 flex-1 truncate text-[1.15em] font-bold leading-tight">Minhas madrinhas</h2>
            {onClose && (
              <button
                type="button"
                aria-label="Fechar celular de conversas"
                onClick={onClose}
                className="grid size-10 shrink-0 place-items-center rounded-full text-[var(--muted)] transition-colors hover:bg-[var(--tint)] hover:text-[var(--text)]"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  className="size-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M5 5l10 10M15 5 5 15" />
                </svg>
              </button>
            )}
          </header>

          <div className="grid shrink-0 gap-2 px-4 pb-1">
            <div className="relative flex items-center">
              <span aria-hidden="true" className="pointer-events-none absolute left-3 text-[var(--muted)]">
                <svg viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <circle cx="9" cy="9" r="5.5" />
                  <path d="m13.5 13.5 3 3" />
                </svg>
              </span>
              <label htmlFor={searchId} className="sr-only">
                Buscar conversa
              </label>
              <input
                id={searchId}
                type="search"
                placeholder="Buscar conversa..."
                className="min-h-10 w-full rounded-xl border border-[var(--soft)] bg-[var(--bg)] pr-3 pl-9 text-[.88em] text-[var(--text)] placeholder:text-[var(--muted)]"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>

            <div role="group" aria-label="Filtrar conversas" className="flex gap-4 border-b border-[var(--soft)] text-[.85em] font-bold">
              {(
                [
                  ['todas', 'Todas'],
                  ['comunidade', 'Comunidade'],
                  ['empresa', 'Empresa'],
                ] as const
              ).map(([id, label]) => {
                const selected = tab === id
                const borderClass =
                  id === 'empresa'
                    ? 'border-[var(--blue)] text-[var(--blue)]'
                    : id === 'comunidade'
                      ? 'border-[var(--rose)] text-[var(--rose)]'
                      : 'border-[var(--accent)] text-[var(--accent)]'
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setTab(id)}
                    className={`min-h-10 border-b-2 px-0.5 transition-colors ${
                      selected ? borderClass : 'border-transparent text-[var(--muted)] hover:text-[var(--text)]'
                    }`}
                  >
                    {label}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-[var(--soft)]">
            {visibleSlots.length === 0 ? (
              <p className="p-5 text-center text-[.88em] text-[var(--muted)]">Nenhuma conversa encontrada.</p>
            ) : (
              visibleSlots.map(s => {
                const isBlue = s.role === 'empresa'
                const last = s.messages[s.messages.length - 1]
                const preview = last?.text || (last?.file ? `Anexo: ${last.file.name}` : 'Toque para iniciar a conversa')

                if (!s.mentor) {
                  return (
                    <div key={s.role} className="grid justify-items-start gap-2 px-4 py-4">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[.72em] font-semibold ${
                          isBlue ? 'bg-[var(--blue-soft)] text-[var(--blue)]' : 'bg-[var(--rose-soft)] text-[var(--rose)]'
                        }`}
                      >
                        {s.label}
                      </span>
                      <p className="text-[.88em] leading-snug text-[var(--muted)]">
                        {isBlue
                          ? 'Sua empresa ainda não indicou uma madrinha.'
                          : 'Você ainda não escolheu uma madrinha na comunidade.'}
                      </p>
                      {!isBlue && (
                        <button
                          type="button"
                          onClick={find}
                          className="min-h-10 rounded-full bg-[var(--rose)] px-4 text-[.82em] font-bold text-[var(--on)] hover:brightness-110"
                        >
                          Encontrar uma madrinha
                        </button>
                      )}
                    </div>
                  )
                }

                return (
                  <button
                    key={s.role}
                    type="button"
                    onClick={() => {
                      onSelectRole(s.role)
                      setViewMode('chat')
                    }}
                    className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-[var(--bg)]"
                  >
                    <div className="relative shrink-0">
                      <Avatar name={s.mentor.name} blue={isBlue} size="md" />
                      {s.unread > 0 && (
                        <span
                          aria-label={`${s.unread} ${s.unread === 1 ? 'mensagem nova' : 'mensagens novas'}`}
                          className={`absolute -top-1 -right-1 grid min-w-5 place-items-center rounded-full px-1.5 py-0.5 text-[.72em] leading-none font-bold text-[var(--on)] ring-2 ring-[var(--surface)] ${
                            isBlue ? 'bg-[var(--blue)]' : 'bg-[var(--rose)]'
                          }`}
                        >
                          {s.unread}
                        </span>
                      )}
                    </div>

                    <div className="grid min-w-0 flex-1 gap-0.5">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="truncate text-[.95em] font-bold text-[var(--text)]">{s.mentor.name}</span>
                        {last?.time && <span className="shrink-0 text-[.75em] text-[var(--muted)]">{last.time}</span>}
                      </div>
                      <p className="truncate text-[.85em] text-[var(--muted)]">{preview}</p>
                      <span
                        className={`mt-0.5 w-fit rounded-full px-2 py-0.5 text-[.72em] font-semibold ${
                          isBlue ? 'bg-[var(--blue-soft)] text-[var(--blue)]' : 'bg-[var(--rose-soft)] text-[var(--rose)]'
                        }`}
                      >
                        {s.label}
                      </span>
                    </div>
                  </button>
                )
              })
            )}
          </div>

          <p className="shrink-0 border-t border-[var(--soft)] bg-[var(--bg)] px-4 py-2.5 text-[.75em] leading-snug text-[var(--muted)]">
            {disclaimer}
          </p>
        </>
      ) : (
        <>
          <header
            className={`flex shrink-0 items-center gap-2 px-3 pt-1 pb-2.5 text-[var(--on)] ${
              fixed ? 'bg-[var(--blue)]' : 'bg-[var(--rose)]'
            }`}
          >
            <button
              type="button"
              aria-label="Voltar para a lista de conversas"
              onClick={() => setViewMode('list')}
              className="grid size-10 shrink-0 place-items-center rounded-full hover:bg-white/15"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                className="size-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12.5 15 7.5 10l5-5" />
              </svg>
            </button>

            {mentor ? (
              <>
                <Avatar name={mentor.name} blue={fixed} size="sm" />
                <div className="min-w-0 flex-1">
                  <h2 className="truncate text-[1em] font-bold leading-tight">{mentor.name}</h2>
                  <p className="truncate text-[.78em] opacity-90">{active.label}</p>
                </div>
              </>
            ) : (
              <h2 className="min-w-0 flex-1 truncate text-[1em] font-bold">{active.label}</h2>
            )}

            {onClose && (
              <button
                type="button"
                aria-label="Fechar chat"
                onClick={onClose}
                className="grid size-10 shrink-0 place-items-center rounded-full hover:bg-white/15"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  className="size-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M5 5l10 10M15 5 5 15" />
                </svg>
              </button>
            )}
          </header>

          {!mentor ? (
            <div className="grid flex-1 content-center justify-items-start gap-3 bg-[var(--bg)] p-5">
              <h2 className="text-[1.1em] font-bold">
                {fixed ? 'Sua empresa ainda não indicou uma madrinha.' : 'Você ainda não tem uma madrinha.'}
              </h2>
              <p className="text-[.9em] leading-relaxed text-[var(--muted)]">
                {fixed
                  ? 'A madrinha da empresa é indicada por ela e apresenta a equipe, o ambiente e os combinados de adaptação.'
                  : disclaimer}
              </p>
              {!fixed && (
                <button type="button" className={primary} onClick={find}>
                  Encontrar uma madrinha
                </button>
              )}
            </div>
          ) : (
            <>
              <p className="shrink-0 border-b border-[var(--soft)] bg-[var(--surface)] px-3.5 py-2 text-[.78em] text-[var(--muted)]">
                {mentor.bio}
              </p>

              <div
                ref={listRef}
                tabIndex={0}
                aria-label={`Conversa com ${mentor.name}`}
                className="flex-1 min-w-0 overflow-y-auto overflow-x-hidden bg-[var(--bg)] px-3 py-3"
              >
                <ol aria-label="Histórico de mensagens" aria-live="polite" className="grid gap-2.5">
                  {messages.map((m, i) => (
                    <li
                      key={i}
                      className={`max-w-[86%] min-w-0 rounded-2xl px-3 py-2 text-[var(--text)] ${
                        m.mine
                          ? `justify-self-end rounded-tr-sm border ${fixed ? 'border-[var(--blue)]/25 bg-[var(--blue-soft)]' : 'border-[var(--rose)]/25 bg-[var(--rose-soft)]'}`
                          : 'justify-self-start rounded-tl-sm border border-[var(--soft)] bg-[var(--surface)]'
                      }`}
                    >
                      <p
                        className={
                          m.mine
                            ? 'sr-only'
                            : `mb-0.5 text-[.75em] font-bold ${fixed ? 'text-[var(--blue)]' : 'text-[var(--rose)]'}`
                        }
                      >
                        {m.mine ? 'Você' : mentor.name}
                      </p>
                      {m.text && <p className="whitespace-pre-wrap break-words text-[.9em] leading-relaxed">{m.text}</p>}
                      {m.file && (
                        <a
                          className="mt-1.5 inline-flex max-w-full items-center gap-1.5 break-all rounded-lg border border-[var(--soft)] bg-[var(--surface)] px-2.5 py-1 text-[.8em] font-semibold text-[var(--text)] underline underline-offset-2"
                          href={m.file.url}
                          download={m.file.name}
                        >
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            className="size-3.5 shrink-0"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48" />
                          </svg>
                          <span>{m.file.name}</span>
                        </a>
                      )}
                      {m.time && (
                        <time className="mt-1 block text-right text-[.7em] text-[var(--muted)]">{m.time}</time>
                      )}
                    </li>
                  ))}
                </ol>
              </div>

              {!fixed && (
                <div className="flex shrink-0 items-center justify-center gap-4 border-t border-[var(--soft)] bg-[var(--surface)] px-3 py-1 text-[.78em]">
                  <button
                    type="button"
                    onClick={find}
                    className="min-h-9 font-bold text-[var(--accent)] underline underline-offset-4"
                  >
                    Trocar madrinha
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      leave()
                      setViewMode('list')
                    }}
                    className="min-h-9 font-bold text-[var(--muted)] underline underline-offset-4 hover:text-[var(--text)]"
                  >
                    Encerrar acompanhamento
                  </button>
                </div>
              )}

              <form
                className="grid shrink-0 gap-2 border-t border-[var(--soft)] bg-[var(--surface)] p-2.5"
                onSubmit={e => {
                  e.preventDefault()
                  submit()
                }}
              >
                {file && (
                  <div className="flex min-w-0 items-center justify-between gap-2 rounded-xl border border-[var(--soft)] bg-[var(--bg)] px-3 py-1 text-[.8em]">
                    <span className="truncate font-semibold">Anexo: {file.name}</span>
                    <button
                      type="button"
                      aria-label="Remover arquivo anexado"
                      onClick={() => {
                        setFile(undefined)
                        setReset(r => r + 1)
                      }}
                      className="min-h-9 shrink-0 rounded-lg px-2 font-bold text-[var(--rose)] hover:bg-[var(--rose-soft)]"
                    >
                      Remover
                    </button>
                  </div>
                )}

                <div className="flex min-w-0 items-end gap-1.5">
                  <label
                    title="Anexar arquivo"
                    className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg)] text-[var(--text)] hover:bg-[var(--tint)] focus-within:outline focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-current"
                  >
                    <input
                      key={reset}
                      type="file"
                      aria-label="Anexar arquivo (opcional)"
                      className="sr-only"
                      onChange={e => {
                        const f = e.target.files?.[0]
                        setFile(f ? { name: f.name, url: URL.createObjectURL(f) } : undefined)
                      }}
                    />
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="size-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48" />
                    </svg>
                  </label>

                  <label htmlFor={inputId} className="sr-only">
                    Escreva sua mensagem
                  </label>
                  <textarea
                    id={inputId}
                    rows={1}
                    placeholder="Mensagem..."
                    className="min-h-11 max-h-24 min-w-0 flex-1 resize-none rounded-2xl border border-[var(--line)] bg-[var(--bg)] px-3 py-2.5 text-[.9em] leading-snug text-[var(--text)] placeholder:text-[var(--muted)]"
                    value={text}
                    onChange={e => setText(e.target.value)}
                    onKeyDown={e => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault()
                        submit()
                      }
                    }}
                  />

                  <button
                    type="submit"
                    aria-label="Enviar mensagem"
                    disabled={!canSend}
                    className={`inline-flex min-h-11 shrink-0 items-center justify-center gap-1 rounded-full px-3 text-[.82em] font-bold text-[var(--on)] hover:brightness-110 disabled:opacity-45 ${fixed ? 'bg-[var(--blue)]' : 'bg-[var(--rose)]'}`}
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="size-4 shrink-0"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M22 2 11 13M22 2l-7 20-4-9-9-4Z" />
                    </svg>
                    <span>Enviar</span>
                  </button>
                </div>
              </form>
            </>
          )}
        </>
      )}

      <div aria-hidden="true" className="flex shrink-0 justify-center bg-[var(--surface)] py-2">
        <span className="h-1 w-28 rounded-full bg-[var(--deep)]/25" />
      </div>
        </div>
      </div>
    </div>
  )
}

export function Mentors({
  current,
  choose,
  exclude,
}: {
  current?: string
  choose: (name: string) => void
  exclude?: string
}) {
  return (
    <div className="grid gap-5">
      <p className="max-w-2xl">{disclaimer}</p>
      <div className="grid gap-5 md:grid-cols-3">
        {mentors
          .filter(m => m.name !== exclude)
          .map(m => (
            <article key={m.name} className={`lift ${box} grid content-start justify-items-start gap-3`}>
              <Avatar name={m.name} />
              <h2 className="text-[1.2em] font-bold">{m.name}</h2>
              <p className="font-bold">{m.area}</p>
              <p>{m.bio}</p>
              <button
                className={current === m.name ? button : primary}
                aria-label={`${current === m.name ? 'Conversar com' : 'Escolher'} ${m.name}`}
                onClick={() => choose(m.name)}
              >
                {current === m.name ? 'Conversar' : 'Escolher madrinha'}
              </button>
            </article>
          ))}
      </div>
    </div>
  )
}
