import { useState } from 'react'
import { SealMark } from './CompanyCard'
import { box, button, field, heading, initials, primary, textButton } from './ui'

export interface CompanyAccount {
  name: string
  cnpj: string
  email: string
  sector: string
  size: string
  location: string
  mode: 'Presencial' | 'Híbrido' | 'Remoto'
  seal: 'Selo concedido' | 'Em avaliação' | 'Sem certificação'
  rating: number
  reviewCount: number
  about: string
  commitments: string[]
  accessibilityInfra: {
    physical: string[]
    digital: string[]
    selection: string[]
  }
  mentorshipProgram: string
}

export interface CompanyJobItem {
  id: string
  title: string
  area: string
  mode: 'Presencial' | 'Híbrido' | 'Remoto'
  location: string
  salary: string
  requirements: string
  accessSummary: string
  applicants: number
  status: 'Ativa' | 'Em triagem' | 'Pausada'
  publishedAt: string
}

interface CandidateItem {
  id: string
  name: string
  role: string
  jobTitle: string
  skills: string[]
  authorizedAccess: string
  stage: 'Nova candidatura' | 'Entrevista acessível' | 'Etapa final'
  appliedAt: string
}

const defaultCompany: CompanyAccount = {
  name: 'Ateliê Horizonte',
  cnpj: '12.345.678/0001-90',
  email: 'pessoas@ateliehorizonte.com.br',
  sector: 'Design e comunicação',
  size: 'Porte pequena',
  location: 'Brasília · DF · Remoto nacional',
  mode: 'Remoto',
  seal: 'Selo concedido',
  rating: 4.3,
  reviewCount: 3,
  about:
    'Estúdio de design e produtos digitais comprometido com interfaces acessíveis, equipes diversas e processos seletivos sem barreiras para mulheres com deficiência.',
  commitments: [
    'Intérprete de Libras sob demanda',
    'Ferramentas compatíveis com leitores de tela',
    'Processos seletivos com tempo estendido',
    'Programa interno de madrinhas',
  ],
  accessibilityInfra: {
    physical: [
      'Entrada em nível e elevador acessível',
      'Banheiro adaptado sinalizado',
      'Sala silenciosa para descompressão sensorial',
    ],
    digital: [
      'Compatibilidade com NVDA e VoiceOver',
      'Legendagem automática em todas as reuniões',
      'Documentação assíncrona em linguagem clara',
    ],
    selection: [
      'Envio antecipado do roteiro da entrevista',
      'Opção de câmera fechada sem penalização',
      'Adaptação de testes práticos conforme necessidade',
    ],
  },
  mentorshipProgram:
    'Toda mulher PcD contratada conta com uma madrinha nos primeiros 90 dias para apoio técnico, adaptação de ferramentas e integração com o time.',
}

const initialCompanyJobs: CompanyJobItem[] = [
  {
    id: 'v1',
    title: 'Designer gráfica',
    area: 'Design',
    mode: 'Remoto',
    location: 'Brasil (Remoto)',
    salary: 'R$ 3.500 – R$ 4.500',
    requirements: 'Identidade visual, Figma, noções de contraste e acessibilidade digital.',
    accessSummary: 'Leitor de tela compatível, reuniões legendadas e horários flexíveis.',
    applicants: 14,
    status: 'Ativa',
    publishedAt: '01/12/2026',
  },
  {
    id: 'v2',
    title: 'Designer de Produto Acessível (UX/UI)',
    area: 'Design de Produto',
    mode: 'Remoto',
    location: 'Brasil (Remoto)',
    salary: 'R$ 5.500 – R$ 7.500',
    requirements: 'Figma, WCAG 2.2, prototipação acessível e pesquisa com pessoas usuárias.',
    accessSummary: '100% remoto, tempo estendido em desafios e roteiro prévio.',
    applicants: 9,
    status: 'Em triagem',
    publishedAt: '27/11/2026',
  },
  {
    id: 'v3',
    title: 'Especialista em QA e Acessibilidade Digital',
    area: 'Qualidade e Testes',
    mode: 'Híbrido',
    location: 'Brasília, DF',
    salary: 'R$ 5.000 – R$ 6.700',
    requirements: 'Testes com NVDA/VoiceOver, navegação por teclado e registro claro de melhorias.',
    accessSummary: 'Estação ergonômica adaptada e flexibilidade de dias presenciais.',
    applicants: 6,
    status: 'Ativa',
    publishedAt: '22/11/2026',
  },
]

