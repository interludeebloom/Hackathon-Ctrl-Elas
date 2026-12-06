'use client'
import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

/*
  Deck do pitch do AcessaElas (rota /pitch) — 12 slides, palco fixo 1280×720.
  Atalhos: → / Espaço / PageDown = próximo · ← / PageUp = anterior · Home / End = primeiro / último
           N = notas do apresentador · F = tela cheia · R = zerar cronômetro
  A URL guarda o slide atual (/pitch#1 a /pitch#12).
  Slides 7 e 9 embutem o próprio site ao vivo. Quando o foco está dentro do site, use a pílula
  no canto inferior direito (← ↻ ↗ →). Passadores de slide (PageUp/PageDown) funcionam mesmo assim.
*/

type Demo = { src: string; title: string; fallback: string }
type Slide = {
  id: string
  title: string
  tone?: 'light' | 'deep'
  enter?: 'up' | 'side'
  foot?: ReactNode
  notes: string[]
  demo?: Demo
  body?: ReactNode
}

const SLIDE_W = 1280
const SLIDE_H = 720

// Rotas relativas reais do app: funcionam em localhost e no deploy. Nunca apontam para /pitch.
const DEMO_1: Demo = { src: '/?intro=0', title: 'Site do AcessaElas ao vivo: acesso e escolha de empresas', fallback: '/pitch/demo-inicio.png' }
const DEMO_2: Demo = { src: '/?aba=vagas&intro=0', title: 'Site do AcessaElas ao vivo: da vaga à permanência', fallback: '/pitch/demo-vagas.png' }

const Kicker = ({ children, pink }: { children: ReactNode; pink?: boolean }) => (
  <p className={`kicker${pink ? ' pink' : ''}`}>{children}</p>
)

function Meter({ value, color, label }: { value: number; color: string; label: string }) {
  const W = 280
  const fillW = (W * value) / 100
  return (
    <svg className="meter" viewBox={`0 0 ${W} 38`} width={W} height="38" role="img" aria-label={label}>
      <rect x="0" y="2" width={W} height="12" rx="6" fill="var(--neutral)" />
      <rect className="meter-fill" x="0" y="2" width={fillW} height="12" rx="6" fill={color} />
      <text className="meter-tick" x="0" y="32" textAnchor="start">0%</text>
      <text className="meter-val" x={fillW} y="32" textAnchor="middle">{value}%</text>
      <text className="meter-tick" x={W} y="32" textAnchor="end">100%</text>
    </svg>
  )
}

