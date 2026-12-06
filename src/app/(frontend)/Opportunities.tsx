import { useState } from 'react'
import { SealMark } from './CompanyCard'
import { companies } from './data'
import type { Job, Profile } from './people'
import { box, button, field, heading, initials, primary, textButton } from './ui'

const norm = (t:string) => t.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase()
const terms = (t:string) => t.split(',').map(x=>x.trim()).filter(x=>x.length>2)

const extraJobs: Job[] = [
  {
    title: 'Analista de Automação de Processos e IA Jr.',
    company: 'Banco Horizonte Digital',
    area: 'Tecnologia',
    mode: 'Híbrido',
    location: 'Brasília, DF',
    salary: 'R$ 4.800 – R$ 6.200',
    requirements: 'Noções de APIs, automação de fluxos, Jira, Confluence e trabalho em equipe ágil.',
    access: 'Leitor de tela compatível, horário flexível, intérprete de Libras sob demanda e canal de texto.',
    communication: 'Comunicação escrita objetiva no Jira/Confluence, apoio em Libras quando solicitado e alinhamentos assíncronos.',
    work: 'Atuação na estruturação de automações de processos, apoio a fluxos com agentes de IA e organização de rotinas ágeis no time.',
    date: '05/12/2026',
  },
  {
    title: 'Designer de Produto Acessível (UX/UI)',
    company: 'Estúdio Maré',
    area: 'Design de Produto',
    mode: 'Remoto',
    location: 'Remoto (Brasil)',
    salary: 'R$ 5.500 – R$ 7.500',
    requirements: 'Figma, contraste WCAG, componentes acessíveis e pesquisa com pessoas usuárias.',
    access: '100% remoto, tempo estendido para testes práticos e entrevistas agendadas com antecedência.',
    communication: 'Documentação visual e textual clara, reuniões gravadas com transcrição e suporte por mensagem.',
    work: 'Desenho de interfaces inclusivas, sistemas de componentes e jornadas acessíveis para mulheres e pessoas PcD.',
    date: '04/12/2026',
  },
  {
    title: 'Desenvolvedora Front-end React / TypeScript',
    company: 'Instituto Horizonte',
    area: 'Tecnologia',
    mode: 'Remoto',
    location: 'Remoto (Brasil)',
    salary: 'R$ 6.000 – R$ 8.500',
    requirements: 'React, TypeScript, semântica HTML, acessibilidade web e versionamento com Git.',
    access: 'Ambiente remoto, documentação escrita completa e reuniões com legendagem automática.',
    communication: 'Code reviews respeitosos por escrito, canais organizados por tema e legendagem em chamadas de vídeo.',
    work: 'Implementação de telas responsivas e acessíveis em React e TypeScript em colaboração com design e produto.',
    date: '03/12/2026',
  },
  {
    title: 'Assistente de Dados e BI Inclusivo',
    company: 'Rede Conecta',
    area: 'Dados e Analytics',
    mode: 'Híbrido',
    location: 'São Paulo, SP',
    salary: 'R$ 4.500 – R$ 5.900',
    requirements: 'SQL básico, planilhas ou Power BI, atenção a detalhes e organização de relatórios.',
    access: 'Escritório com rota acessível, estação ajustável e modelo híbrido com 2 dias presenciais.',
    communication: 'Roteiros claros de tarefas, feedbacks estruturados e canais de suporte acessíveis.',
    work: 'Apoio na limpeza, organização e visualização de indicadores de inclusão e operação.',
    date: '02/12/2026',
  },
  {
    title: 'Product Owner / Scrum Master em Formação',
    company: 'Banco Horizonte Digital',
    area: 'Gestão e Produto',
    mode: 'Híbrido',
    location: 'Brasília, DF',
    salary: 'R$ 5.200 – R$ 6.800',
    requirements: 'Facilitação de cerimônias ágeis, escrita de histórias, Jira e comunicação clara.',
    access: 'Apoio a neurodivergentes, pautas enviadas antes das reuniões e opção de câmera fechada.',
    communication: 'Pautas e atas compartilhadas com antecedência, respeito ao tempo de fala e opção de câmera fechada.',
    work: 'Acompanhamento de backlog, alinhamento entre áreas e melhoria contínua de fluxos de entrega.',
    date: '01/12/2026',
  },
  {
    title: 'Especialista em QA e Acessibilidade Digital',
    company: 'Estúdio Maré',
    area: 'Qualidade e Testes',
    mode: 'Remoto',
    location: 'Remoto (Brasil)',
    salary: 'R$ 5.000 – R$ 6.700',
    requirements: 'Testes manuais ou automatizados, navegação por teclado, NVDA/VoiceOver e registro de bugs.',
    access: '100% remoto, horários assíncronos e fluxo de seleção adaptado às necessidades da candidata.',
    communication: 'Relatórios de teste assíncronos, alinhamentos diretos e flexibilidade de horário para reuniões.',
    work: 'Validação de fluxos, testes de usabilidade e auditoria de acessibilidade em aplicações web.',
    date: '30/11/2026',
  },
  {
    title: 'Analista de Suporte Técnico e Integrações',
    company: 'Rede Conecta',
    area: 'Tecnologia',
    mode: 'Presencial',
    location: 'Belo Horizonte, MG',
    salary: 'R$ 3.900 – R$ 4.900',
    requirements: 'Diagnóstico de chamados, leitura de logs ou APIs simples e atendimento empático.',
    access: 'Acesso sem degraus, banheiro adaptado e acompanhamento próximo nos primeiros 90 dias.',
    communication: 'Comunicação empática, base de conhecimento estruturada e mentoria próxima na adaptação.',
    work: 'Resolução de incidentes técnicos, registro claro de soluções e apoio a equipes internas.',
    date: '29/11/2026',
  },
  {
    title: 'Redatora Técnica e Conteúdo Acessível',
    company: 'Instituto Horizonte',
    area: 'Comunicação e Conteúdo',
    mode: 'Remoto',
    location: 'Remoto (Brasil)',
    salary: 'R$ 4.200 – R$ 5.400',
    requirements: 'Linguagem simples, revisão de textos, organização de guias e empatia com o público.',
    access: 'Trabalho remoto, prazos flexíveis e feedbacks escritos objetivos.',
    communication: 'Briefings detalhados por escrito, revisões colaborativas e ritmo de trabalho previsível.',
    work: 'Criação de documentações claras, guias de uso e materiais educativos acessíveis.',
    date: '28/11/2026',
  },
  {
    title: 'Analista de Atração e Inclusão de Talentos',
    company: 'Banco Horizonte Digital',
    area: 'Recursos Humanos',
    mode: 'Híbrido',
    location: 'Brasília, DF',
    salary: 'R$ 4.600 – R$ 5.800',
    requirements: 'Entrevistas estruturadas, recrutamento afirmativo e comunicação acolhedora.',
    access: 'Processos seletivos acessíveis, intérprete de Libras e horários adaptáveis.',
    communication: 'Escuta ativa, orientações transparentes em cada etapa e suporte acessível para candidaturas.',
    work: 'Condução de processos seletivos inclusivos e acompanhamento de onboarding de mulheres e PcD.',
    date: '27/11/2026',
  },
  {
    title: 'Desenvolvedora Back-end Python e APIs',
    company: 'Rede Conecta',
    area: 'Tecnologia',
    mode: 'Remoto',
    location: 'Remoto (Brasil)',
    salary: 'R$ 6.400 – R$ 8.900',
    requirements: 'Python, criação de APIs REST, bancos relacionais e testes unitários.',
    access: '100% remoto, equipamentos ergonômicos enviados pela empresa e comunicação assíncrona.',
    communication: 'Especificações técnicas documentadas, priorização assíncrona e alinhamentos pontuais.',
    work: 'Desenvolvimento e manutenção de serviços e integrações internas com foco em estabilidade.',
    date: '26/11/2026',
  },
  {
    title: 'Analista de Operações e Experiência da Pessoa Usuária',
    company: 'Estúdio Maré',
    area: 'Operações e Atendimento',
    mode: 'Presencial',
    location: 'Curitiba, PR',
    salary: 'R$ 3.700 – R$ 4.600',
    requirements: 'Organização de rotinas, atendimento multicanal e registro em ferramentas digitais.',
    access: 'Piso tátil, elevador acessível, sinalização visual e pausa sensorial disponível.',
    communication: 'Canais de atendimento claros, guias de resposta rápida e apoio constante da liderança.',
    work: 'Apoio operacional às demandas de clientes e melhoria contínua do atendimento.',
    date: '25/11/2026',
  },
  {
    title: 'Pesquisadora de Experiência e Acessibilidade (UX Research)',
    company: 'Instituto Horizonte',
    area: 'Design de Produto',
    mode: 'Remoto',
    location: 'Remoto (Brasil)',
    salary: 'R$ 5.800 – R$ 7.600',
    requirements: 'Condução de entrevistas com pessoas usuárias, síntese de achados e testes de acessibilidade.',
    access: 'Trabalho remoto, transcrição automática em entrevistas e cronograma flexível.',
    communication: 'Roteiros acessíveis para participantes, transcrição automática e sínteses compartilhadas com o time.',
    work: 'Planejamento e execução de pesquisas com mulheres e pessoas com deficiência para orientar melhorias de produto.',
    date: '24/11/2026',
  },
]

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