const initialCandidates: CandidateItem[] = [
  {
    id: 'c1',
    name: 'Larissa Monteiro',
    role: 'Designer de produto · Acessibilidade digital',
    jobTitle: 'Designer gráfica',
    skills: ['Figma', 'WCAG 2.2', 'Identidade visual', 'Pesquisa com usuárias'],
    authorizedAccess: 'Alto contraste e materiais em formato digital acessível.',
    stage: 'Entrevista acessível',
    appliedAt: '04/12/2026',
  },
  {
    id: 'c2',
    name: 'Camila Ferreira',
    role: 'Educadora digital · Conteúdo acessível',
    jobTitle: 'Designer de Produto Acessível (UX/UI)',
    skills: ['Linguagem simples', 'Testes de usabilidade', 'Design inclusivo'],
    authorizedAccess: 'Legendagem nas chamadas e envio prévio da pauta.',
    stage: 'Nova candidatura',
    appliedAt: '05/12/2026',
  },
  {
    id: 'c3',
    name: 'Mariana Costa',
    role: 'Analista de QA · Testes com leitores de tela',
    jobTitle: 'Especialista em QA e Acessibilidade Digital',
    skills: ['NVDA', 'Navegação por teclado', 'Relatórios WCAG'],
    authorizedAccess: 'Leitor de tela compatível e comunicação escrita.',
    stage: 'Etapa final',
    appliedAt: '02/12/2026',
  },
]

const monthlyChartData = [
  { month: 'Jul', applications: 12, interviews: 5, hires: 1 },
  { month: 'Ago', applications: 18, interviews: 8, hires: 2 },
  { month: 'Set', applications: 24, interviews: 11, hires: 3 },
  { month: 'Out', applications: 21, interviews: 10, hires: 2 },
  { month: 'Nov', applications: 29, interviews: 14, hires: 4 },
  { month: 'Dez', applications: 34, interviews: 16, hires: 5 },
]

const indicatorBars = [
  { label: 'Acessibilidade na seleção', value: 96, tone: 'blue' as const },
  { label: 'Adaptação no dia a dia', value: 92, tone: 'rose' as const },
  { label: 'Acolhimento da liderança', value: 94, tone: 'blue' as const },
  { label: 'Retenção de mulheres PcD (12 meses)', value: 89, tone: 'rose' as const },
]

