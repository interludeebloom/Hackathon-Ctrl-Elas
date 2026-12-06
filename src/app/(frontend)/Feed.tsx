import { useEffect, useRef, useState } from 'react'
import { box, button, field, initials, personalData, primary, share } from './ui'

const kinds = [
  'Publicação',
  'Projeto',
  'Conquista',
  'Experiência profissional',
  'Pedido de indicação',
  'Oferta de indicação',
  'Evento ou oportunidade',
  'Alerta de acessibilidade',
] as const

export const tagColors: Record<string, { on: string; off: string; badge: string }> = {
  Publicação: {
    on: 'border-[#315f86] bg-[#315f86] text-white shadow-md shadow-[#315f86]/25',
    off: 'border-[#315f86]/35 bg-[#dceaf4]/70 text-[#234866] hover:border-[#315f86] hover:bg-[#dceaf4]',
    badge: 'bg-[#dceaf4] text-[#234866]',
  },
  Projeto: {
    on: 'border-[#6b3fa0] bg-[#6b3fa0] text-white shadow-md shadow-[#6b3fa0]/25',
    off: 'border-[#6b3fa0]/35 bg-[#ede5f8]/70 text-[#4c2878] hover:border-[#6b3fa0] hover:bg-[#ede5f8]',
    badge: 'bg-[#ede5f8] text-[#4c2878]',
  },
  Conquista: {
    on: 'border-[#9a5b08] bg-[#9a5b08] text-white shadow-md shadow-[#9a5b08]/25',
    off: 'border-[#9a5b08]/35 bg-[#fef3c7]/80 text-[#784304] hover:border-[#9a5b08] hover:bg-[#fef3c7]',
    badge: 'bg-[#fef3c7] text-[#784304]',
  },
  'Experiência profissional': {
    on: 'border-[#0f766e] bg-[#0f766e] text-white shadow-md shadow-[#0f766e]/25',
    off: 'border-[#0f766e]/35 bg-[#ccfbf1]/70 text-[#115e59] hover:border-[#0f766e] hover:bg-[#ccfbf1]',
    badge: 'bg-[#ccfbf1] text-[#115e59]',
  },
  'Pedido de indicação': {
    on: 'border-[#9d3b64] bg-[#9d3b64] text-white shadow-md shadow-[#9d3b64]/25',
    off: 'border-[#9d3b64]/35 bg-[#f7e1ea]/75 text-[#7a294b] hover:border-[#9d3b64] hover:bg-[#f7e1ea]',
    badge: 'bg-[#f7e1ea] text-[#7a294b]',
  },
  'Oferta de indicação': {
    on: 'border-[#157347] bg-[#157347] text-white shadow-md shadow-[#157347]/25',
    off: 'border-[#157347]/35 bg-[#dcfce7]/75 text-[#14532d] hover:border-[#157347] hover:bg-[#dcfce7]',
    badge: 'bg-[#dcfce7] text-[#14532d]',
  },
  'Evento ou oportunidade': {
    on: 'border-[#4338ca] bg-[#4338ca] text-white shadow-md shadow-[#4338ca]/25',
    off: 'border-[#4338ca]/35 bg-[#e0e7ff]/75 text-[#312e81] hover:border-[#4338ca] hover:bg-[#e0e7ff]',
    badge: 'bg-[#e0e7ff] text-[#312e81]',
  },
  'Alerta de acessibilidade': {
    on: 'border-[#b93815] bg-[#b93815] text-white shadow-md shadow-[#b93815]/25',
    off: 'border-[#b93815]/35 bg-[#ffedd5]/80 text-[#9a2e11] hover:border-[#b93815] hover:bg-[#ffedd5]',
    badge: 'bg-[#ffedd5] text-[#9a2e11]',
  },
}

export type Post = {
  id: number
  name: string
  role: string
  kind: string
  tags?: string[]
  date: string
  text: string
  likes: number
  comments: string[]
  liked?: boolean
  saved?: boolean
  media?: { url: string; video: boolean; alt: string; captions?: string }
  link?: { label: string; url: string }
  art?: string
}

