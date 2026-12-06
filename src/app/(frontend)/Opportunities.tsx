import { useState } from 'react'
import { SealMark } from './CompanyCard'
import { companies } from './data'
import type { Job, Profile } from './people'
import { box, button, field, heading, initials, primary, textButton } from './ui'

const norm = (t:string) => t.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase()
const terms = (t:string) => t.split(',').map(x=>x.trim()).filter(x=>x.length>2)

// Regras simples e transparentes. Só somam motivos: nenhuma informação exclui uma candidata ou uma vaga.
export function reasons(j:Job, p:Profile) {
  const text = norm(`${j.title} ${j.requirements} ${j.work} ${j.area}`)
  const list:string[] = []
  const skills = terms(p.skills).filter(s=>text.includes(norm(s)))
  if (skills.length) list.push(`Habilidades em comum: ${skills.join(', ')}.`)
  if (norm(j.area)===norm(p.area)) list.push(`É da sua área profissional (${j.area}).`)
  if (norm(p.experience).includes(norm(j.area))) list.push('Sua experiência cita essa área.')
  if (norm(p.education).includes(norm(j.area))) list.push('Sua formação se relaciona com a área.')
  if (terms(p.interests).some(s=>text.includes(norm(s)))) list.push('Combina com seus interesses.')
  if (j.mode===p.mode) list.push(`Modalidade preferida: ${j.mode}.`)
  if (j.mode!=='Remoto'&&p.city&&norm(j.location).includes(norm(p.city.split('·')[0].trim()))) list.push('Fica na sua cidade.')
  if (p.useNeeds) { const found = terms(p.needs).filter(n=>norm(j.access).includes(norm(n))); if (found.length) list.push(`Recursos que você autorizou considerar: ${found.join(', ')}.`) }
  return list
}

const jobKey = (j:Job) => `${j.company}::${j.title}::${j.date}`

export function JobCard({job:j,open,apply}:{job:Job;open:()=>void;apply:()=>void}) {
  const seal = companies.find(c=>c.name===j.company)?.seal
  return (
    <article className={`lift ${box} flex items-start gap-3.5`}>
      <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-xl bg-[var(--blue-soft)] font-bold text-[var(--accent)]">
        {initials(j.company)}
      </span>
      <div className="grid flex-1 gap-1.5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h3 className="text-[1.15em] font-bold leading-snug text-[var(--accent)]">{j.title}</h3>
            <p className="font-medium">{j.company}</p>
            <p className="text-[.9em] text-[var(--muted)]">{j.location} ({j.mode})</p>
          </div>
          {seal==='Selo concedido'&&<SealMark seal={seal}/>}
        </div>
        <p className="text-[.9em] font-bold text-[var(--rose)]">Acessibilidade: {j.access}</p>
        <div className="flex flex-wrap gap-2 pt-1">
          <button className={primary} aria-label={`Candidatar-se a ${j.title}`} onClick={apply}>Candidatar-se</button>
          <button className={button} aria-label={`Ver oportunidade ${j.title}`} onClick={open}>Ver oportunidade</button>
        </div>
      </div>
    </article>
  )
}

