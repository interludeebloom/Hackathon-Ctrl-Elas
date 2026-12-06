import { useState, type FormEvent } from 'react'
import type { MentorRole } from './Mentorship'
import type { Mentor } from './people'
import { box, button, field, heading, initials, personalData, primary } from './ui'

export type CheckEntry = {
  support: string
  welcome: string
  note?: string
  date: string
}

export const milestones = ['Semana 1', 'Mês 1', 'Mês 3']

const milestoneInfo: Record<string, { stage: string; focus: string; prompt: string }> = {
  'Semana 1': {
    stage: 'Primeiros dias',
    focus: 'Acessos, boas-vindas e adaptações iniciais',
    prompt: 'Verifique se os recursos de acessibilidade e combinados iniciais já estão disponíveis desde o primeiro dia.',
  },
  'Mês 1': {
    stage: 'Adaptação na equipe',
    focus: 'Rotina, entregas e comunicação diária',
    prompt: 'Avalie como está o ritmo de trabalho com a equipe e se alguma adaptação precisa de ajuste prático.',
  },
  'Mês 3': {
    stage: 'Consolidação',
    focus: 'Autonomia, feedbacks e próximos passos',
    prompt: 'Registre como você se sente após os três primeiros meses e o que ajudou no seu desenvolvimento.',
  },
}

const supportOptions = ['Sim', 'Em parte', 'Ainda não', 'Não pedi adaptação']
const welcomeOptions = ['Sim', 'Em parte', 'Não']

type Props = {
  hired: boolean
  companyName: string
  communityMentor?: Mentor
  companyMentor?: Mentor
  unreadCommunity: number
  unreadCompany: number
  checks: Record<string, CheckEntry>
  onSaveCheck: (milestone: string, entry: CheckEntry, finished: boolean) => void
  onOpenChat: (role: MentorRole) => void
  onStatus: (msg: string) => void
}

function StatusBadge({ done, active }: { done: boolean; active: boolean }) {
  if (done) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-[var(--rose)]/30 bg-[var(--rose-soft)] px-2.5 py-0.5 text-xs font-bold text-[var(--rose)]">
        <span aria-hidden="true">✓</span> Concluído
      </span>
    )
  }
  if (active) {
    return (
      <span className="inline-flex items-center rounded-full bg-[var(--blue-soft)] px-2.5 py-0.5 text-xs font-bold text-[var(--blue)]">
        Em foco
      </span>
    )
  }
  return (
    <span className="inline-flex items-center rounded-full bg-[var(--soft)] px-2.5 py-0.5 text-xs font-bold text-[var(--muted)]">
      Pendente
    </span>
  )
}