const post = (
  id: number,
  name: string,
  role: string,
  kind: string,
  date: string,
  text: string,
  likes: number,
  comments: string[] = [],
  art?: string,
  media?: Post['media'],
  link?: Post['link']
): Post => ({ id, name, role, kind, date, text, likes, comments, art, media, link })

const iconBtn =
  'inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 font-bold transition hover:bg-[var(--tint)] hover:text-[var(--rose)] aria-pressed:border-[var(--rose)] aria-pressed:bg-[var(--rose-soft)] aria-pressed:text-[var(--rose)]'

function Icon({ d, fill, size = 'size-5' }: { d: string; fill?: boolean; size?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={`${size} shrink-0`}
      fill={fill ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={d} />
    </svg>
  )
}

const norm = (t: string) => t.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

export const seed: Post[] = [
  post(
    9,
    'Larissa Monteiro',
    'Designer de Produto Sênior · mulher PcD',
    'Conquista',
    '06/12/2026',
    'Fechei mais uma oficina prática de acessibilidade no produto com o time! Testamos protótipos de alto contraste e fluxos de teclado com leitor de tela direto nas etapas iniciais de criação. Quando inclusão entra no rascunho, todo mundo ganha autonomia.',
    41,
    [
      'Renata: Que registro lindo, Larissa! Essa oficina fez muita diferença para quem está começando.',
      'Camila: Referência necessária! Levar teste com leitor de tela para o início muda o produto inteiro.',
    ],
    undefined,
    {
      url: '/post-oficina-acessibilidade.jpg',
      video: false,
      alt: 'Designer de produto brasileira de óculos apresentando wireframes de interface em alto contraste no notebook e cartões de contraste cromático em uma mesa de madeira para duas colegas sorridentes.',
    }
  ),
  post(
    7,
    'Camila Ferreira',
    'Educadora digital · mulher PcD',
    'Publicação',
    '06/12/2026',
    'Leitura inspiradora para começar a semana! A matéria do Ministério das Comunicações mostra como o acesso à tecnologia, à capacitação digital e à conectividade fortalece a autonomia financeira das mulheres, amplia nossas vozes e ajuda a reduzir desigualdades históricas. Quando a tecnologia é acessível, ela abre caminhos reais.',
    27,
    [
      'Larissa: Que foto linda! Capacitação acessível muda trajetórias inteiras.',
      'Paula: Obrigada por compartilhar, vou levar essa referência para a equipe.',
    ],
    undefined,
    {
      url: '/post-inclusao-digital.jpg',
      video: false,
      alt: 'Grupo de mulheres sorrindo reunidas em uma sala de informática, acompanhando uma participante sentada em frente ao computador.',
    },
    {
      label:
        'Inclusão digital de mulheres fortalece a autonomia feminina, amplia vozes e reduz desigualdades históricas · gov.br',
      url: 'https://www.gov.br/mcom/pt-br/noticias/2026/marco/inclusao-digital-de-mulheres-fortalece-a-autonomia-feminina-amplia-vozes-e-reduz-desigualdades-historicas',
    }
  ),
  post(
    8,
    'Marina Costa',
    'Desenvolvedora front-end',
    'Projeto',
    '05/12/2026',
    'Montei meu vision board para os próximos meses: manter a rotina de estudos organizada, evoluir na programação, cuidar da minha fé, celebrar cada conquista com leveza e construir meu espaço com autonomia. Visualizar onde queremos chegar ajuda muito a manter o foco no dia a dia. Mais alguém aqui também faz quadro dos sonhos?',
    34,
    [
      'Bianca: Amei o código ali no topo! O meu também tem metas de carreira e descanso.',
      'Joana: Fazer vision board me ajudou muito a celebrar as pequenas vitórias.',
    ],
    undefined,
    {
      url: '/post-visionboard.jpg',
      video: false,
      alt: 'Vision board em formato de colagem com mesa de estudos organizada, nascer do sol no mar, tela com código de programação, silhueta de casal, interior de uma igreja, mulher saltando feliz e fachada acolhedora com janela e porta de madeira.',
    }
  ),
  post(
    1,
    'Larissa Monteiro',
    'Designer de produto · mulher PcD',
    'Projeto',
    '04/12/2026',
    'Atualizei meu portfólio com um guia de contraste e tipografia para pequenos negócios, pensado também para quem tem baixa visão.',
    14,
    ['Joana: O guia faz toda a diferença!'],
    'Três estudos de marca em azul e rosa'
  ),
  post(
    2,
    'Bianca Rocha',
    'Analista de dados',
    'Conquista',
    '03/12/2026',
    'Concluí minha primeira certificação em análise de dados. Obrigada a quem estudou comigo.',
    32
  ),
  post(
    3,
    'Joana Alves',
    'Redatora e revisora · mulher PcD',
    'Experiência profissional',
    '02/12/2026',
    'Pedi que os combinados das reuniões fossem registrados por escrito e a equipe adotou para todo mundo. Foi uma experiência muito positiva.',
    21,
    ['Renata: Pauta enviada antes também ajuda muito.']
  ),
  post(
    4,
    'Integrante anônima',
    'Identidade protegida',
    'Alerta de acessibilidade',
    '30/11/2026',
    'Em um processo seletivo, a plataforma de teste não funcionava com leitor de tela. Pergunte sobre o formato do teste antes. Não identificamos empresa nem pessoas neste relato.',
    18
  ),
  post(
    5,
    'Renata Lima',
    'Mentora da comunidade',
    'Oferta de indicação',
    '29/11/2026',
    'Posso indicar duas profissionais de atendimento para uma seleção por texto. Comente se quiser saber mais.',
    9
  ),
  post(
    6,
    'Paula Nunes',
    'Líder de design',
    'Evento ou oportunidade',
    '27/11/2026',
    'Minha equipe abriu uma vaga remota de design. A entrevista pode ser por texto ou vídeo com legendas.',
    11
  ),
]

export default function Feed({ active, name, photo }: { active: boolean; name: string; photo: string }) {
  const [posts, setPosts] = useState(seed)
  const [tagFilter, setTagFilter] = useState('')
  const [onlySaved, setOnlySaved] = useState(false)
  const [onlyMedia, setOnlyMedia] = useState(false)
  const [openFilters, setOpenFilters] = useState(false)
  const [query, setQuery] = useState('')
  const [text, setText] = useState('')
  const [kind, setKind] = useState<string>('Publicação')
  const [media, setMedia] = useState<Post['media']>()
  const [anonymous, setAnonymous] = useState(false)
  const [error, setError] = useState('')
  const [opened, setOpened] = useState<number | null>(null)
  const [comment, setComment] = useState('')
  const [message, setMessage] = useState('')
  const [reset, setReset] = useState(0)
  const [zoomed, setZoomed] = useState<{ url: string; alt: string } | null>(null)
  const lightbox = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dlg = lightbox.current
    if (!dlg) return
    if (zoomed && !dlg.open) dlg.showModal()
    if (!zoomed && dlg.open) dlg.close()
  }, [zoomed])

  const update = (id: number, fn: (p: Post) => Post) => setPosts(c => c.map(p => (p.id === id ? fn(p) : p)))
  const q = norm(query.trim())
  const shown = posts.filter(p => {
    const matchesTag = !tagFilter || (p.tags ?? [p.kind]).includes(tagFilter)
    const matchesSaved = !onlySaved || Boolean(p.saved)
    const matchesMedia = !onlyMedia || Boolean(p.media || p.art)
    const matchesQuery = !q || norm(`${p.name} ${p.role} ${p.kind} ${p.text}`).includes(q)
    return matchesTag && matchesSaved && matchesMedia && matchesQuery
  })

  const savedCount = posts.filter(p => p.saved).length
  const countByKind = (k: string) => posts.filter(p => (p.tags ?? [p.kind]).includes(k)).length
  const clearFilters = () => {
    setTagFilter('')
    setOnlySaved(false)
    setOnlyMedia(false)
    setMessage('')
  }
  const chips: [string, string, () => void][] = [
    ...(tagFilter ? ([['tag', `Tema: ${tagFilter}`, () => setTagFilter('')]] as [string, string, () => void][]) : []),
    ...(onlySaved ? ([['saved', 'Somente salvos', () => setOnlySaved(false)]] as [string, string, () => void][]) : []),
    ...(onlyMedia ? ([['media', 'Com mídia', () => setOnlyMedia(false)]] as [string, string, () => void][]) : []),
  ]
  const totalFilters = chips.length

  function publish() {
    const found = personalData(`${text} ${media?.alt ?? ''}`)
    if (found) {
      setError(`O texto parece conter ${found}. Apague para proteger a privacidade.`)
      return
    }
    if (!text.trim()) {
      setError('Escreva o texto da publicação.')
      return
    }
    if (media && !media.alt.trim()) {
      setError('Descreva a imagem ou o vídeo, para quem usa leitor de tela.')
      return
    }
    if (media?.video && !media.captions) {
      setError('Adicione o arquivo de legendas (.vtt) do vídeo.')
      return
    }
    setPosts(c => [
      {
        id: Date.now(),
        name: anonymous ? 'Integrante anônima' : name,
        role: anonymous ? 'Identidade protegida' : 'Integrante da comunidade',
        kind,
        date: new Date().toLocaleDateString('pt-BR'),
        text: text.trim(),
        likes: 0,
        comments: [],
        media,
      },
      ...c,
    ])
    setText('')
    setMedia(undefined)
    setAnonymous(false)
    setError('')
    setKind('Publicação')
    setTagFilter('')
    setOnlySaved(false)
    setOnlyMedia(false)
    setQuery('')
    setReset(reset + 1)
    setMessage('Publicação adicionada com sucesso.')
  }

  return (
    <div hidden={!active}>
      <div className="grid gap-5">
        <p className="text-[1.15em]">
          Um espaço para compartilhar experiências, reconhecer talentos e fortalecer outras mulheres.
        </p>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_24rem]">
          <section aria-label="Publicações" className="grid min-w-0 gap-4">
            <search className="grid gap-3">
              <div className="flex flex-wrap items-end gap-3">
                <label className="grid min-w-0 flex-1 gap-1 font-bold sm:min-w-60">
                  Pesquise na comunidade
                  <input
                    type="search"
                    placeholder="Assunto, pessoa ou palavra-chave..."
                    className={field}
                    value={query}
                    onChange={e => setQuery(e.target.value)}
                  />
                </label>
                <button
                  type="button"
                  aria-expanded={openFilters}
                  aria-controls="filtros-comunidade"
                  onClick={() => setOpenFilters(o => !o)}
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 font-bold"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M4 6h16M7 12h10M10 18h4" />
                  </svg>
                  Filtros
                  {totalFilters > 0 && (
                    <span className="grid size-6 place-items-center rounded-full bg-[var(--accent)] text-[.8em] text-[var(--on)]">
                      <span className="sr-only">ativos: </span>
                      {totalFilters}
                    </span>
                  )}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    width="16"
                    height="16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={`transition-transform ${openFilters ? 'rotate-180' : ''}`}
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>
              </div>

              {chips.length > 0 && (
                <ul aria-label="Filtros escolhidos" className="flex flex-wrap gap-2">
                  {chips.map(([key, label, remove]) => (
                    <li key={key}>
                      <button
                        type="button"
                        onClick={remove}
                        aria-label={`Remover filtro ${label}`}
                        className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-[var(--rose-soft)] px-3 text-[.85em] font-bold text-[var(--rose)]"
                      >
                        {label}
                        <span aria-hidden="true">×</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              {openFilters && (
                <div id="filtros-comunidade" data-enter className="rounded-2xl border border-[var(--soft)] bg-[var(--surface)] p-4">
                  <div className="grid gap-4">
                    <label className="grid max-w-sm gap-1 text-[.95em] font-bold">
                      Tema
                      <select
                        className={field}
                        value={tagFilter}
                        onChange={e => {
                          setTagFilter(e.target.value)
                          setMessage('')
                        }}
                      >
                        <option value="">Todos os temas ({posts.length})</option>
                        {kinds.map(k => (
                          <option key={k} value={k}>
                            {k} ({countByKind(k)})
                          </option>
                        ))}
                      </select>
                    </label>

                    <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
                      <label className="flex min-h-11 cursor-pointer items-center gap-2">
                        <input
                          type="checkbox"
                          className="size-5 accent-[var(--rose)]"
                          checked={onlySaved}
                          onChange={e => setOnlySaved(e.target.checked)}
                        />
                        Somente salvos ({savedCount})
                      </label>
                      <label className="flex min-h-11 cursor-pointer items-center gap-2">
                        <input
                          type="checkbox"
                          className="size-5 accent-[var(--rose)]"
                          checked={onlyMedia}
                          onChange={e => setOnlyMedia(e.target.checked)}
                        />
                        Com imagem ou vídeo
                      </label>
                      <button
                        type="button"
                        className="min-h-11 font-bold text-[var(--accent)] underline underline-offset-4"
                        onClick={clearFilters}
                      >
                        Limpar filtros
                      </button>
                    </div>

                    <button
                      type="button"
                      className="min-h-11 justify-self-start rounded-full bg-[var(--accent)] px-6 font-bold text-[var(--on)]"
                      onClick={() => setOpenFilters(false)}
                    >
                      Ver {shown.length} {shown.length === 1 ? 'publicação' : 'publicações'}
                    </button>
                  </div>
                </div>
              )}
            </search>

            <p role="status" className="text-[.92em] font-semibold text-[var(--muted)]">
              {shown.length} {shown.length === 1 ? 'publicação' : 'publicações'}
              {query.trim() ? ` para “${query.trim()}”` : ''}.{message ? ` ${message}` : ''}
            </p>

            {!shown.length && (
              <div className={`${box} grid justify-items-start gap-2`}>
                <p className="font-bold">Nenhuma publicação encontrada.</p>
                <p className="text-[.92em] text-[var(--muted)]">
                  {onlySaved
                    ? 'Salve publicações interessantes usando o ícone de marcador para vê-las aqui.'
                    : 'Tente remover algum filtro ou ajustar a busca.'}
                </p>
                <button
                  type="button"
                  className={button}
                  onClick={() => {
                    clearFilters()
                    setQuery('')
                  }}
                >
                  Limpar filtros
                </button>
              </div>
            )}

            <div data-enter className="grid min-w-0 gap-4">
              {shown.map(p => (
                <article key={p.id} className={`lift ${box} grid min-w-0 gap-3 break-words`}>
                  <header className="flex flex-wrap items-center gap-3">
                    {photo && p.name === name ? (
                      <img src={photo} alt="" className="size-12 rounded-full object-cover" />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="grid size-12 shrink-0 place-items-center rounded-full bg-[var(--blue-soft)] font-bold text-[var(--blue)]"
                      >
                        {initials(p.name)}
                      </span>
                    )}
                    <div className="min-w-0 flex-1">
                      <h3 className="font-bold">{p.name}</h3>
                      <p className="text-[.9em] text-[var(--muted)]">
                        {p.role} · {p.date}
                      </p>
                    </div>
                    <ul aria-label="Tags" className="flex flex-wrap gap-1">
                      {(p.tags ?? [p.kind]).map(t => (
                        <li key={t}>
                          <button
                            type="button"
                            title={`Filtrar por ${t}`}
                            onClick={() => {
                              setTagFilter(t)
                              setMessage(`Filtrado por ${t}.`)
                            }}
                            className={`rounded-full px-2.5 py-0.5 text-[.75em] font-semibold transition hover:brightness-95 ${tagColors[t]?.badge ?? 'bg-[var(--rose-soft)] text-[var(--rose)]'}`}
                          >
                            <span aria-hidden="true" className="opacity-60">
                              #
                            </span>
                            {t}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </header>

                  <p className="whitespace-pre-wrap leading-relaxed">{p.text}</p>

                  {p.link && (
                    <a
                      href={p.link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-[var(--soft)] bg-[var(--bg)] px-3.5 py-2.5 text-[.9em] font-semibold text-[var(--accent)] transition hover:bg-[var(--tint)] hover:underline"
                    >
                      <span aria-hidden="true">↗</span>
                      <span>{p.link.label}</span>
                    </a>
                  )}

                  {p.art && (
                    <svg
                      role="img"
                      aria-label={p.art}
                      viewBox="0 0 600 200"
                      className="w-full rounded-xl bg-[var(--surface)]"
                    >
                      <rect width="190" height="200" fill="#315f86" />
                      <rect x="205" width="190" height="200" fill="#f1dfe6" />
                      <rect x="410" width="190" height="200" fill="#87445f" />
                      <circle cx="95" cy="100" r="46" fill="#dceaf4" />
                      <path d="M255 140 300 55l45 85z" fill="#87445f" />
                      <rect x="460" y="55" width="90" height="90" rx="26" fill="#f1dfe6" />
                    </svg>
                  )}

                  {media_(p, setZoomed)}

                  <div className="flex flex-wrap items-center gap-2 border-t border-[var(--soft)] pt-3">
                    <button
                      className={iconBtn}
                      aria-label="Curtir"
                      title="Curtir"
                      aria-pressed={!!p.liked}
                      onClick={() => update(p.id, x => ({ ...x, liked: !x.liked, likes: x.likes + (x.liked ? -1 : 1) }))}
                    >
                      <Icon
                        d="M12 21s-7.5-4.6-9.5-9.2C1.2 8.6 3 5 6.5 5c2 0 3.5 1.1 4.5 2.6C12 6.1 13.5 5 15.5 5 19 5 20.8 8.6 19.5 11.8 19.5 11.8 12 21 12 21z"
                        fill={!!p.liked}
                      />
                      <span aria-hidden="true">{p.likes}</span>
                    </button>
                    <button
                      className={iconBtn}
                      aria-label={`Comentar (${p.comments.length} comentários)`}
                      title="Comentar"
                      aria-expanded={opened === p.id}
                      onClick={() => {
                        setOpened(opened === p.id ? null : p.id)
                        setComment('')
                      }}
                    >
                      <Icon d="M21 12a8 8 0 0 1-11.8 7L3 20.5l1.5-5.2A8 8 0 1 1 21 12z" />
                      <span aria-hidden="true">{p.comments.length}</span>
                    </button>
                    <button
                      className={iconBtn}
                      aria-label="Compartilhar"
                      title="Compartilhar"
                      onClick={async () => setMessage(await share(`${p.name}: ${p.text}`))}
                    >
                      <Icon d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M16 6l-4-4-4 4M12 2v13" />
                    </button>
                    <button
                      className={iconBtn}
                      aria-label="Salvar"
                      title="Salvar"
                      aria-pressed={!!p.saved}
                      onClick={() => update(p.id, x => ({ ...x, saved: !x.saved }))}
                    >
                      <Icon d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z" fill={!!p.saved} />
                    </button>
                    <button
                      className="ml-auto min-h-11 px-2 text-[.75em] text-[var(--muted)] underline-offset-2 hover:text-[var(--text)] hover:underline"
                      onClick={() => setMessage('Denúncia recebida. Nossa equipe irá analisar a publicação.')}
                    >
                      Denunciar
                    </button>
                  </div>

                  {opened === p.id && (
                    <div className="grid gap-3">
                      {p.comments.length ? (
                        <ul className="grid gap-2">
                          {p.comments.map((c, i) => (
                            <li key={i} className="rounded-lg bg-[var(--blue-soft)] p-3">
                              {c}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p>Ainda não há comentários.</p>
                      )}
                      <form
                        className="grid gap-2"
                        onSubmit={e => {
                          e.preventDefault()
                          if (!comment.trim()) return
                          const found = personalData(comment)
                          if (found) {
                            setMessage(`O comentário parece conter ${found}.`)
                            return
                          }
                          update(p.id, x => ({ ...x, comments: [...x.comments, `Você: ${comment.trim()}`] }))
                          setComment('')
                        }}
                      >
                        <label className="grid gap-1 font-bold">
                          Seu comentário
                          <input
                            required
                            maxLength={300}
                            className={field}
                            value={comment}
                            onChange={e => setComment(e.target.value)}
                          />
                        </label>
                        <button className={`${button} justify-self-start`}>Enviar comentário</button>
                      </form>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>

          <aside aria-label="Nova publicação" className="order-first min-w-0 lg:sticky lg:top-24 lg:order-last">
            <form
              noValidate
              className={`${box} grid gap-3`}
              onSubmit={e => {
                e.preventDefault()
                publish()
              }}
            >
              <fieldset className="grid gap-2">
                <legend className="mb-1 text-[1.2em] font-bold leading-snug">
                  <h2>O que você gostaria de compartilhar hoje?</h2>
                </legend>
                <p className="text-[.85em] text-[var(--muted)]">Escolha a tag da sua publicação.</p>
                <div className="flex flex-wrap gap-1.5">
                  {kinds.map(k => {
                    const on = kind === k
                    const c = tagColors[k]
                    return (
                      <label
                        key={k}
                        className={`group inline-flex min-h-8 cursor-pointer select-none items-center gap-1 rounded-full border px-2.5 py-0.5 text-[.76em] font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--accent)] ${on ? c.on : c.off}`}
                      >
                        <input
                          type="radio"
                          name="post-kind"
                          value={k}
                          checked={on}
                          onChange={() => setKind(k)}
                          className="sr-only"
                        />
                        <span aria-hidden="true" className={on ? '' : 'opacity-60 group-hover:opacity-100'}>
                          {on ? '✓' : '#'}
                        </span>
                        {k}
                      </label>
                    )
                  })}
                </div>
              </fieldset>

              <label className="grid gap-1 text-[.95em] font-bold">
                <span className="flex items-baseline justify-between gap-2">
                  <span>Sua publicação ({kind.toLowerCase()})</span>
                  <span className="text-[.8em] font-normal text-[var(--muted)]">{text.length}/1000</span>
                </span>
                <textarea
                  rows={4}
                  maxLength={1000}
                  placeholder="Compartilhe uma experiência, projeto, conquista ou oportunidade..."
                  className={field}
                  value={text}
                  onChange={e => {
                    setText(e.target.value)
                    setError('')
                  }}
                />
              </label>

              {media && (
                <div className="grid gap-2.5 rounded-xl border border-[var(--soft)] bg-[var(--bg)] p-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[.88em] font-bold">Prévia da mídia</span>
                    <button
                      type="button"
                      onClick={() => {
                        setMedia(undefined)
                        setReset(r => r + 1)
                        setError('')
                      }}
                      className="min-h-9 rounded-lg px-2 text-[.82em] font-semibold text-[var(--rose)] hover:bg-[var(--rose-soft)]"
                    >
                      Remover
                    </button>
                  </div>
                  {media.video ? (
                    <video controls src={media.url} className="max-h-44 w-full rounded-lg bg-black" />
                  ) : (
                    <img
                      src={media.url}
                      alt={media.alt || 'Prévia da imagem selecionada'}
                      className="max-h-44 w-full rounded-lg object-cover"
                    />
                  )}
                  <label className="grid gap-1 text-[.9em] font-bold">
                    Descrição da mídia
                    <input
                      className={field}
                      placeholder="Descreva para leitor de tela"
                      value={media.alt}
                      onChange={e => {
                        setMedia({ ...media, alt: e.target.value })
                        setError('')
                      }}
                    />
                  </label>
                  {media.video && (
                    <label className="grid gap-1 text-[.9em] font-bold">
                      Legendas (.vtt)
                      <input
                        type="file"
                        accept=".vtt"
                        className={field}
                        onChange={e => {
                          const f = e.target.files?.[0]
                          setMedia({ ...media, captions: f ? URL.createObjectURL(f) : undefined })
                          setError('')
                        }}
                      />
                    </label>
                  )}
                </div>
              )}

              <div className="grid gap-2">
                <label className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-[.88em] font-semibold transition hover:bg-[var(--tint)] focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--accent)]">
                  <input
                    key={reset}
                    type="file"
                    accept="image/*,video/*"
                    className="sr-only"
                    onChange={e => {
                      const f = e.target.files?.[0]
                      setMedia(f ? { url: URL.createObjectURL(f), video: f.type.startsWith('video'), alt: '' } : undefined)
                      setError('')
                    }}
                  />
                  <Icon d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" size="size-4" />
                  {media ? 'Trocar mídia' : 'Adicionar imagem ou vídeo'}
                </label>

                <label className="flex min-h-11 cursor-pointer items-center gap-2 text-[.9em]">
                  <input
                    type="checkbox"
                    className="size-5 shrink-0 accent-[var(--accent)]"
                    checked={anonymous}
                    onChange={e => setAnonymous(e.target.checked)}
                  />
                  Publicar sem me identificar
                </label>
              </div>

              {error && (
                <p role="alert" className="rounded-xl bg-[var(--rose-soft)] px-3 py-2 text-[.88em] font-bold text-[var(--rose)]">
                  {error}
                </p>
              )}

              <button className={`${primary} w-full`}>Publicar</button>

              <p className="text-[.8em] leading-relaxed text-[var(--muted)]">
                Não cite nomes, contatos ou diagnósticos. Todas as publicações contam com moderação humana.
              </p>
            </form>
          </aside>
        </div>
      </div>

      <dialog
        ref={lightbox}
        aria-label="Imagem ampliada"
        onClose={() => setZoomed(null)}
        onClick={e => {
          if (e.target === lightbox.current) setZoomed(null)
        }}
        className="m-auto max-h-[90dvh] w-[min(92vw,56rem)] overflow-auto rounded-2xl border border-[var(--soft)] bg-[var(--surface)] p-4 text-[var(--text)] shadow-2xl backdrop:bg-black/70"
      >
        {zoomed && (
          <div className="grid gap-3">
            <div className="flex justify-end">
              <button type="button" autoFocus className={button} onClick={() => setZoomed(null)}>
                Fechar
              </button>
            </div>
            <img src={zoomed.url} alt={zoomed.alt} className="max-h-[70dvh] w-full rounded-xl object-contain" />
            <p className="text-[.9em] text-[var(--muted)]">{zoomed.alt}</p>
          </div>
        )}
      </dialog>
    </div>
  )
}

function media_(p: Post, zoom: (m: { url: string; alt: string }) => void) {
  if (!p.media) return null
  if (p.media.video) {
    return (
      <video controls aria-label={p.media.alt} src={p.media.url} className="w-full rounded-xl">
        <track default kind="captions" srcLang="pt-BR" label="Português" src={p.media.captions} />
      </video>
    )
  }
  const { url, alt } = p.media
  return (
    <button
      type="button"
      aria-label={`Ampliar imagem: ${alt}`}
      onClick={() => zoom({ url, alt })}
      className="group relative block w-full overflow-hidden rounded-xl text-left focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
    >
      <img
        src={url}
        alt={alt}
        className="max-h-[28rem] w-full rounded-xl object-cover transition-transform duration-300 group-hover:scale-[1.015]"
      />
      <span
        aria-hidden="true"
        className="absolute right-3 bottom-3 rounded-full bg-black/65 px-3 py-1 text-[.78em] font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        Ampliar imagem
      </span>
    </button>
  )
}