const Arrow = () => (
  <svg className="arrow" viewBox="0 0 40 16" width="40" height="16" aria-hidden="true">
    <path d="M1 8h34M28 2l7 6-7 6" fill="none" stroke="var(--blue)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const slides: Slide[] = [
  {
    id: 'abertura',
    title: 'Abertura',
    notes: [
      'Slide de abertura antes de disparar o cronômetro de 3 minutos (aperte R para zerar ao começar).',
      'Gancho rápido para entrar direto na história da Clara.',
    ],
    body: (
      <div className="content impact">
        <img src="/logo-acessa-elas.png" alt="Logo do AcessaElas" className="deck-logo" width={84} height={84} />
        <span className="rule pink" aria-hidden="true" />
        <div className="impact-text">
          <h1 className="opening-phrase">
            O talento existe.
            <br />
            O que falta é <span className="hl-pink">acesso</span> — e <span className="hl-blue">permanência</span>.
          </h1>
        </div>
      </div>
    ),
  },
  {
    id: 'clara',
    title: 'Clara Mendes',
    foot: 'Persona fictícia baseada em escuta inicial e dados reais.',
    notes: [
      '“Conheça a Clara. Ela tem 32 anos, é designer e é uma mulher com deficiência. Tem formação e portfólio, mas hoje depende de indicações de conhecidos. Quando tenta vagas formais, esbarra em cadastros pouco acessíveis e no desconforto de explicar sua deficiência antes de ser avaliada pelo trabalho. Na única vez em que entrou por cota, foi contratada, mas não foi incluída: sem adaptações nem apoio, acabou saindo.”',
    ],
    body: (
      <div className="content">
        <section className="card persona pink persona-solo">
          <h2>Clara Mendes</h2>
          <p className="role">32 anos · Designer · Mulher com deficiência</p>
          <ul>
            <li><b>Sem visibilidade</b></li>
            <li><b>Cadastros inacessíveis</b></li>
            <li><b>Contratada, não incluída</b></li>
          </ul>
        </section>
      </div>
    ),
  },
  {
    id: 'dados',
    title: 'Dados',
    foot: 'A Clara é fictícia. O cenário é real.',
    notes: [
      '“A Clara é fictícia. O cenário, infelizmente, não é. Segundo a 3ª edição do Radar da Inclusão, analisada pelo Meio & Mensagem (out/2026), o foco das empresas parou na contratação e falha nas etapas seguintes: 81% das mulheres cis com deficiência já enfrentaram preconceito ou discriminação no trabalho, e 56% afirmam não ter as mesmas oportunidades de desenvolvimento que seus colegas. Mesmo após mais de 33 anos, a Lei de Cotas abre a porta, mas não garante que ninguém fique.”',
    ],
    body: (
      <div className="content">
        <Kicker>Dados reais com fonte</Kicker>
        <h2>Ela não está só.</h2>
        <div className="grid three">
          <section className="card stat">
            <p className="big">81%</p>
            <p className="stat-label">das mulheres cis com deficiência já enfrentaram preconceito ou discriminação no trabalho</p>
            <Meter value={81} color="var(--blue)" label="81% das mulheres cis com deficiência já enfrentaram preconceito ou discriminação no trabalho" />
            <p className="source">Meio &amp; Mensagem · Radar da Inclusão (10/2026)</p>
          </section>
          <section className="card stat">
            <p className="big pink">56%</p>
            <p className="stat-label">afirmam não ter as mesmas oportunidades de desenvolvimento que seus colegas</p>
            <Meter value={56} color="var(--pink)" label="56% afirmam não ter as mesmas oportunidades de desenvolvimento que seus colegas" />
            <p className="source">Meio &amp; Mensagem · Radar da Inclusão (10/2026)</p>
          </section>
          <section className="card stat">
            <p className="big">+33 anos</p>
            <p className="stat-label">de Lei de Cotas</p>
            <div className="hbar-wrap" aria-hidden="true"><span className="hbar" /></div>
            <p className="stat-quote">Abre a porta, não garante permanência.</p>
            <p className="source">AgênciaGov (07/2024)</p>
          </section>
        </div>
      </div>
    ),
  },
  {
    id: 'acessaelas',
    title: 'AcessaElas',
    foot: 'Equipe CTRL + ELAS',
    notes: [
      'Após apresentar os dados, revele o nome da plataforma como resposta a esse cenário antes de detalhar como ela funciona.',
    ],
    body: (
      <div className="content cover">
        <img src="/logo-acessa-elas.png" alt="Logo do AcessaElas" className="deck-logo lg" width={92} height={92} />
        <Kicker>Hackathon Conectadas Brasília 2026 · Desafio 2: Acessibilidade</Kicker>
        <h1>
          AcessaElas<span className="dot">.</span>
        </h1>
        <p className="subtitle">Autonomia, visibilidade e permanência no trabalho.</p>
      </div>
    ),
  },
  {
    id: 'solucao',
    title: 'Antes e Agora',
    notes: [
      '“Antes do AcessaElas, a mulher com deficiência enfrenta cadastros inacessíveis, pedido de laudo logo na triagem, nenhuma transparência sobre a empresa e fica sozinha depois do sim. Agora, com o AcessaElas, ela tem acessibilidade nativa e perfil com privacidade LGPD sem pedido de diagnóstico, vê avaliações reais e o Selo Good to Work antes de se candidatar, e segue com comunidade e acompanhamento contínuo nos primeiros 90 dias. Vamos mostrar.”',
    ],
    body: (
      <div className="content">
        <Kicker>A plataforma</Kicker>
        <h2>O que muda com o AcessaElas.</h2>
        <div className="grid two compare-grid">
          <section className="card compare before">
            <p className="compare-tag">Antes · Sem a plataforma</p>
            <h3>Barreiras em cada etapa</h3>
            <ul className="compare-list">
              <li><b>Cadastros inacessíveis</b> e pedido de laudo logo na triagem.</li>
              <li><b>Sem transparência</b> sobre como a empresa realmente trata mulheres PcD.</li>
              <li><b>Sozinha depois do sim</b>, sem adaptações nem acompanhamento.</li>
            </ul>
          </section>
          <section className="card compare now">
            <p className="compare-tag">Agora · Com o AcessaElas</p>
            <h3>Acesso, rede e permanência</h3>
            <ul className="compare-list">
              <li><b>Acessibilidade nativa e perfil LGPD</b> — vagas sem pedir diagnóstico.</li>
              <li><b>Empresas avaliadas por quem viveu</b> e Selo Good to Work.</li>
              <li><b>Comunidade e acompanhamento</b> — rede de apoio e check-ins de 90 dias.</li>
            </ul>
          </section>
        </div>
      </div>
    ),
  },
  {
    id: 'impacto-1',
    title: 'Impacto 1',
    notes: ['Transição rápida (~2s) para o site ao vivo — Parte 1.'],
    body: (
      <div className="content impact">
        <span className="rule pink" aria-hidden="true" />
        <div className="impact-text">
          <Kicker>Demo ao vivo · Parte 1</Kicker>
          <h2 className="phrase">
            <span className="hl-blue">Autonomia</span> para acessar.
            <br />
            <span className="hl-pink">Transparência</span> para escolher.
          </h2>
        </div>
      </div>
    ),
  },
  {
    id: 'demo-1',
    title: 'Site ao vivo 1 · Acesso e escolha',
    enter: 'side',
    demo: DEMO_1,
    notes: [
      '“Antes de tudo, a plataforma se adapta a ela: três temas visuais, tamanho de letra, leitura em voz alta e navegação completa pelo teclado. Com autonomia, a Clara explora como cada empresa trata mulheres com deficiência pelas avaliações de quem já trabalhou lá. O selo Good to Work não é autodeclarado — a empresa só conquista e mantém o selo pelos feedbacks reais das profissionais.”',
      'Roteiro: botão de acessibilidade na lateral → perfil “Baixa visão” → Explorar empresas → Ateliê Horizonte → avaliações → Selo Good to Work.',
      'Depois de clicar no site, as setas do teclado ficam com o site. Use a pílula no canto inferior direito (→) para avançar.',
    ],
  },
  {
    id: 'impacto-2',
    title: 'Impacto 2',
    notes: ['Transição rápida (~2s) para o site ao vivo — Parte 2.'],
    body: (
      <div className="content impact">
        <span className="rule blue" aria-hidden="true" />
        <div className="impact-text">
          <Kicker pink>Demo ao vivo · Parte 2</Kicker>
          <h2 className="phrase">
            Avaliada pelo <span className="hl-pink">talento</span>.
            <br />
            Acolhida para <span className="hl-blue">ficar</span>.
          </h2>
        </div>
      </div>
    ),
  },
  {
    id: 'demo-2',
    title: 'Site ao vivo 2 · Da vaga à permanência',
    enter: 'side',
    demo: DEMO_2,
    notes: [
      '“Aqui ela encontra a vaga de designer do Ateliê Horizonte: mostra tarefas, formato e adaptações, sem pedir laudo. Ela se candidata passo a passo e escolhe o que quer revelar. E, depois de contratada, não fica sozinha: conta com duas madrinhas — uma interna para as adaptações do dia a dia e uma externa, da comunidade, para escuta confidencial. Na semana 1, no mês 1 e no mês 3, faz check-ins privados que só ela vê.”',
      'Roteiro: vaga “Designer gráfica · Ateliê Horizonte” → Começar candidatura → passo 1 e 2 → Acompanhar contratação → check-in e madrinhas.',
      'Se algo travar: ↻ recarrega a demo; ↗ abre o site em nova aba.',
    ],
  },
  {
    id: 'diferencial',
    title: 'Diferencial',
    notes: [
      '“Portais de vagas param na contratação. O AcessaElas continua depois dela, num ciclo de 3 passos: os check-ins privados dos primeiros 90 dias geram um resumo anônimo para a empresa sem expor ninguém — e são esses feedbacks reais que definem se ela conquista e mantém o selo Good to Work.”',
    ],
    body: (
      <div className="content">
        <Kicker>Diferencial</Kicker>
        <h2 className="h2-tight">Portais param na vaga. Nós construímos permanência.</h2>
        <ol className="cycle">
          <li className="card">
            <span className="cycle-num">01</span>
            <strong>Check-in privado</strong>
            <p>Nos primeiros 90 dias, ela registra como está a adaptação. Só ela vê.</p>
          </li>
          <li className="link" aria-hidden="true"><Arrow /></li>
          <li className="card">
            <span className="cycle-num">02</span>
            <strong>Resumo anônimo</strong>
            <p>Os relatos viram alertas agregados para a empresa, sem expor ninguém.</p>
          </li>
          <li className="link" aria-hidden="true"><Arrow /></li>
          <li className="card">
            <span className="cycle-num">03</span>
            <strong>Selo Good to Work</strong>
            <p>Não é autodeclarado: a empresa só mantém o selo com feedbacks reais.</p>
          </li>
        </ol>
      </div>
    ),
  },
  {
    id: 'fechamento',
    title: 'Fechamento',
    tone: 'deep',
    foot: 'AcessaElas · Equipe CTRL + ELAS · Hackathon Conectadas Brasília 2026',
    notes: [
      'Diga a frase com calma, pause e agradeça: “Obrigada.”',
      'Avance para o último slide se quiser mostrar os papéis da equipe durante as perguntas.',
    ],
    body: (
      <div className="content closing">
        <h2 className="phrase">Nenhuma ideia precisa ser inovadora — mas sempre precisa impactar pessoas.</h2>
        <span className="rule pink" aria-hidden="true" />
        <p className="closing-sub">
          Seu talento merece espaço.
          <br />
          Sua história merece oportunidades.
        </p>
      </div>
    ),
  },
  {
    id: 'equipe',
    title: 'Equipe CTRL + ELAS',
    foot: 'Hackathon Conectadas Brasília 2026 · Desafio 2: Acessibilidade',
    notes: [
      'Apresente rapidamente o papel de cada integrante caso a banca pergunte ou ao encerrar.',
    ],
    body: (
      <div className="content">
        <Kicker>Equipe CTRL + ELAS</Kicker>
        <h2>Quem construiu o AcessaElas.</h2>
        <div className="grid two team-grid">
          <section className="card member blue">
            <h3>Amanda Weiler</h3>
            <p className="member-role">Full-Stack, Arquitetura & Acessibilidade</p>
            <p>Arquitetura da plataforma, painel de acessibilidade, explorar empresas e Selo Good to Work.</p>
          </section>
          <section className="card member pink">
            <h3>Grazielly Sabino</h3>
            <p className="member-role">Front-end, Comunidade & Permanência</p>
            <p>Comunidade, perfil com privacidade LGPD, rede de madrinhas e acompanhamento de 90 dias.</p>
          </section>
          <section className="card member pink">
            <h3>Ana Júlia Alemar de Souza</h3>
            <p className="member-role">Front-end & Oportunidades</p>
            <p>Fluxo de vagas sem pedido de diagnóstico, filtros de oportunidades e painel da empresa.</p>
          </section>
          <section className="card member blue">
            <h3>Ramyne Pessoa</h3>
            <p className="member-role">Pesquisa & Pitch</p>
            <p>Levantamento de dados reais, construção da narrativa de inclusão e apresentação do pitch.</p>
          </section>
        </div>
      </div>
    ),
  },
]