export default function FollowUp({
  hired,
  companyName,
  communityMentor,
  companyMentor,
  unreadCommunity,
  unreadCompany,
  checks,
  onSaveCheck,
  onOpenChat,
  onStatus,
}: Props) {
  const [milestone, setMilestone] = useState('Semana 1')
  const [support, setSupport] = useState(checks['Semana 1']?.support ?? 'Sim')
  const [welcome, setWelcome] = useState(checks['Semana 1']?.welcome ?? 'Sim')
  const [note, setNote] = useState(checks['Semana 1']?.note ?? '')
  const [noteError, setNoteError] = useState('')

  const doneCount = milestones.filter((m) => Boolean(checks[m])).length
  const allChecksDone = doneCount === milestones.length
  const progressPct = Math.round((doneCount / milestones.length) * 100)
  const currentInfo = milestoneInfo[milestone] ?? milestoneInfo['Semana 1']

  function selectMilestone(next: string) {
    setMilestone(next)
    setSupport(checks[next]?.support ?? 'Ainda não')
    setWelcome(checks[next]?.welcome ?? 'Sim')
    setNote(checks[next]?.note ?? '')
    setNoteError('')
  }

  function submitCheckIn(e: FormEvent) {
    e.preventDefault()
    if (allChecksDone) return
    const trimmed = note.trim()
    const flagged = personalData(trimmed)
    if (flagged) {
      const msg = `Por segurança, remova ${flagged} da observação antes de salvar.`
      setNoteError(msg)
      onStatus(msg)
      return
    }
    setNoteError('')
    const today = new Date().toLocaleDateString('pt-BR')
    const entry: CheckEntry = {
      support,
      welcome,
      ...(trimmed ? { note: trimmed } : {}),
      date: today,
    }
    const nextMap = { ...checks, [milestone]: entry }
    const finished = milestones.every((m) => Boolean(nextMap[m]))
    onSaveCheck(milestone, entry, finished)

    if (!finished) {
      const nextPending = milestones.find((m) => m !== milestone && !nextMap[m])
      if (nextPending) {
        selectMilestone(nextPending)
      }
    }
  }

  const completedList = milestones.filter((m) => Boolean(checks[m]))

  return (
    <div className="grid gap-6">
      <section className={`${box} grid gap-5`}>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="grid max-w-2xl gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${
                  hired
                    ? 'border border-[var(--rose)]/30 bg-[var(--rose-soft)] text-[var(--rose)]'
                    : 'bg-[var(--blue-soft)] text-[var(--blue)]'
                }`}
              >
                {hired ? 'Contratação confirmada' : 'Jornada de integração ativa'}
              </span>
              {companyName && (
                <span className="inline-flex items-center rounded-full border border-[var(--line)] bg-[var(--soft)] px-3 py-1 text-xs font-bold text-[var(--muted)]">
                  {companyName}
                </span>
              )}
            </div>
            <h2 className={heading}>Seus primeiros 90 dias com apoio dedicado</h2>
            <p className="text-[.98em] leading-relaxed text-[var(--muted)]">
              Acompanhe suas adaptações em três marcos importantes. Você tem escuta confidencial na comunidade e apoio prático dentro da empresa.
            </p>
          </div>

          <div className="grid justify-items-start gap-1 rounded-2xl border border-[var(--line)] bg-[var(--soft)] px-4 py-3 sm:justify-items-end">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
              Progresso dos marcos
            </span>
            <p className="text-xl font-extrabold text-[var(--text)]">
              {doneCount} de {milestones.length}{' '}
              <span className="text-sm font-semibold text-[var(--muted)]">({progressPct}%)</span>
            </p>
          </div>
        </div>

        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={milestones.length}
          aria-valuenow={doneCount}
          aria-label="Progresso dos check-ins de acompanhamento"
          className="grid grid-cols-3 gap-2"
        >
          {milestones.map((m) => {
            const done = Boolean(checks[m])
            return (
              <div
                key={m}
                className={`h-2.5 rounded-full transition-colors ${
                  done
                    ? 'bg-[var(--rose)]'
                    : m === milestone
                      ? 'bg-[var(--blue)]'
                      : 'bg-[var(--line)]'
                }`}
              />
            )
          })}
        </div>

        <div className="grid gap-3 md:grid-cols-3" role="group" aria-label="Marcos do acompanhamento">
          {milestones.map((m, index) => {
            const info = milestoneInfo[m]
            const done = Boolean(checks[m])
            const active = milestone === m
            return (
              <button
                key={m}
                type="button"
                aria-pressed={active}
                onClick={() => selectMilestone(m)}
                className={`grid min-h-11 gap-2 rounded-2xl border p-4 text-left transition ${
                  active
                    ? 'border-[var(--blue)] bg-[var(--blue-soft)]/45 ring-2 ring-[var(--blue)]/20'
                    : done
                      ? 'border-[var(--rose)]/40 bg-[var(--rose-soft)]/45 hover:bg-[var(--rose-soft)]/75'
                      : 'border-[var(--line)] bg-[var(--surface)] hover:bg-[var(--soft)]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                    Etapa {index + 1} · {info.stage}
                  </span>
                  <StatusBadge done={done} active={active} />
                </div>
                <span className="text-base font-extrabold text-[var(--text)]">{m}</span>
                <span className="text-[.88em] leading-snug text-[var(--muted)]">{info.focus}</span>
              </button>
            )
          })}
        </div>
      </section>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.65fr)_minmax(290px,1fr)]">
        <div className="grid gap-6">
          <form onSubmit={submitCheckIn} className={`${box} grid gap-5`}>
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--line)] pb-4">
              <div className="grid gap-1">
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[var(--rose)]/30 bg-[var(--rose-soft)] px-3 py-1 text-xs font-bold text-[var(--rose)]">
                  Sigilo garantido
                </span>
                <h2 className="mt-1 text-[1.25em] font-extrabold text-[var(--text)]">
                  Check-in privado · {milestone}
                </h2>
                <p className="text-[.94em] text-[var(--muted)]">{currentInfo.prompt}</p>
              </div>
            </div>

            <div className="rounded-xl border border-[var(--line)] bg-[var(--soft)] px-4 py-3 text-[.9em] text-[var(--muted)]">
              <strong className="text-[var(--text)]">Quem vê suas respostas:</strong> somente você e sua madrinha da comunidade têm acesso. Seus relatos são confidenciais.
            </div>

            {allChecksDone && (
              <div
                role="status"
                className="rounded-2xl border border-[var(--rose)]/30 bg-[var(--rose-soft)] px-4 py-3 text-[.95em] font-semibold text-[var(--rose)]"
              >
                Todos os três check-ins do acompanhamento (Semana 1, Mês 1 e Mês 3) foram concluídos e registrados com segurança.
              </div>
            )}

            <fieldset className="grid gap-2.5" disabled={allChecksDone}>
              <legend className="font-bold text-[var(--text)]">
                1. A adaptação combinada foi atendida?
              </legend>
              <div className="grid gap-2 sm:grid-cols-2">
                {supportOptions.map((option) => {
                  const selected = support === option
                  return (
                    <label
                      key={option}
                      className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border px-4 py-2.5 font-semibold transition focus-within:outline-3 focus-within:outline-[var(--accent)] focus-within:outline-offset-2 ${
                        selected
                          ? 'border-[var(--blue)] bg-[var(--blue-soft)] text-[var(--blue)]'
                          : 'border-[var(--line)] bg-[var(--surface)] text-[var(--text)] hover:bg-[var(--soft)]'
                      } ${allChecksDone ? 'cursor-default opacity-80' : ''}`}
                    >
                      <input
                        type="radio"
                        name="support-met"
                        value={option}
                        checked={selected}
                        onChange={() => setSupport(option)}
                        className="sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={`flex size-4 shrink-0 items-center justify-center rounded-full border ${
                          selected
                            ? 'border-[var(--blue)] bg-[var(--blue)]'
                            : 'border-[var(--muted)] bg-[var(--surface)]'
                        }`}
                      >
                        {selected && <span className="size-1.5 rounded-full bg-[var(--on)]" />}
                      </span>
                      <span>{option}</span>
                    </label>
                  )
                })}
              </div>
            </fieldset>

            <fieldset className="grid gap-2.5" disabled={allChecksDone}>
              <legend className="font-bold text-[var(--text)]">
                2. Você se sentiu acolhida pela equipe?
              </legend>
              <div className="grid gap-2 sm:grid-cols-3">
                {welcomeOptions.map((option) => {
                  const selected = welcome === option
                  return (
                    <label
                      key={option}
                      className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border px-4 py-2.5 font-semibold transition focus-within:outline-3 focus-within:outline-[var(--accent)] focus-within:outline-offset-2 ${
                        selected
                          ? 'border-[var(--rose)] bg-[var(--rose-soft)] text-[var(--rose)]'
                          : 'border-[var(--line)] bg-[var(--surface)] text-[var(--text)] hover:bg-[var(--soft)]'
                      } ${allChecksDone ? 'cursor-default opacity-80' : ''}`}
                    >
                      <input
                        type="radio"
                        name="team-welcome"
                        value={option}
                        checked={selected}
                        onChange={() => setWelcome(option)}
                        className="sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={`flex size-4 shrink-0 items-center justify-center rounded-full border ${
                          selected
                            ? 'border-[var(--rose)] bg-[var(--rose)]'
                            : 'border-[var(--muted)] bg-[var(--surface)]'
                        }`}
                      >
                        {selected && <span className="size-1.5 rounded-full bg-[var(--on)]" />}
                      </span>
                      <span>{option}</span>
                    </label>
                  )
                })}
              </div>
            </fieldset>

            <label className="grid gap-1.5 font-bold text-[var(--text)]">
              <span>3. Observação privada para sua madrinha (opcional)</span>
              <span className="text-[.88em] font-normal text-[var(--muted)]">
                Conte o que funcionou bem ou se precisa de ajuda com alguma adaptação. Evite incluir CPF, telefone ou e-mail pessoal.
              </span>
              <textarea
                rows={3}
                disabled={allChecksDone}
                value={note}
                onChange={(e) => {
                  setNote(e.target.value)
                  if (noteError) setNoteError('')
                }}
                placeholder="Ex.: As legendas nas reuniões diárias estão funcionando bem, mas gostaria de alinhar pausas mais curtas..."
                className={`${field} py-3`}
              />
            </label>

            {noteError && (
              <p
                role="alert"
                className="rounded-xl border border-[var(--rose)]/40 bg-[var(--rose-soft)] px-4 py-2.5 text-sm font-bold text-[var(--rose)]"
              >
                {noteError}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="submit"
                disabled={allChecksDone}
                className={
                  allChecksDone
                    ? 'min-h-11 justify-self-start rounded-full bg-[var(--rose)] px-6 py-3 font-bold text-[var(--on)]'
                    : `justify-self-start ${primary}`
                }
              >
                {allChecksDone
                  ? '✓ Check-in concluído'
                  : checks[milestone]
                    ? `Atualizar ${milestone.toLowerCase()}`
                    : `Registrar check-in (${milestone})`}
              </button>
              {!allChecksDone && checks[milestone] && (
                <span className="text-sm font-semibold text-[var(--rose)]">
                  Já registrado em {checks[milestone].date}. Você pode atualizar antes de concluir todos os marcos.
                </span>
              )}
            </div>
          </form>

          <section className={`${box} grid gap-4`} aria-label="Histórico de check-ins">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-[1.15em] font-extrabold text-[var(--text)]">
                Histórico de check-ins
              </h2>
              <span className="text-sm font-semibold text-[var(--muted)]">
                {completedList.length} {completedList.length === 1 ? 'registro salvo' : 'registros salvos'}
              </span>
            </div>

            {completedList.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[var(--line)] bg-[var(--soft)] p-5 text-[var(--muted)]">
                Nenhum check-in registrado ainda. Preencha o formulário da <strong>Semana 1</strong> acima para iniciar seu acompanhamento.
              </div>
            ) : (
              <div className="grid gap-3">
                {completedList.map((m) => {
                  const item = checks[m]
                  return (
                    <article
                      key={m}
                      className="grid gap-2.5 rounded-2xl border border-[var(--line)] bg-[var(--soft)] p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-base font-extrabold text-[var(--text)]">{m}</span>
                          <span className="rounded-full border border-[var(--rose)]/30 bg-[var(--rose-soft)] px-2.5 py-0.5 text-xs font-bold text-[var(--rose)]">
                            ✓ Registrado
                          </span>
                        </div>
                        <span className="text-xs font-semibold text-[var(--muted)]">{item.date}</span>
                      </div>

                      <div className="flex flex-wrap gap-2 text-sm">
                        <span className="rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 py-1 font-semibold">
                          Adaptação atendida: <strong className="text-[var(--blue)]">{item.support}</strong>
                        </span>
                        <span className="rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 py-1 font-semibold">
                          Acolhimento: <strong className="text-[var(--rose)]">{item.welcome}</strong>
                        </span>
                      </div>

                      {item.note && (
                        <p className="rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3.5 py-2.5 text-[.92em] leading-relaxed text-[var(--text)]">
                          {item.note}
                        </p>
                      )}
                    </article>
                  )
                })}
              </div>
            )}
          </section>
        </div>

        <aside className="grid gap-4 lg:sticky lg:top-24" aria-label="Sua rede de apoio">
          <div className={`${box} grid gap-4`}>
            <div className="grid gap-1">
              <h2 className="text-[1.15em] font-extrabold text-[var(--text)]">Sua rede de apoio</h2>
              <p className="text-[.9em] text-[var(--muted)]">
                Converse com quem acompanha cada parte da sua jornada.
              </p>
            </div>

            {companyMentor && (
              <article className="grid gap-3 rounded-2xl border border-[var(--blue)]/30 bg-[var(--blue-soft)]/35 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[var(--blue-soft)] px-3 py-1 text-xs font-bold text-[var(--blue)]">
                    Apoio interno · Empresa
                  </span>
                  {unreadCompany > 0 && (
                    <span className="rounded-full bg-[var(--blue)] px-2.5 py-0.5 text-xs font-bold text-[var(--on)]">
                      {unreadCompany} nova
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="grid size-11 shrink-0 place-items-center rounded-full bg-[var(--blue)] font-bold text-[var(--on)]"
                  >
                    {initials(companyMentor.name)}
                  </span>
                  <div className="min-w-0">
                    <h3 className="truncate font-extrabold text-[var(--text)]">{companyMentor.name}</h3>
                    <p className="truncate text-xs font-semibold text-[var(--muted)]">{companyMentor.area}</p>
                  </div>
                </div>

                <p className="text-[.9em] leading-relaxed text-[var(--muted)]">
                  Apresenta a equipe, ajuda nas dúvidas da rotina e encaminha pedidos de adaptação junto à empresa.
                </p>

                <button
                  type="button"
                  onClick={() => onOpenChat('empresa')}
                  className={`${button} w-full border-[var(--blue)]/40 text-[var(--blue)]`}
                >
                  Conversar com {companyMentor.name.split(' ')[0]}
                </button>
              </article>
            )}

            {communityMentor && (
              <article className="grid gap-3 rounded-2xl border border-[var(--rose)]/35 bg-[var(--rose-soft)]/45 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-[var(--rose)]/30 bg-[var(--surface)] px-3 py-1 text-xs font-bold text-[var(--rose)]">
                    Escuta independente · Sigilosa
                  </span>
                  {unreadCommunity > 0 && (
                    <span className="rounded-full bg-[var(--rose)] px-2.5 py-0.5 text-xs font-bold text-[var(--on)]">
                      {unreadCommunity} {unreadCommunity === 1 ? 'nova' : 'novas'}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="grid size-11 shrink-0 place-items-center rounded-full bg-[var(--rose)] font-bold text-[var(--on)]"
                  >
                    {initials(communityMentor.name)}
                  </span>
                  <div className="min-w-0">
                    <h3 className="truncate font-extrabold text-[var(--text)]">{communityMentor.name}</h3>
                    <p className="truncate text-xs font-semibold text-[var(--muted)]">{communityMentor.area}</p>
                  </div>
                </div>

                <p className="text-[.9em] leading-relaxed text-[var(--muted)]">
                  Escuta sem vínculo com a empresa, revisa seus combinados e acompanha seu bem-estar em sigilo.
                </p>

                <button
                  type="button"
                  onClick={() => onOpenChat('comunidade')}
                  className="min-h-11 w-full rounded-full bg-[var(--rose)] px-6 py-2 text-center font-bold text-[var(--on)] hover:brightness-110"
                >
                  Conversar com {communityMentor.name.split(' ')[0]}
                </button>
              </article>
            )}
          </div>

          <div className="rounded-2xl border border-[var(--line)] bg-[var(--soft)] p-4 text-[.88em] leading-relaxed text-[var(--muted)]">
            <strong className="text-[var(--text)]">Dica de acompanhamento:</strong> se alguma adaptação combinada na contratação ainda estiver pendente após a primeira semana, registre no check-in e fale com sua madrinha da comunidade.
          </div>
        </aside>
      </div>
    </div>
  )
}