function RoseBellIcon({active}:{active:boolean}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-5 shrink-0"
      fill={active ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
      <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
    </svg>
  )
}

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
  const allJobs: Job[] = (() => {
    const base = Array.isArray(jobs) ? jobs : []
    const seen = new Set(base.map(jobKey))
    const merged = [...base]
    for (const item of extraJobs) {
      if (!seen.has(jobKey(item))) {
        seen.add(jobKey(item))
        merged.push(item)
      }
    }
    return merged
  })()

  const [view,setView] = useState<'all'|'recommended'|'saved'|'applied'>('all')
  const [query,setQuery] = useState('')
  const [mode,setMode] = useState('')
  const [area,setArea] = useState('')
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

  const clearFilters = () => {
    setQuery('')
    setMode('')
    setArea('')
  }

  const visibleJobs = allJobs.filter(j => !hiddenKeys.includes(jobKey(j)))
  const recommendedList = visibleJobs
    .map(j => ({job:j, why:reasons(j,profile)}))
    .filter(r => r.why.length > 0)
    .sort((a,b) => b.why.length - a.why.length)

  const pool =
    view === 'recommended' ? recommendedList.map(r => r.job) :
    view === 'saved' ? visibleJobs.filter(j => savedKeys.includes(jobKey(j))) :
    view === 'applied' ? visibleJobs.filter(j => appliedKeys.includes(jobKey(j))) :
    visibleJobs

  const shown = pool.filter(j =>
    norm(`${j.title} ${j.company} ${j.requirements} ${j.access} ${j.location} ${j.area}`).includes(norm(query.trim())) &&
    (!mode || j.mode === mode) &&
    (!area || j.area === area)
  )

  const currentJob = shown.find(j => jobKey(j) === selectedKey) ?? shown[0]
  const currentKey = currentJob ? jobKey(currentJob) : ''
  const currentReasons = currentJob ? reasons(currentJob,profile) : []
  const currentCompany = currentJob ? companies.find(c => c.name === currentJob.company) : undefined
  const isSaved = currentJob ? savedKeys.includes(currentKey) : false
  const isApplied = currentJob ? appliedKeys.includes(currentKey) : false
  const profileSkills = terms(profile.skills)

  const companySummary = currentCompany
    ? ('about' in currentCompany && typeof currentCompany.about === 'string'
        ? currentCompany.about
        : 'description' in currentCompany && typeof currentCompany.description === 'string'
          ? currentCompany.description
          : '')
    : ''

  return (
    <div hidden={!active}>
      <div className="grid gap-6">
        {/* Filtros no padrão original + abas de acompanhamento + alerta com ícone rosa */}
        <section aria-label="Filtros de oportunidades" className={`${box} grid gap-4`}>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--soft)] pb-3">
            <div className="flex flex-wrap gap-2">
              {([
                ['all', `Todas (${visibleJobs.length})`],
                ['recommended', `Recomendadas (${recommendedList.length})`],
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
                      : 'bg-[var(--blue-soft)] text-[var(--accent)]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                aria-pressed={alertEnabled}
                onClick={() => {
                  const next = !alertEnabled
                  setAlertEnabled(next)
                  notify(next ? 'Alerta de novas vagas ativado.' : 'Alerta de vagas desativado.')
                }}
                className={`inline-flex min-h-11 items-center gap-2 rounded-full border-2 px-4 font-bold transition ${
                  alertEnabled
                    ? 'border-[var(--rose)] bg-[var(--rose)] text-white'
                    : 'border-[var(--rose)] bg-[var(--rose-soft)] text-[var(--rose)]'
                }`}
              >
                <RoseBellIcon active={alertEnabled} />
                <span>{alertEnabled ? 'Alerta ativo' : 'Criar alerta de vaga'}</span>
              </button>
              <button type="button" className={textButton} onClick={editProfile}>Ajustar preferências</button>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <label className="grid gap-1 font-bold">
              Buscar
              <input
                type="search"
                className={field}
                value={query}
                onChange={e => setQuery(e.target.value)}
              />
            </label>
            <label className="grid gap-1 font-bold">
              Modalidade
              <select className={field} value={mode} onChange={e => setMode(e.target.value)}>
                <option value="">Todas</option>
                <option>Presencial</option>
                <option>Híbrido</option>
                <option>Remoto</option>
              </select>
            </label>
            <label className="grid gap-1 font-bold">
              Área
              <select className={field} value={area} onChange={e => setArea(e.target.value)}>
                <option value="">Todas</option>
                {[...new Set(allJobs.map(j => j.area))].map(a => <option key={a}>{a}</option>)}
              </select>
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <p role="status" className="text-[.92em] text-[var(--muted)]">
              {shown.length} {shown.length===1?'oportunidade':'oportunidades'} (dados de demonstração).
            </p>
            <div className="flex flex-wrap gap-2">
              <button type="button" className={button} onClick={clearFilters}>Limpar filtros</button>
              <button type="button" className={button} onClick={publish}>Publicar uma vaga</button>
            </div>
          </div>

          {toast && (
            <p role="status" className="rounded-xl bg-[var(--rose-soft)] px-4 py-2 text-[.92em] font-bold text-[var(--rose)]">
              {toast}
            </p>
          )}
        </section>

        {/* Layout mestre-detalhe estilo LinkedIn */}
        {shown.length > 0 && currentJob ? (
          <div className="grid items-start gap-5 lg:grid-cols-[minmax(330px,430px)_minmax(0,1fr)]">
            <section aria-label="Lista de oportunidades" className="overflow-hidden rounded-2xl border border-[var(--soft)] bg-[var(--surface)]">
              <ul className="max-h-[780px] divide-y divide-[var(--soft)] overflow-y-auto">
                {shown.map(j => {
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
                        className={`flex w-full items-start gap-3.5 p-4 pr-11 text-left transition ${
                          selected
                            ? 'border-l-4 border-l-[var(--accent)] bg-[var(--blue-soft)]'
                            : 'hover:bg-[var(--tint)]'
                        }`}
                      >
                        <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-xl bg-[var(--blue-soft)] text-[1.05em] font-bold text-[var(--accent)]">
                          {initials(j.company)}
                        </span>
                        <div className="grid min-w-0 flex-1 gap-1">
                          <span className="font-bold leading-snug text-[var(--accent)]">{j.title}</span>
                          <span className="text-[.95em] font-medium">{j.company}</span>
                          <span className="text-[.88em] text-[var(--muted)]">{j.location} ({j.mode})</span>
                          <div className="mt-1 flex flex-wrap gap-1.5">
                            {itemApplied && (
                              <span className="rounded-md bg-[var(--care-soft)] px-2 py-0.5 text-[.78em] font-bold text-[var(--care)]">
                                Candidatura enviada
                              </span>
                            )}
                            {itemSaved && !itemApplied && (
                              <span className="rounded-md bg-[var(--tint)] px-2 py-0.5 text-[.78em] font-bold text-[var(--accent)]">
                                Salva
                              </span>
                            )}
                            {seal === 'Selo concedido' && (
                              <span className="rounded-md bg-[var(--rose-soft)] px-2 py-0.5 text-[.78em] font-bold text-[var(--rose)]">
                                Good to Work
                              </span>
                            )}
                            {matchCount > 0 && (
                              <span className="rounded-md bg-[var(--blue-soft)] px-2 py-0.5 text-[.78em] font-bold text-[var(--accent)]">
                                {matchCount} {matchCount === 1 ? 'afinidade' : 'afinidades'}
                              </span>
                            )}
                          </div>
                          <span className="mt-0.5 text-[.8em] text-[var(--muted)]">Publicada em {j.date}</span>
                        </div>
                      </button>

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

            <article aria-label={`Detalhes da vaga ${currentJob.title}`} className={`${box} grid gap-5 lg:sticky lg:top-24`}>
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

              <div className="flex flex-wrap gap-2 text-[.9em] font-bold">
                <span className="rounded-full bg-[var(--blue-soft)] px-3.5 py-1.5 text-[var(--accent)]">{currentJob.area}</span>
                <span className="rounded-full bg-[var(--blue-soft)] px-3.5 py-1.5 text-[var(--accent)]">{currentJob.mode}</span>
                <span className="rounded-full bg-[var(--tint)] px-3.5 py-1.5">{currentJob.salary || 'Faixa salarial não informada'}</span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button type="button" className={primary} onClick={() => handleApply(currentJob)}>
                  {isApplied ? 'Candidatura enviada' : 'Candidatar-se'}
                </button>
                <button type="button" aria-pressed={isSaved} onClick={() => toggleSave(currentJob)} className={button}>
                  {isSaved ? 'Salva' : 'Salvar vaga'}
                </button>
                <button type="button" className={textButton} onClick={() => open(currentJob)}>
                  Ver oportunidade
                </button>
              </div>

              <section aria-label="Compatibilidade com seu perfil" className="grid gap-3 rounded-2xl border border-[var(--soft)] bg-[var(--tint)] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-bold text-[var(--accent)]">Por que esta vaga combina com seu perfil</h3>
                  <button type="button" className={textButton} onClick={editProfile}>Ajustar preferências</button>
                </div>

                {currentReasons.length > 0 ? (
                  <ul className="list-disc space-y-1 pl-5 text-[.95em]">
                    {currentReasons.map(r => <li key={r}>{r}</li>)}
                  </ul>
                ) : (
                  <p className="text-[.95em] text-[var(--muted)]">
                    Complete mais informações no seu perfil para ver pontos em comum aqui. A candidatura continua disponível normalmente.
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
                          {skill}
                        </span>
                      )
                    })}
                  </div>
                )}
              </section>

              <section aria-label="Acessibilidade da vaga" className="grid gap-1.5 rounded-2xl bg-[var(--rose-soft)] p-4">
                <h3 className="font-bold text-[var(--rose)]">Acessibilidade e adaptações</h3>
                <p>{currentJob.access}</p>
              </section>

              <section className="grid gap-2">
                <h3 className="text-[1.15em] font-bold">Sobre a vaga</h3>
                <p className="whitespace-pre-line leading-relaxed">
                  {currentJob.work || `Atuação na área de ${currentJob.area} com foco em inclusão e acessibilidade.`}
                </p>
              </section>

              <section className="grid gap-2">
                <h3 className="text-[1.15em] font-bold">Requisitos</h3>
                <p className="whitespace-pre-line leading-relaxed">{currentJob.requirements}</p>
              </section>

              <section className="grid gap-2">
                <h3 className="text-[1.15em] font-bold">Comunicação e rotina</h3>
                <p className="whitespace-pre-line leading-relaxed">{currentJob.communication}</p>
              </section>

              {currentCompany && (
                <section className="grid gap-2 rounded-2xl border border-[var(--soft)] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-bold">Sobre a empresa: {currentCompany.name}</h3>
                    <span className="text-[.88em] text-[var(--muted)]">{currentCompany.sector}</span>
                  </div>
                  {companySummary && (
                    <p className="text-[.95em] leading-relaxed text-[var(--muted)]">{companySummary}</p>
                  )}
                </section>
              )}
            </article>
          </div>
        ) : (
          <div className={`${box} grid justify-items-center gap-3 py-12 text-center`}>
            <p className="text-[1.2em] font-bold">Nenhuma oportunidade encontrada.</p>
            <p className="max-w-md text-[var(--muted)]">
              Ajuste os filtros ou clique em limpar para ver as vagas disponíveis.
            </p>
            <div className="flex flex-wrap gap-2">
              {hiddenKeys.length > 0 && (
                <button type="button" className={button} onClick={() => setHiddenKeys([])}>
                  Restaurar vagas ocultadas ({hiddenKeys.length})
                </button>
              )}
              <button type="button" className={primary} onClick={() => { clearFilters(); setView('all') }}>
                Limpar filtros
              </button>
            </div>
          </div>
        )}

        <section aria-labelledby="ia" className="grid max-w-3xl gap-3 rounded-2xl bg-[var(--blue-soft)] p-6">
          <h2 id="ia" className={heading}>Como funcionam as recomendações?</h2>
          <p>Utilizamos inteligência artificial para ajudar você a encontrar oportunidades relacionadas ao seu perfil. As recomendações consideram suas habilidades, experiências e preferências. Informações de acessibilidade só poderão ser utilizadas com sua autorização. Você pode alterar suas escolhas a qualquer momento.</p>
          <p>A inteligência artificial auxilia na descoberta, mas não decide contratações nem quem merece uma oportunidade. Sua deficiência nunca é usada para excluir você, e as recomendações funcionam sem essa informação.</p>
          <p className="font-bold">Nesta prévia, a IA ainda não está integrada: as sugestões usam regras simples, mostradas em “Por que esta vaga?”.</p>
        </section>
      </div>
    </div>
  )
}