const total = slides.length
const pad = (n: number) => String(n).padStart(2, '0')

function readHash() {
  const n = parseInt(window.location.hash.replace('#', ''), 10)
  return Number.isFinite(n) ? Math.min(Math.max(n - 1, 0), total - 1) : 0
}

function fmt(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

function LiveSite({
  demo,
  mounted,
  active,
  reloadKey,
  onStep,
  onReload,
}: {
  demo: Demo
  mounted: boolean
  active: boolean
  reloadKey: number
  onStep: (delta: number) => void
  onReload: () => void
}) {
  const frame = useRef<HTMLIFrameElement>(null)

  // Passadores de slide enviam PageUp/PageDown: seguem trocando slide mesmo com o foco no site.
  const attach = () => {
    try {
      frame.current?.contentWindow?.addEventListener('keydown', (e: KeyboardEvent) => {
        if (e.key === 'PageDown') { e.preventDefault(); onStep(1) }
        if (e.key === 'PageUp') { e.preventDefault(); onStep(-1) }
      })
    } catch {
      /* origem diferente: ignora */
    }
  }

  // Ao sair do slide, para qualquer leitura em voz alta que a demo tenha iniciado.
  useEffect(() => {
    if (active) return
    try { frame.current?.contentWindow?.speechSynthesis?.cancel() } catch { /* ignora */ }
  }, [active])

  return (
    <>
      {mounted && (
        <iframe
          key={reloadKey}
          ref={frame}
          className="live"
          src={demo.src}
          title={demo.title}
          onLoad={attach}
          tabIndex={active ? 0 : -1}
        />
      )}
      <img className="demo-print" src={demo.fallback} alt={demo.title} width={1280} height={720} />
      <div className="demo-pill" role="toolbar" aria-label="Controles da demonstração">
        <button type="button" onClick={() => onStep(-1)} aria-label="Slide anterior" title="Slide anterior">←</button>
        <button type="button" onClick={onReload} aria-label="Recarregar a demonstração" title="Recarregar a demo">↻</button>
        <button
          type="button"
          onClick={() => window.open(demo.src, '_blank', 'noopener')}
          aria-label="Abrir a demonstração em nova aba"
          title="Abrir em nova aba (plano B)"
        >
          ↗
        </button>
        <button type="button" onClick={() => onStep(1)} aria-label="Próximo slide" title="Próximo slide">→</button>
      </div>
    </>
  )
}

export default function PitchDeck() {
  const [index, setIndex] = useState(0)
  const [notes, setNotes] = useState(false)
  const [scale, setScale] = useState(1)
  const [embedded, setEmbedded] = useState(false)
  const [reloads, setReloads] = useState<Record<string, number>>({})
  const [startedAt, setStartedAt] = useState<number | null>(null)
  const [now, setNow] = useState(0)
  const viewport = useRef<HTMLDivElement>(null)
  const indexRef = useRef(0)
  indexRef.current = index
  const slide = slides[index]

  const go = useCallback((next: number) => {
    const i = Math.min(Math.max(next, 0), total - 1)
    // Tira o foco de dentro do site embutido para o teclado voltar ao deck.
    if (document.activeElement instanceof HTMLIFrameElement) document.activeElement.blur()
    setIndex(i)
    // O cronômetro dispara ao sair da capa (ou com R).
    if (i > 0) setStartedAt((t) => t ?? Date.now())
    window.history.replaceState(null, '', `#${i + 1}`)
  }, [])
  const step = useCallback((delta: number) => go(indexRef.current + delta), [go])

  // Nunca abrir o deck dentro dele mesmo.
  useEffect(() => {
    if (window.self !== window.top) setEmbedded(true)
  }, [])

  useEffect(() => {
    const sync = () => setIndex(readHash())
    sync()
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  useEffect(() => {
    const el = viewport.current
    if (!el) return
    const fit = () => setScale(Math.min(el.clientWidth / SLIDE_W, el.clientHeight / SLIDE_H))
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    if (!notes || startedAt === null) return
    setNow(Date.now())
    const t = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(t)
  }, [notes, startedAt])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return
      const target = e.target as HTMLElement | null
      const tag = target?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target?.isContentEditable) return
      const onControl = tag === 'BUTTON' || tag === 'A'
      switch (e.key) {
        case 'ArrowRight':
        case 'PageDown':
          e.preventDefault()
          step(1)
          break
        case ' ':
          if (onControl) return
          e.preventDefault()
          step(e.shiftKey ? -1 : 1)
          break
        case 'ArrowLeft':
        case 'PageUp':
          e.preventDefault()
          step(-1)
          break
        case 'Home':
          e.preventDefault()
          go(0)
          break
        case 'End':
          e.preventDefault()
          go(total - 1)
          break
        case 'n':
        case 'N':
          setNotes((v) => !v)
          break
        case 'f':
        case 'F':
          if (document.fullscreenElement) void document.exitFullscreen()
          else void document.documentElement.requestFullscreen?.()
          break
        case 'r':
        case 'R':
          setStartedAt(Date.now())
          setNow(Date.now())
          break
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, step])

  if (embedded) {
    return <p style={{ padding: 24 }}>O deck do pitch não pode ser aberto dentro dele mesmo.</p>
  }

  const next = slides[index + 1]
  const onDemo = !!slide.demo

  return (
    <div className={`pitch${notes ? ' with-notes' : ''}`}>
      <p className="sr-only" aria-live="polite">
        Slide {index + 1} de {total}: {slide.title}
      </p>
      <div className="viewport" ref={viewport}>
        <div
          className="stage"
          style={{ width: SLIDE_W, height: SLIDE_H, transform: `translate(-50%, -50%) scale(${scale})` }}
        >
          {slides.map((s, i) => {
            const active = i === index
            return (
              <section
                key={s.id}
                className={`slide tone-${s.tone ?? 'light'}${s.demo ? ' demo-slide' : ''}${s.enter === 'side' ? ' side' : ''}${active ? ' active' : ''}`}
                hidden={!active}
                aria-hidden={!active}
                inert={!active}
                aria-roledescription="slide"
                aria-label={`${i + 1} de ${total}: ${s.title}`}
              >
                {s.demo ? (
                  <LiveSite
                    demo={s.demo}
                    // Pré-carrega no slide de impacto anterior; só fica interativo quando ativo.
                    mounted={index === i || index === i - 1}
                    active={active}
                    reloadKey={reloads[s.id] ?? 0}
                    onStep={step}
                    onReload={() => setReloads((r) => ({ ...r, [s.id]: (r[s.id] ?? 0) + 1 }))}
                  />
                ) : (
                  <>
                    {s.body}
                    {s.foot && <p className="foot">{s.foot}</p>}
                    <p className="num" aria-hidden="true">
                      {pad(i + 1)} / {pad(total)}
                    </p>
                  </>
                )}
              </section>
            )
          })}
          {/* Fio de progresso: linha fina que atravessa o deck e avança a cada slide. */}
          <div
            className={`thread${slide.tone === 'deep' ? ' on-deep' : ''}`}
            aria-hidden="true"
            style={{ '--p': index / (total - 1) } as CSSProperties}
          >
            <span className="thread-fill" />
            <span className="thread-dot" />
          </div>
        </div>
      </div>

      {!onDemo && (
        <nav className="controls" aria-label="Navegação dos slides">
          <button type="button" onClick={() => step(-1)} disabled={index === 0} aria-label="Slide anterior">
            ←
          </button>
          <span aria-hidden="true">
            {pad(index + 1)} / {pad(total)}
          </span>
          <button type="button" onClick={() => step(1)} disabled={index === total - 1} aria-label="Próximo slide">
            →
          </button>
          <button type="button" onClick={() => setNotes((v) => !v)} aria-pressed={notes} aria-label="Notas do apresentador (N)">
            N
          </button>
        </nav>
      )}

      {notes && (
        <aside className="notes" aria-label="Notas do apresentador">
          <div className="notes-head">
            <strong>
              {pad(index + 1)} / {pad(total)} · {slide.title}
            </strong>
            <span>Cronômetro: {startedAt === null ? '0:00' : fmt(now - startedAt)} / 3:00 (R zera)</span>
            <label>
              Ir para{' '}
              <select value={index} onChange={(e) => go(Number(e.target.value))}>
                {slides.map((s, i) => (
                  <option key={s.id} value={i}>
                    {i + 1}. {s.title}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="notes-body">
            {slide.notes.map((n) => (
              <p key={n}>{n}</p>
            ))}
          </div>
          <p className="notes-foot">
            Próximo: {next ? next.title : 'fim'} · ←/→ trocar · N notas · F tela cheia · na demo, use a pílula ← ↻ ↗ →
          </p>
        </aside>
      )}
    </div>
  )
}