export default function Opportunities({active,jobs,profile,open,apply,editProfile,publish}:{active:boolean;jobs:Job[];profile:Profile;open:(j:Job)=>void;apply:(j:Job)=>void;editProfile:()=>void;publish:()=>void}) {
  const [view,setView] = useState<'all'|'recommended'|'saved'|'applied'>('all')
  const [query,setQuery] = useState('')
  const [locationQuery,setLocationQuery] = useState('')
  const [mode,setMode] = useState('')
  const [area,setArea] = useState('')
  const [onlySealed,setOnlySealed] = useState(false)
  const [sortBy,setSortBy] = useState<'relevance'|'recent'>('relevance')
  const [selectedKey,setSelectedKey] = useState('')
  const [savedKeys,setSavedKeys] = useState<string[]>([])
  const [appliedKeys,setAppliedKeys] = useState<string[]>([])
  const [hiddenKeys,setHiddenKeys] = useState<string[]>([])
  const [alertEnabled,setAlertEnabled] = useState(false)
  const [toast,setToast] = useState('')

  const notify = (msg:string) => {
    setToast(msg)
    setTimeout(()=>setToast(''),3500)
  }

  const toggleSave = (j:Job) => {
    const k = jobKey(j)
    const exists = savedKeys.includes(k)
    setSavedKeys(prev => exists ? prev.filter(x=>x!==k) : [...prev,k])
    notify(exists ? 'Vaga removida das salvas.' : 'Vaga salva na sua lista.')
  }

  const handleApply = (j:Job) => {
    const k = jobKey(j)
    if (!appliedKeys.includes(k)) setAppliedKeys(prev => [...prev,k])
    apply(j)
  }

  const hideJob = (j:Job) => {
    const k = jobKey(j)
    setHiddenKeys(prev => [...prev,k])
    notify(`Vaga "${j.title}" ocultada desta lista.`)
  }

  const copyJobLink = async (j:Job) => {
    const summary = `${j.title} — ${j.company} (${j.location} · ${j.mode}) | Acessa Elas`
    try {
      await navigator.clipboard.writeText(summary)
      notify('Resumo da vaga copiado para compartilhar.')
    } catch {
      notify('Não foi possível copiar automaticamente.')
    }
  }

  const clearFilters = () => {
    setQuery('')
    setLocationQuery('')
    setMode('')
    setArea('')
    setOnlySealed(false)
  }

  const visibleJobs = jobs.filter(j => !hiddenKeys.includes(jobKey(j)))
  const recommendedList = visibleJobs
    .map(j => ({job:j, why:reasons(j,profile)}))
    .filter(r => r.why.length > 0)
    .sort((a,b) => b.why.length - a.why.length)

  const pool =
    view === 'recommended' ? recommendedList.map(r => r.job) :
    view === 'saved' ? visibleJobs.filter(j => savedKeys.includes(jobKey(j))) :
    view === 'applied' ? visibleJobs.filter(j => appliedKeys.includes(jobKey(j))) :
    visibleJobs

  const filtered = pool
    .filter(j => {
      const q = norm(query.trim())
      const loc = norm(locationQuery.trim())
      const matchQuery = !q || norm(`${j.title} ${j.company} ${j.requirements} ${j.access} ${j.area}`).includes(q)
      const matchLoc = !loc || norm(`${j.location} ${j.mode}`).includes(loc)
      const matchMode = !mode || j.mode === mode
      const matchArea = !area || j.area === area
      const matchSeal = !onlySealed || companies.find(c=>c.name===j.company)?.seal === 'Selo concedido'
      return matchQuery && matchLoc && matchMode && matchArea && matchSeal
    })
    .sort((a,b) => {
      if (sortBy === 'relevance') return reasons(b,profile).length - reasons(a,profile).length
      return 0
    })

  const currentJob = filtered.find(j => jobKey(j) === selectedKey) ?? filtered[0]
  const currentKey = currentJob ? jobKey(currentJob) : ''
  const currentReasons = currentJob ? reasons(currentJob,profile) : []
  const currentCompany = currentJob ? companies.find(c => c.name === currentJob.company) : undefined
  const isSaved = currentJob ? savedKeys.includes(currentKey) : false
  const isApplied = currentJob ? appliedKeys.includes(currentKey) : false
  const profileSkills = terms(profile.skills)

  return (
    <div hidden={!active}>
      <div className="grid gap-6">
        {/* Topo estilo LinkedIn: abas de gestão + busca dupla (cargo e local) + pílulas rápidas */}
        <section aria-label="Painel de busca e navegação de vagas" className={`${box} grid gap-4`}>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--soft)] pb-3">
            <nav aria-label="Categorias de vagas" className="flex flex-wrap gap-2">
              {([
                ['all', `Todas (${visibleJobs.length})`],
                ['recommended', `✦ Para você (${recommendedList.length})`],
                ['saved', `Salvas (${savedKeys.length})`],
                ['applied', `Candidaturas (${appliedKeys.length})`],
              ] as const).map(([id,label]) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={view === id}
                  onClick={() => setView(id)}
                  className={`min-h-11 rounded-full px-4 font-bold transition ${
                    view === id
                      ? 'bg-[var(--accent)] text-[var(--on)]'
                      : 'bg-[var(--blue-soft)] text-[var(--accent)] hover:brightness-95'
                  }`}
                >
                  {label}
                </button>
              ))}
            </nav>

            <div className="flex flex-wrap items-center gap-2">
              <button type="button" className={textButton} onClick={editProfile}>Preferências do perfil</button>
              <button type="button" className={button} onClick={publish}>Publicar vaga</button>
            </div>
          </div>

          {/* Barra dupla de pesquisa estilo LinkedIn */}
          <div className="grid gap-3 md:grid-cols-[1.4fr_1fr_auto]">
            <label className="grid gap-1 text-[.9em] font-bold">
              Cargo, habilidade ou empresa
              <input
                type="search"
                placeholder="Ex.: Designer, React, Acessibilidade, Libras..."
                className={field}
                value={query}
                onChange={e => setQuery(e.target.value)}
              />
            </label>
            <label className="grid gap-1 text-[.9em] font-bold">
              Cidade, estado ou modalidade
              <input
                type="search"
                placeholder="Ex.: Brasília, São Paulo, Remoto..."
                className={field}
                value={locationQuery}
                onChange={e => setLocationQuery(e.target.value)}
              />
            </label>
            <label className="grid gap-1 text-[.9em] font-bold">
              Área
              <select className={field} value={area} onChange={e => setArea(e.target.value)}>
                <option value="">Todas as áreas</option>
                {[...new Set(jobs.map(j => j.area))].map(a => <option key={a}>{a}</option>)}
              </select>
            </label>
          </div>

          {/* Pílulas de filtro rápido + alerta de vagas */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              aria-pressed={onlySealed}
              onClick={() => setOnlySealed(v => !v)}
              className={`min-h-10 rounded-full border-2 px-4 text-[.9em] font-bold transition ${
                onlySealed
                  ? 'border-[#87445f] bg-[#87445f] text-white'
                  : 'border-[var(--soft)] bg-[var(--surface)] text-[var(--text)] hover:border-[#87445f]'
              }`}
            >
              {onlySealed ? '✓ ' : ''}Selo Good to Work
            </button>

            {(['Remoto','Híbrido','Presencial'] as const).map(m => (
              <button
                key={m}
                type="button"
                aria-pressed={mode === m}
                onClick={() => setMode(mode === m ? '' : m)}
                className={`min-h-10 rounded-full border-2 px-4 text-[.9em] font-bold transition ${
                  mode === m
                    ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--on)]'
                    : 'border-[var(--soft)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--accent)]'
                }`}
              >
                {m}
              </button>
            ))}

            <button
              type="button"
              aria-pressed={alertEnabled}
              onClick={() => {
                const next = !alertEnabled
                setAlertEnabled(next)
                notify(next ? 'Alerta de novas vagas ativado para esta busca!' : 'Alerta de vagas desativado.')
              }}
              className={`min-h-10 rounded-full border-2 px-4 text-[.9em] font-bold transition ${
                alertEnabled
                  ? 'border-[var(--accent)] bg-[var(--blue-soft)] text-[var(--accent)]'
                  : 'border-[var(--soft)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--accent)]'
              }`}
            >
              {alertEnabled ? '🔔 Alerta ativo' : '🔕 Criar alerta de vaga'}
            </button>

            {(query || locationQuery || mode || area || onlySealed) && (
              <button type="button" className={`${textButton} ml-auto`} onClick={clearFilters}>
                Limpar filtros
              </button>
            )}
          </div>

          {toast && (
            <p role="status" className="rounded-xl bg-[var(--blue-soft)] px-4 py-2 text-[.92em] font-bold text-[var(--accent)]">
              {toast}
            </p>
          )}
        </section>

        {/* Layout mestre-detalhe estilo LinkedIn (Lista à esquerda + Painel detalhado à direita) */}
        {filtered.length > 0 && currentJob ? (
          <div className="grid items-start gap-5 lg:grid-cols-[minmax(330px,430px)_minmax(0,1fr)]">
            {/* Coluna esquerda: lista de vagas */}
            <section aria-label="Lista de vagas" className="overflow-hidden rounded-2xl border border-[var(--soft)] bg-[var(--surface)]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--soft)] bg-[var(--tint)] px-4 py-3">
                <p role="status" className="text-[.9em] font-bold">
                  {filtered.length} {filtered.length === 1 ? 'resultado' : 'resultados'}
                </p>
                <label className="flex items-center gap-1.5 text-[.85em] font-bold">
                  <span>Ordenar:</span>
                  <select
                    className="rounded-lg border border-[var(--soft)] bg-[var(--surface)] px-2 py-1 font-bold"
                    value={sortBy}
                    onChange={e => setSortBy(e.target.value as 'relevance'|'recent')}
                  >
                    <option value="relevance">Mais compatíveis</option>
                    <option value="recent">Mais recentes</option>
                  </select>
                </label>
              </div>

              <ul className="max-h-[820px] divide-y divide-[var(--soft)] overflow-y-auto">
                {filtered.map(j => {
                  const k = jobKey(j)
                  const selected = currentKey === k
                  const seal = companies.find(c => c.name === j.company)?.seal
                  const matchCount = reasons(j,profile).length
                  const itemSaved = savedKeys.includes(k)
                  const itemApplied = appliedKeys.includes(k)

                  return (
                    <li key={k} className="relative">
                      <button
                        type="button"
                        aria-current={selected ? 'true' : undefined}
                        onClick={() => setSelectedKey(k)}
                        className={`flex w-full items-start gap-3.5 p-4 pr-12 text-left transition ${
                          selected
                            ? 'border-l-4 border-l-[var(--accent)] bg-[var(--blue-soft)]/55'
                            : 'hover:bg-[var(--tint)]/60'
                        }`}
                      >
                        <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-xl bg-[var(--blue-soft)] text-[1.05em] font-bold text-[var(--accent)]">
                          {initials(j.company)}
                        </span>
                        <div className="grid min-w-0 flex-1 gap-1">
                          <span className="font-bold leading-snug text-[var(--accent)] underline-offset-2 hover:underline">
                            {j.title}
                          </span>
                          <span className="text-[.95em] font-medium">{j.company}</span>
                          <span className="text-[.88em] text-[var(--muted)]">{j.location} ({j.mode})</span>

                          <div className="mt-1 flex flex-wrap gap-1.5">
                            {itemApplied && (
                              <span className="rounded-md bg-[var(--care-soft)] px-2 py-0.5 text-[.78em] font-bold text-[var(--care)]">
                                ✓ Candidatura enviada
                              </span>
                            )}
                            {itemSaved && !itemApplied && (
                              <span className="rounded-md bg-[var(--tint)] px-2 py-0.5 text-[.78em] font-bold text-[var(--muted)]">
                                Salva
                              </span>
                            )}
                            {seal === 'Selo concedido' && (
                              <span className="rounded-md bg-[var(--rose-soft)] px-2 py-0.5 text-[.78em] font-bold text-[var(--rose)]">
                                ★ Good to Work
                              </span>
                            )}
                            {matchCount > 0 && (
                              <span className="rounded-md bg-[var(--blue-soft)] px-2 py-0.5 text-[.78em] font-bold text-[var(--accent)]">
                                ✦ {matchCount} {matchCount === 1 ? 'afinidade' : 'afinidades'}
                              </span>
                            )}
                          </div>

                          <span className="mt-0.5 text-[.8em] text-[var(--muted)]">Publicada em {j.date}</span>
                        </div>
                      </button>

                      {/* Botão rápido para dispensar vaga estilo LinkedIn */}
                      <button
                        type="button"
                        aria-label={`Ocultar vaga ${j.title}`}
                        title="Ocultar vaga"
                        onClick={() => hideJob(j)}
                        className="absolute right-2.5 top-3 grid size-9 place-items-center rounded-full text-[var(--muted)] hover:bg-[var(--soft)] hover:text-[var(--text)]"
                      >
                        ✕
                      </button>
                    </li>
                  )
                })}
              </ul>
            </section>

            {/* Coluna direita: detalhes completos da vaga selecionada */}
            <article aria-label={`Detalhes da vaga ${currentJob.title}`} className={`${box} grid gap-5 lg:sticky lg:top-24`}>
              {/* Cabeçalho da vaga */}
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--soft)] pb-5">
                <div className="flex items-start gap-4">
                  <span aria-hidden="true" className="grid size-16 shrink-0 place-items-center rounded-2xl bg-[var(--blue-soft)] text-[1.35em] font-bold text-[var(--accent)]">
                    {initials(currentJob.company)}
                  </span>
                  <div className="grid gap-1">
                    <h2 className="text-[1.55em] font-bold leading-tight">{currentJob.title}</h2>
                    <p className="text-[1.05em] font-semibold">{currentJob.company}</p>
                    <p className="text-[.92em] text-[var(--muted)]">
                      {currentJob.location} · {currentJob.mode} · Publicada em {currentJob.date}
                    </p>
                  </div>
                </div>
                {currentCompany?.seal === 'Selo concedido' && <SealMark seal={currentCompany.seal}/>}
              </div>

              {/* Resumo rápido */}
              <div className="flex flex-wrap gap-2 text-[.9em] font-bold">
                <span className="rounded-full bg-[var(--blue-soft)] px-3.5 py-1.5 text-[var(--accent)]">{currentJob.area}</span>
                <span className="rounded-full bg-[var(--blue-soft)] px-3.5 py-1.5 text-[var(--accent)]">{currentJob.mode}</span>
                <span className="rounded-full bg-[var(--tint)] px-3.5 py-1.5">{currentJob.salary || 'Faixa salarial não informada'}</span>
              </div>

              {/* Barra de ações estilo LinkedIn */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  className={primary}
                  onClick={() => handleApply(currentJob)}
                >
                  {isApplied ? '✓ Candidatura enviada (ver status)' : 'Candidatar-se'}
                </button>
                <button
                  type="button"
                  aria-pressed={isSaved}
                  onClick={() => toggleSave(currentJob)}
                  className={button}
                >
                  {isSaved ? '✓ Salva' : 'Salvar'}
                </button>
                <button type="button" className={button} onClick={() => copyJobLink(currentJob)}>
                  Compartilhar
                </button>
                <button type="button" className={textButton} onClick={() => open(currentJob)}>
                  Expandir ficha
                </button>
              </div>

              {/* Bloco "Como seu perfil se encaixa" estilo LinkedIn Premium/Skills */}
              <section aria-label="Compatibilidade com seu perfil" className="grid gap-3 rounded-2xl border border-[var(--soft)] bg-[var(--tint)] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-bold text-[var(--accent)]">
                    ✦ Como seu perfil se encaixa nesta vaga
                  </h3>
                  <button type="button" className={textButton} onClick={editProfile}>
                    Atualizar competências
                  </button>
                </div>

                {currentReasons.length > 0 ? (
                  <ul className="list-disc space-y-1 pl-5 text-[.95em]">
                    {currentReasons.map(r => <li key={r}>{r}</li>)}
                  </ul>
                ) : (
                  <p className="text-[.95em] text-[var(--muted)]">
                    Adicione mais habilidades ou experiências no seu perfil para ver pontos em comum aqui — você pode se candidatar normalmente mesmo sem correspondências.
                  </p>
                )}

                {profileSkills.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {profileSkills.slice(0,6).map(skill => {
                      const matches = norm(`${currentJob.title} ${currentJob.requirements} ${currentJob.work}`).includes(norm(skill))
                      return (
                        <span
                          key={skill}
                          className={`rounded-full px-3 py-1 text-[.82em] font-bold ${
                            matches
                              ? 'bg-[var(--accent)] text-[var(--on)]'
                              : 'border border-[var(--soft)] bg-[var(--surface)] text-[var(--muted)]'
                          }`}
                        >
                          {matches ? '✓ ' : ''}{skill}
                        </span>
                      )
                    })}
                  </div>
                )}
              </section>

              {/* Acessibilidade oferecida */}
              <section aria-label="Acessibilidade da vaga" className="grid gap-1.5 rounded-2xl bg-[var(--rose-soft)] p-4">
                <h3 className="font-bold text-[var(--rose)]">Acessibilidade e adaptações oferecidas</h3>
                <p>{currentJob.access}</p>
              </section>

              {/* Descrição completa */}
              <section className="grid gap-2">
                <h3 className="text-[1.15em] font-bold">Sobre a vaga</h3>
                <p className="whitespace-pre-line leading-relaxed">
                  {currentJob.work || `Atuação na área de ${currentJob.area} em ambiente comprometido com inclusão e acessibilidade.`}
                </p>
              </section>

              {/* Requisitos */}
              <section className="grid gap-2">
                <h3 className="text-[1.15em] font-bold">Requisitos e qualificações</h3>
                <p className="whitespace-pre-line leading-relaxed">{currentJob.requirements}</p>
              </section>

              {/* Card da empresa no final (estilo "Sobre a empresa" do LinkedIn) */}
              {currentCompany && (
                <section className="grid gap-2 rounded-2xl border border-[var(--soft)] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span aria-hidden="true" className="grid size-11 place-items-center rounded-xl bg-[var(--blue-soft)] font-bold text-[var(--accent)]">
                        {initials(currentCompany.name)}
                      </span>
                      <div>
                        <h3 className="font-bold">Sobre a empresa: {currentCompany.name}</h3>
                        <p className="text-[.88em] text-[var(--muted)]">{currentCompany.sector} · {currentCompany.city}</p>
                      </div>
                    </div>
                  </div>
                  <p className="text-[.95em] leading-relaxed text-[var(--muted)]">{currentCompany.summary}</p>
                </section>
              )}
            </article>
          </div>
        ) : (
          <div className={`${box} grid justify-items-center gap-3 py-12 text-center`}>
            <p className="text-[1.2em] font-bold">Nenhuma vaga encontrada nesta visualização.</p>
            <p className="max-w-md text-[var(--muted)]">
              {view === 'saved'
                ? 'Você ainda não salvou nenhuma oportunidade. Clique em “Salvar” em uma vaga para guardá-la aqui.'
                : view === 'applied'
                ? 'Você ainda não enviou candidaturas nesta sessão.'
                : 'Tente remover algum filtro ou restaurar vagas ocultadas para ver mais oportunidades.'}
            </p>
            <div className="flex flex-wrap gap-2">
              {hiddenKeys.length > 0 && (
                <button type="button" className={button} onClick={() => setHiddenKeys([])}>
                  Restaurar vagas ocultadas ({hiddenKeys.length})
                </button>
              )}
              <button type="button" className={primary} onClick={() => { clearFilters(); setView('all') }}>
                Ver todas as vagas
              </button>
            </div>
          </div>
        )}

        {/* Transparência da IA */}
        <section aria-labelledby="ia" className="grid gap-2 rounded-2xl bg-[var(--blue-soft)] p-5 text-[.95em]">
          <h2 id="ia" className="font-bold text-[var(--accent)]">Como funcionam as recomendações?</h2>
          <p>Utilizamos inteligência artificial para ajudar você a encontrar oportunidades relacionadas ao seu perfil, considerando habilidades, experiências, preferências e recursos de acessibilidade autorizados. Sua deficiência nunca é usada para excluir você. Nesta prévia, as sugestões usam regras transparentes exibidas diretamente em cada vaga.</p>
        </section>
      </div>
    </div>
  )
}