export default function CompanyProfilePage({
  active,
  initialData,
  onPublishJob,
  onExploreWomenView,
}: {
  active: boolean
  initialData?: Partial<CompanyAccount>
  onPublishJob?: () => void
  onExploreWomenView?: () => void
}) {
  const [company, setCompany] = useState<CompanyAccount>({
    ...defaultCompany,
    ...initialData,
  })
  const [commitmentsDraft, setCommitmentsDraft] = useState(defaultCompany.commitments.join(', '))
  const [tab, setTab] = useState<'overview' | 'jobs' | 'candidates' | 'seal'>('overview')
  const [editingProfile, setEditingProfile] = useState(false)

  const [jobs, setJobs] = useState<CompanyJobItem[]>(initialCompanyJobs)
  const [editingJobId, setEditingJobId] = useState<string | null>(null)
  const [creatingJob, setCreatingJob] = useState(false)
  const [jobForm, setJobForm] = useState<Omit<CompanyJobItem, 'id' | 'applicants' | 'publishedAt'>>({
    title: '',
    area: 'Tecnologia',
    mode: 'Remoto',
    location: 'Brasil (Remoto)',
    salary: '',
    requirements: '',
    accessSummary: '',
    status: 'Ativa',
  })

  const [candidates, setCandidates] = useState<CandidateItem[]>(initialCandidates)
  const [replyText, setReplyText] = useState('')
  const [publicReply, setPublicReply] = useState(
    'Agradecemos o retorno! Revisamos nosso guia de onboarding para garantir que todas as ferramentas internas sejam entregues já configuradas no primeiro dia.'
  )
  const [toast, setToast] = useState('')

  const notify = (msg: string) => {
    setToast(msg)
    setTimeout(() => setToast(''), 3500)
  }

  const openNewJobForm = () => {
    setEditingJobId(null)
    setJobForm({
      title: '',
      area: 'Tecnologia',
      mode: 'Remoto',
      location: 'Brasil (Remoto)',
      salary: '',
      requirements: '',
      accessSummary: '',
      status: 'Ativa',
    })
    setCreatingJob(true)
    setTab('jobs')
  }

  const openEditJobForm = (job: CompanyJobItem) => {
    setCreatingJob(false)
    setEditingJobId(job.id)
    setJobForm({
      title: job.title,
      area: job.area,
      mode: job.mode,
      location: job.location,
      salary: job.salary,
      requirements: job.requirements,
      accessSummary: job.accessSummary,
      status: job.status,
    })
  }

  const saveJobForm = () => {
    const cleanTitle = jobForm.title.trim() || 'Nova oportunidade inclusiva'
    const cleanAccess =
      jobForm.accessSummary.trim() || 'Processo seletivo acessível e adaptações conforme necessidade.'
    const cleanReqs =
      jobForm.requirements.trim() || 'Vontade de aprender e colaborar em equipe diversa.'

    if (editingJobId) {
      setJobs(prev =>
        prev.map(j =>
          j.id === editingJobId
            ? {
                ...j,
                ...jobForm,
                title: cleanTitle,
                accessSummary: cleanAccess,
                requirements: cleanReqs,
              }
            : j
        )
      )
      setEditingJobId(null)
      notify(`Vaga "${cleanTitle}" atualizada com sucesso.`)
    } else {
      const created: CompanyJobItem = {
        id: `v-${Date.now()}`,
        ...jobForm,
        title: cleanTitle,
        accessSummary: cleanAccess,
        requirements: cleanReqs,
        applicants: 0,
        publishedAt: '06/12/2026',
      }
      setJobs(prev => [created, ...prev])
      setCreatingJob(false)
      notify(`Vaga "${cleanTitle}" publicada no perfil da empresa.`)
      onPublishJob?.()
    }
  }

  const toggleJobStatus = (id: string) => {
    setJobs(prev =>
      prev.map(j => {
        if (j.id !== id) return j
        const next = j.status === 'Ativa' ? 'Pausada' : 'Ativa'
        notify(`Vaga "${j.title}" marcada como ${next.toLowerCase()}.`)
        return { ...j, status: next }
      })
    )
  }

  const removeJob = (id: string) => {
    setJobs(prev => prev.filter(j => j.id !== id))
    if (editingJobId === id) setEditingJobId(null)
    notify('Vaga removida da lista.')
  }

  const advanceCandidate = (id: string) => {
    setCandidates(prev =>
      prev.map(c => {
        if (c.id !== id) return c
        const next =
          c.stage === 'Nova candidatura'
            ? 'Entrevista acessível'
            : c.stage === 'Entrevista acessível'
              ? 'Etapa final'
              : 'Etapa final'
        notify(`Etapa de ${c.name} atualizada para "${next}".`)
        return { ...c, stage: next }
      })
    )
  }

  const activeJobsCount = jobs.filter(j => j.status !== 'Pausada').length
  const totalApplicants = jobs.reduce((acc, j) => acc + j.applicants, 0)
  const maxChartVal = Math.max(...monthlyChartData.map(d => d.applications), 1)

  return (
    <div hidden={!active}>
      <div className="mx-auto grid max-w-5xl gap-6">
        {toast && (
          <p role="status" className="rounded-2xl bg-[var(--rose-soft)] px-5 py-3 font-bold text-[var(--rose)]">
            {toast}
          </p>
        )}

        {/* Cartão principal espelhando o layout de Meu Perfil */}
        <section aria-label="Cabeçalho do perfil da empresa" className="overflow-hidden rounded-3xl border border-[var(--soft)] bg-[var(--surface)] shadow-sm">
          <div className="relative h-44 w-full bg-gradient-to-r from-[var(--blue-soft)] via-[var(--tint)] to-[var(--rose-soft)]">
            <svg
              aria-hidden="true"
              viewBox="0 0 1200 220"
              preserveAspectRatio="none"
              className="size-full opacity-65"
            >
              <path d="M-40,170 C240,40 480,220 790,90 C980,15 1110,85 1240,40" fill="none" stroke="#87445F" strokeWidth="3" />
              <path d="M-20,60 C290,190 560,20 880,145 C1030,200 1140,130 1240,165" fill="none" stroke="#315F86" strokeWidth="2.5" />
            </svg>

            <div
              style={{ zIndex: 20 }}
              className="absolute -bottom-14 left-1/2 grid size-28 -translate-x-1/2 place-items-center rounded-3xl border-4 border-[var(--rose)] bg-[var(--surface)] text-[2em] font-bold text-[var(--accent)] shadow-md"
            >
              {initials(company.name || 'AE')}
            </div>
          </div>

          <div className="grid justify-items-center px-6 pb-8 pt-16 text-center">
            <h1 className="mt-2 text-[2em] font-bold leading-tight">{company.name}</h1>

            <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
              <span className="rounded-full bg-[var(--rose-soft)] px-4 py-1 text-[.9em] font-bold text-[var(--rose)]">
                Empresa verificada · {company.sector}
              </span>
              {company.seal === 'Selo concedido' ? (
                <SealMark seal={company.seal} />
              ) : (
                <span className="rounded-full border border-[var(--soft)] bg-[var(--tint)] px-3.5 py-1 text-[.88em] font-bold text-[var(--muted)]">
                  Good to Work · {company.seal.toLowerCase()}
                </span>
              )}
            </div>

            <p className="mt-3 max-w-2xl text-[1.05em] leading-relaxed">{company.about}</p>
            <p className="mt-1.5 text-[.92em] text-[var(--muted)]">
              {company.location} · {company.size} · CNPJ {company.cnpj}
            </p>

            {/* 3 cards de métricas */}
            <div className="mt-6 grid w-full max-w-3xl gap-3 sm:grid-cols-3">
              <div className="rounded-2xl bg-[var(--blue-soft)] p-4">
                <p className="text-[.85em] font-medium text-[var(--muted)]">Vagas abertas</p>
                <p className="mt-1 text-[1.25em] font-bold text-[var(--accent)]">
                  {activeJobsCount} {activeJobsCount === 1 ? 'vaga' : 'vagas'}
                </p>
                <p className="mt-0.5 text-[.82em] text-[var(--muted)]">Com requisitos de acessibilidade</p>
              </div>

              <div className="rounded-2xl bg-[var(--rose-soft)] p-4">
                <p className="text-[.85em] font-medium text-[var(--muted)]">Candidaturas recebidas</p>
                <p className="mt-1 text-[1.25em] font-bold text-[var(--rose)]">{totalApplicants} mulheres</p>
                <p className="mt-0.5 text-[.82em] text-[var(--muted)]">Triagem por competências</p>
              </div>

              <div className="rounded-2xl bg-[var(--blue-soft)] p-4">
                <p className="text-[.85em] font-medium text-[var(--muted)]">Avaliação PcD</p>
                <p className="mt-1 text-[1.25em] font-bold text-[var(--accent)]">
                  {company.rating.toFixed(1).replace('.', ',')} / 5,0
                </p>
                <p className="mt-0.5 text-[.82em] text-[var(--muted)]">
                  Baseada em {company.reviewCount} avaliações
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                className={primary}
                onClick={() => {
                  setCommitmentsDraft(company.commitments.join(', '))
                  setEditingProfile(v => !v)
                }}
              >
                {editingProfile ? 'Fechar edição' : 'Editar perfil da empresa'}
              </button>
              <button type="button" className={button} onClick={openNewJobForm}>
                Publicar nova vaga
              </button>
              {onExploreWomenView && (
                <button type="button" className={textButton} onClick={onExploreWomenView}>
                  Ver página pública
                </button>
              )}
            </div>

            <div className="mt-6 w-full max-w-3xl rounded-2xl bg-[var(--blue-soft)] px-5 py-4">
              <p className="font-bold text-[var(--accent)]">Compromissos de acessibilidade ativos</p>
              <p className="mt-1 text-[.95em]">{company.commitments.join(' · ')}</p>
            </div>
          </div>
        </section>

        {/* Formulário opcional de edição completa do perfil da empresa */}
        {editingProfile && (
          <section aria-label="Editar dados da empresa" className={`${box} grid gap-4`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className={heading}>Editar perfil da empresa</h2>
              <span className="text-[.88em] text-[var(--muted)]">Todos os campos são opcionais</span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-1 font-bold">
                Nome da empresa
                <input
                  className={field}
                  value={company.name}
                  onChange={e => setCompany({ ...company, name: e.target.value })}
                />
              </label>
              <label className="grid gap-1 font-bold">
                Setor de atuação
                <input
                  className={field}
                  value={company.sector}
                  onChange={e => setCompany({ ...company, sector: e.target.value })}
                />
              </label>
              <label className="grid gap-1 font-bold">
                Localização e modelo
                <input
                  className={field}
                  value={company.location}
                  onChange={e => setCompany({ ...company, location: e.target.value })}
                />
              </label>
              <label className="grid gap-1 font-bold">
                Porte da empresa
                <select
                  className={field}
                  value={company.size}
                  onChange={e => setCompany({ ...company, size: e.target.value })}
                >
                  <option>Porte pequena</option>
                  <option>Porte média</option>
                  <option>Porte grande</option>
                </select>
              </label>
              <label className="grid gap-1 font-bold">
                CNPJ
                <input
                  className={field}
                  value={company.cnpj}
                  onChange={e => setCompany({ ...company, cnpj: e.target.value })}
                />
              </label>
              <label className="grid gap-1 font-bold">
                Status do Selo Good to Work (simulação)
                <select
                  className={field}
                  value={company.seal}
                  onChange={e =>
                    setCompany({
                      ...company,
                      seal: e.target.value as CompanyAccount['seal'],
                    })
                  }
                >
                  <option value="Selo concedido">Selo concedido</option>
                  <option value="Em avaliação">Em avaliação</option>
                  <option value="Sem certificação">Sem certificação</option>
                </select>
              </label>
            </div>

            <label className="grid gap-1 font-bold">
              Sobre a empresa e cultura de inclusão
              <textarea
                rows={3}
                className={field}
                value={company.about}
                onChange={e => setCompany({ ...company, about: e.target.value })}
              />
            </label>

            <label className="grid gap-1 font-bold">
              Compromissos de acessibilidade (separados por vírgula)
              <input
                className={field}
                value={commitmentsDraft}
                onChange={e => setCommitmentsDraft(e.target.value)}
              />
            </label>

            <label className="grid gap-1 font-bold">
              Programa de Madrinhas Corporativas
              <textarea
                rows={2}
                className={field}
                value={company.mentorshipProgram}
                onChange={e => setCompany({ ...company, mentorshipProgram: e.target.value })}
              />
            </label>

            <div className="flex flex-wrap justify-end gap-2">
              <button type="button" className={button} onClick={() => setEditingProfile(false)}>
                Cancelar
              </button>
              <button
                type="button"
                className={primary}
                onClick={() => {
                  const parsedCommitments = commitmentsDraft
                    .split(',')
                    .map(s => s.trim())
                    .filter(Boolean)
                  setCompany(prev => ({
                    ...prev,
                    name: prev.name.trim() || 'Ateliê Horizonte',
                    commitments: parsedCommitments.length ? parsedCommitments : prev.commitments,
                  }))
                  setEditingProfile(false)
                  notify('Perfil da empresa atualizado com sucesso.')
                }}
              >
                Salvar alterações
              </button>
            </div>
          </section>
        )}

        {/* Navegação interna da empresa */}
        <nav aria-label="Seções do painel da empresa" className="flex flex-wrap gap-2">
          {([
            ['overview', 'Visão geral e gráficos'],
            ['jobs', `Minhas vagas (${jobs.length})`],
            ['candidates', `Candidaturas (${candidates.length})`],
            ['seal', 'Selo Good to Work e avaliações'],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={tab === id}
              onClick={() => setTab(id)}
              className={`min-h-11 rounded-full px-5 font-bold transition ${
                tab === id
                  ? 'bg-[var(--accent)] text-[var(--on)]'
                  : 'border border-[var(--soft)] bg-[var(--surface)] text-[var(--accent)]'
              }`}
            >
              {label}
            </button>
          ))}
        </nav>

        {/* ABA 1: VISÃO GERAL, GRÁFICOS E ACESSIBILIDADE */}
        {tab === 'overview' && (
          <div className="grid gap-5">
            <div className="grid gap-5 lg:grid-cols-2">
              <section aria-label="Gráfico de evolução de candidaturas e contratações PcD" className={`${box} grid gap-4`}>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h2 className="text-[1.18em] font-bold text-[var(--accent)]">
                      Evolução de candidaturas e contratações PcD
                    </h2>
                    <p className="text-[.9em] text-[var(--muted)]">Últimos 6 meses na plataforma</p>
                  </div>
                  <div className="flex flex-wrap gap-3 text-[.82em] font-bold">
                    <span className="inline-flex items-center gap-1.5 text-[var(--accent)]">
                      <span aria-hidden="true" className="size-3 rounded-sm bg-[var(--accent)]" />
                      Candidaturas
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[var(--rose)]">
                      <span aria-hidden="true" className="size-3 rounded-sm bg-[var(--rose)]" />
                      Contratações
                    </span>
                  </div>
                </div>

                <div
                  role="img"
                  aria-label="Gráfico de barras mostrando crescimento de 12 para 34 candidaturas e de 1 para 5 contratações entre julho e dezembro"
                  className="grid grid-cols-6 items-end gap-3 rounded-2xl bg-[var(--tint)] px-4 pb-3 pt-6"
                >
                  {monthlyChartData.map(item => {
                    const appHeight = Math.max(18, Math.round((item.applications / maxChartVal) * 140))
                    const hireHeight = Math.max(10, Math.round((item.hires / maxChartVal) * 140))
                    return (
                      <div key={item.month} className="grid justify-items-center gap-2">
                        <div className="flex h-40 items-end gap-1.5">
                          <div className="grid justify-items-center gap-1">
                            <span className="text-[.75em] font-bold text-[var(--accent)]">{item.applications}</span>
                            <div
                              style={{ height: `${appHeight}px` }}
                              className="w-4 rounded-t-md bg-[var(--accent)] transition-all"
                            />
                          </div>
                          <div className="grid justify-items-center gap-1">
                            <span className="text-[.75em] font-bold text-[var(--rose)]">{item.hires}</span>
                            <div
                              style={{ height: `${hireHeight}px` }}
                              className="w-4 rounded-t-md bg-[var(--rose)] transition-all"
                            />
                          </div>
                        </div>
                        <span className="text-[.85em] font-bold text-[var(--muted)]">{item.month}</span>
                      </div>
                    )
                  })}
                </div>
              </section>

              <section aria-label="Gráfico de indicadores de acessibilidade" className={`${box} grid gap-4`}>
                <div>
                  <h2 className="text-[1.18em] font-bold text-[var(--rose)]">
                    Indicadores avaliados por mulheres PcD
                  </h2>
                  <p className="text-[.9em] text-[var(--muted)]">
                    Percentual de aprovação nas etapas de seleção e rotina
                  </p>
                </div>

                <div className="grid gap-3.5 rounded-2xl bg-[var(--tint)] p-4">
                  {indicatorBars.map(bar => (
                    <div key={bar.label} className="grid gap-1.5">
                      <div className="flex items-center justify-between text-[.92em] font-bold">
                        <span>{bar.label}</span>
                        <span className={bar.tone === 'rose' ? 'text-[var(--rose)]' : 'text-[var(--accent)]'}>
                          {bar.value}%
                        </span>
                      </div>
                      <div className="h-3.5 w-full overflow-hidden rounded-full bg-[var(--surface)]">
                        <div
                          style={{ width: `${bar.value}%` }}
                          className={`h-full rounded-full ${
                            bar.tone === 'rose' ? 'bg-[var(--rose)]' : 'bg-[var(--accent)]'
                          }`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              <section className={`${box} grid gap-3`}>
                <h2 className="text-[1.15em] font-bold text-[var(--accent)]">Acessibilidade física</h2>
                <ul className="list-disc space-y-1.5 pl-5 text-[.95em]">
                  {company.accessibilityInfra.physical.map(item => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>

              <section className={`${box} grid gap-3`}>
                <h2 className="text-[1.15em] font-bold text-[var(--accent)]">Acessibilidade digital</h2>
                <ul className="list-disc space-y-1.5 pl-5 text-[.95em]">
                  {company.accessibilityInfra.digital.map(item => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>

              <section className={`${box} grid gap-3`}>
                <h2 className="text-[1.15em] font-bold text-[var(--rose)]">Processo seletivo acessível</h2>
                <ul className="list-disc space-y-1.5 pl-5 text-[.95em]">
                  {company.accessibilityInfra.selection.map(item => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            </div>

            <section className="grid gap-2 rounded-2xl bg-[var(--rose-soft)] p-6">
              <h2 className="text-[1.2em] font-bold text-[var(--rose)]">Programa de Madrinhas Corporativas</h2>
              <p className="leading-relaxed">{company.mentorshipProgram}</p>
            </section>
          </div>
        )}

        {/* ABA 2: MINHAS VAGAS */}
        {tab === 'jobs' && (
          <section aria-label="Gestão de vagas da empresa" className="grid gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className={heading}>Vagas oferecidas por {company.name}</h2>
              <button type="button" className={primary} onClick={openNewJobForm}>
                Publicar nova vaga
              </button>
            </div>

            {(creatingJob || editingJobId) && (
              <div className={`${box} grid gap-4 border-2 border-[var(--accent)]`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[1.2em] font-bold text-[var(--accent)]">
                    {editingJobId ? 'Editar vaga publicada' : 'Publicar nova vaga inclusiva'}
                  </h3>
                  <span className="text-[.88em] text-[var(--muted)]">Preencha apenas o que desejar</span>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="grid gap-1 font-bold">
                    Título da vaga
                    <input
                      className={field}
                      value={jobForm.title}
                      onChange={e => setJobForm({ ...jobForm, title: e.target.value })}
                    />
                  </label>
                  <label className="grid gap-1 font-bold">
                    Área
                    <input
                      className={field}
                      value={jobForm.area}
                      onChange={e => setJobForm({ ...jobForm, area: e.target.value })}
                    />
                  </label>
                  <label className="grid gap-1 font-bold">
                    Modalidade
                    <select
                      className={field}
                      value={jobForm.mode}
                      onChange={e =>
                        setJobForm({
                          ...jobForm,
                          mode: e.target.value as CompanyJobItem['mode'],
                        })
                      }
                    >
                      <option>Remoto</option>
                      <option>Híbrido</option>
                      <option>Presencial</option>
                    </select>
                  </label>
                  <label className="grid gap-1 font-bold">
                    Localização
                    <input
                      className={field}
                      value={jobForm.location}
                      onChange={e => setJobForm({ ...jobForm, location: e.target.value })}
                    />
                  </label>
                  <label className="grid gap-1 font-bold">
                    Faixa salarial
                    <input
                      className={field}
                      value={jobForm.salary}
                      onChange={e => setJobForm({ ...jobForm, salary: e.target.value })}
                    />
                  </label>
                  <label className="grid gap-1 font-bold">
                    Status da vaga
                    <select
                      className={field}
                      value={jobForm.status}
                      onChange={e =>
                        setJobForm({
                          ...jobForm,
                          status: e.target.value as CompanyJobItem['status'],
                        })
                      }
                    >
                      <option>Ativa</option>
                      <option>Em triagem</option>
                      <option>Pausada</option>
                    </select>
                  </label>
                </div>

                <label className="grid gap-1 font-bold">
                  Recursos de acessibilidade e adaptações oferecidas
                  <input
                    className={field}
                    value={jobForm.accessSummary}
                    onChange={e => setJobForm({ ...jobForm, accessSummary: e.target.value })}
                  />
                </label>

                <label className="grid gap-1 font-bold">
                  Requisitos e atividades principais
                  <textarea
                    rows={2}
                    className={field}
                    value={jobForm.requirements}
                    onChange={e => setJobForm({ ...jobForm, requirements: e.target.value })}
                  />
                </label>

                <div className="flex flex-wrap justify-end gap-2">
                  <button
                    type="button"
                    className={button}
                    onClick={() => {
                      setCreatingJob(false)
                      setEditingJobId(null)
                    }}
                  >
                    Cancelar
                  </button>
                  <button type="button" className={primary} onClick={saveJobForm}>
                    {editingJobId ? 'Salvar alterações da vaga' : 'Publicar vaga'}
                  </button>
                </div>
              </div>
            )}

            {jobs.map(job => (
              <article key={job.id} className={`${box} grid gap-3`}>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="grid gap-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-[1.2em] font-bold text-[var(--accent)]">{job.title}</h3>
                      <span
                        className={`rounded-full px-3 py-0.5 text-[.82em] font-bold ${
                          job.status === 'Ativa'
                            ? 'bg-[var(--blue-soft)] text-[var(--accent)]'
                            : job.status === 'Em triagem'
                              ? 'bg-[var(--rose-soft)] text-[var(--rose)]'
                              : 'bg-[var(--tint)] text-[var(--muted)]'
                        }`}
                      >
                        {job.status}
                      </span>
                    </div>
                    <p className="text-[.92em] text-[var(--muted)]">
                      {job.area} · {job.location} ({job.mode}) · {job.salary || 'Faixa a combinar'} · Publicada em {job.publishedAt}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      className={primary}
                      onClick={() => openEditJobForm(job)}
                    >
                      Editar vaga
                    </button>
                    <button
                      type="button"
                      className={button}
                      onClick={() => setTab('candidates')}
                    >
                      Candidatas ({job.applicants})
                    </button>
                    <button
                      type="button"
                      className={textButton}
                      onClick={() => toggleJobStatus(job.id)}
                    >
                      {job.status === 'Ativa' ? 'Pausar' : 'Reativar'}
                    </button>
                    <button
                      type="button"
                      className={textButton}
                      onClick={() => removeJob(job.id)}
                    >
                      Excluir
                    </button>
                  </div>
                </div>

                <p className="text-[.95em]">{job.requirements}</p>
                <p className="rounded-xl bg-[var(--rose-soft)] px-3.5 py-2 text-[.92em] font-bold text-[var(--rose)]">
                  Acessibilidade: {job.accessSummary}
                </p>
              </article>
            ))}
          </section>
        )}

        {/* ABA 3: CANDIDATURAS */}
        {tab === 'candidates' && (
          <section aria-label="Candidaturas recebidas" className="grid gap-4">
            <div className="rounded-2xl bg-[var(--blue-soft)] p-4 text-[.95em]">
              <p className="font-bold text-[var(--accent)]">Privacidade e avaliação justa</p>
              <p className="mt-1">
                O painel exibe competências profissionais e apenas os recursos de acessibilidade que cada candidata autorizou compartilhar para a entrevista.
              </p>
            </div>

            {candidates.map(cand => (
              <article key={cand.id} className={`${box} grid gap-3`}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5">
                    <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[var(--rose-soft)] font-bold text-[var(--rose)]">
                      {initials(cand.name)}
                    </span>
                    <div>
                      <h3 className="text-[1.15em] font-bold">{cand.name}</h3>
                      <p className="text-[.92em] text-[var(--muted)]">{cand.role}</p>
                      <p className="mt-0.5 text-[.88em] font-bold text-[var(--accent)]">
                        Vaga: {cand.jobTitle} · Enviada em {cand.appliedAt}
                      </p>
                    </div>
                  </div>

                  <span className="rounded-full bg-[var(--rose-soft)] px-3.5 py-1 text-[.85em] font-bold text-[var(--rose)]">
                    {cand.stage}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {cand.skills.map(skill => (
                    <span
                      key={skill}
                      className="rounded-full bg-[var(--blue-soft)] px-3 py-1 text-[.82em] font-bold text-[var(--accent)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <p className="rounded-xl bg-[var(--tint)] px-3.5 py-2 text-[.92em]">
                  <strong className="text-[var(--rose)]">Adaptações autorizadas pela candidata:</strong>{' '}
                  {cand.authorizedAccess}
                </p>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    className={primary}
                    onClick={() => advanceCandidate(cand.id)}
                  >
                    Avançar etapa
                  </button>
                  <button
                    type="button"
                    className={button}
                    onClick={() => notify(`Convite de entrevista acessível enviado para ${cand.name}.`)}
                  >
                    Agendar entrevista acessível
                  </button>
                </div>
              </article>
            ))}
          </section>
        )}

        {/* ABA 4: SELO GOOD TO WORK E AVALIAÇÕES */}
        {tab === 'seal' && (
          <div className="grid gap-5">
            <section className={`${box} grid gap-4`}>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className={heading}>Selo Good to Work — Acessa Elas</h2>
                  <p className="mt-1 text-[var(--muted)]">
                    Certificação concedida com base em infraestrutura verificada e relatos reais de mulheres com deficiência.
                  </p>
                </div>
                {company.seal === 'Selo concedido' ? (
                  <SealMark seal={company.seal} />
                ) : (
                  <span className="rounded-full border border-[var(--soft)] bg-[var(--tint)] px-4 py-2 font-bold text-[var(--muted)]">
                    Good to Work · {company.seal.toLowerCase()}
                  </span>
                )}
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl bg-[var(--tint)] p-4">
                  <p className="font-bold text-[var(--accent)]">Acessibilidade na seleção</p>
                  <p className="mt-1 text-[1.2em] font-bold">96% aprovado</p>
                </div>
                <div className="rounded-2xl bg-[var(--tint)] p-4">
                  <p className="font-bold text-[var(--accent)]">Adaptação no dia a dia</p>
                  <p className="mt-1 text-[1.2em] font-bold">92% aprovado</p>
                </div>
                <div className="rounded-2xl bg-[var(--tint)] p-4">
                  <p className="font-bold text-[var(--accent)]">Acolhimento da liderança</p>
                  <p className="mt-1 text-[1.2em] font-bold">94% aprovado</p>
                </div>
              </div>
            </section>

            <section className={`${box} grid gap-4`}>
              <h3 className="text-[1.2em] font-bold">Avaliações verificadas e resposta institucional</h3>

              <article className="grid gap-2 rounded-2xl border border-[var(--soft)] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-bold text-[var(--accent)]">Colaboradora PcD · Área de Produto</p>
                  <span className="text-[.88em] text-[var(--muted)]">Nota 4,5 · Verificada</span>
                </div>
                <p className="text-[.95em] leading-relaxed">
                  “Processo seletivo muito respeitoso, com roteiro enviado antes e total abertura para adaptar ferramentas. No primeiro dia senti falta apenas de um guia mais rápido para configurar os acessos internos.”
                </p>

                {publicReply && (
                  <div className="mt-2 rounded-xl bg-[var(--blue-soft)] p-3.5 text-[.92em]">
                    <p className="font-bold text-[var(--accent)]">Resposta de {company.name}</p>
                    <p className="mt-1">{publicReply}</p>
                  </div>
                )}

                <div className="mt-2 grid gap-2 sm:grid-cols-[1fr_auto]">
                  <input
                    className={field}
                    aria-label="Responder avaliação publicamente"
                    value={replyText}
                    onChange={e => setReplyText(e.target.value)}
                  />
                  <button
                    type="button"
                    className={primary}
                    onClick={() => {
                      if (!replyText.trim()) return
                      setPublicReply(replyText.trim())
                      setReplyText('')
                      notify('Resposta institucional publicada.')
                    }}
                  >
                    Publicar resposta
                  </button>
                </div>
              </article>
            </section>
          </div>
        )}
      </div>
    </div>
  )
}