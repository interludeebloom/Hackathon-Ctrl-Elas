'use client'
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'

/*
  Deck do pitch do Acessa Elas (rota /pitch).
  Atalhos: → / Espaço / PageDown = próximo · ← / PageUp = anterior · Home / End = primeiro / último
           N = notas do apresentador · F = tela cheia · R = zerar cronômetro
  A URL guarda o slide atual (/pitch#3 abre o slide 3).
  [DADO] marca números que a equipe precisa confirmar em fonte pública antes de apresentar.
*/

type Slide = {
  id: string
  title: string
  part: 'palco' | 'reserva'
  time?: string
  tone?: 'light' | 'blue' | 'rose' | 'deep'
  notes: string[]
  body: ReactNode
}

const Dado = ({ children }: { children: ReactNode }) => (
  <span className="dado"><b>[DADO]</b> {children}</span>
)
const Eyebrow = ({ children }: { children: ReactNode }) => <p className="eyebrow">{children}</p>

const team = ['Ramyne Fernandes (líder)', 'Grazielly Sabino', 'Amanda Weiler', 'Ana Júlia Alemar']
const slogan = (
  <>
    Seu talento merece espaço.
    <br />
    Sua história merece oportunidades.
  </>
)

const demoSteps = [
  ['0:10', 'Barra de acessibilidade', 'Temas, tamanho de letra, leitura em voz e teclado.'],
  ['0:15', 'Empresas e selo', 'Avaliações de quem trabalhou lá. Selo vem dos feedbacks.'],
  ['0:10', 'Oportunidades', 'Vaga de designer do Ateliê: sem pedir laudo.'],
  ['0:20', 'Madrinhas e check-ins', 'Duas madrinhas e check-ins privados até o mês 3.'],
] as const

const demoShots = [
  ['/pitch/demo-inicio.png', 'Início', 'Tela inicial do Acessa Elas'],
  ['/pitch/demo-acessibilidade.png', 'Barra de acessibilidade', 'Painel de acessibilidade aberto com os perfis de acessibilidade'],
  ['/pitch/demo-empresas.png', 'Explorar empresas', 'Lista de empresas fictícias com filtros e selo'],
  ['/pitch/demo-selo.png', 'Selo', 'Página do selo com critérios e estados'],
  ['/pitch/demo-vagas.png', 'Oportunidades', 'Lista de vagas fictícias com informações de acessibilidade'],
  ['/pitch/demo-comunidade.png', 'Comunidade', 'Feed da comunidade com publicações fictícias'],
] as const

function DemoFrame({ load }: { load: boolean }) {
  return (
    <div className="demo-frame">
      {load ? (
        <iframe src="/" title="Site do Acessa Elas, demonstração ao vivo" />
      ) : (
        <p className="demo-wait">A demonstração carrega ao chegar neste slide.</p>
      )}
    </div>
  )
}

const Qa = ({ q, children }: { q: string; children: ReactNode }) => (
  <div className="stack">
    <Eyebrow>Pergunta da banca</Eyebrow>
    <h2>{q}</h2>
    {children}
  </div>
)

function buildSlides(demoLoaded: boolean): Slide[] {
  return [
    {
      id: 'capa',
      title: 'Acessa Elas',
      part: 'palco',
      tone: 'blue',
      notes: ['A capa fica no telão enquanto vocês sobem. Não fale aqui: passe direto para a Clara.'],
      body: (
        <div className="cover">
          <img src="/logo-acessa-elas.png" alt="Logo do Acessa Elas" className="cover-logo" />
          <h1>Acessa Elas</h1>
          <p className="lead">{slogan}</p>
          <p className="small">Hackathon Conectadas · Desafio 2: Acessibilidade · Equipe Ctrl+Elas</p>
        </div>
      ),
    },
    {
      id: 'clara',
      title: 'Clara e Ateliê Horizonte',
      part: 'palco',
      time: '0:45',
      notes: [
        '“Conheça a Clara. Ela tem 32 anos, é designer e é uma mulher com deficiência. Tem formação e portfólio, mas hoje depende de indicações de conhecidos. Quando tenta vagas formais, esbarra em cadastros pouco acessíveis e no desconforto de explicar sua deficiência antes de ser avaliada pelo trabalho. Na única vez em que entrou por cota, foi contratada, mas não foi incluída: sem adaptações nem apoio, acabou saindo.”',
        '“Do outro lado está o Ateliê Horizonte, uma agência de design que precisa cumprir a Lei de Cotas e quer diversificar o time. Mas recebe poucas candidatas, tem medo de errar na triagem e, quando contrata, não consegue reter.”',
      ],
      body: (
        <div className="stack">
          <Eyebrow>O problema dos dois lados</Eyebrow>
          <div className="cards two personas">
            <section>
              <div className="avatar rose">C</div>
              <h3>Clara, 32 anos</h3>
              <p className="role">Designer · mulher com deficiência</p>
              <ul>
                <li>Depende de indicações</li>
                <li>Cadastros pouco acessíveis</li>
                <li>Entrou por cota, não foi incluída</li>
              </ul>
            </section>
            <section>
              <div className="avatar blue">AH</div>
              <h3>Ateliê Horizonte</h3>
              <p className="role">Agência de design · Lei de Cotas</p>
              <ul>
                <li>Recebe poucas candidatas</li>
                <li>Medo de errar na triagem</li>
                <li>Contrata, mas não retém</li>
              </ul>
            </section>
          </div>
          <p className="small">Personas fictícias.</p>
        </div>
      ),
    },
    {
      id: 'dados',
      title: 'A Clara não é a única',
      part: 'palco',
      time: '0:20',
      notes: [
        '“A Clara e o Ateliê são fictícios. O cenário, infelizmente, não é.”',
        '“89% das mulheres com deficiência dizem já ter sofrido capacitismo nas empresas. 78% não realizam trabalho remunerado, contra 50% das mulheres sem deficiência. E 80% vivem em famílias com renda de até dois salários mínimos.”',
        '“A Lei de Cotas abre a porta, mas não garante que ninguém fique.”',
        'ATENÇÃO: o 89% ainda está sem fonte confirmada. Se não confirmar, não fale esse número e comece pelo 78%.',
      ],
      body: (
        <div className="stack">
          <Eyebrow>A Clara não é a única</Eyebrow>
          <div className="stats">
            <div>
              <strong>89%</strong>
              <span>já sofreram capacitismo nas empresas</span>
              <Dado>confirmar instituição e ano</Dado>
            </div>
            <div>
              <strong>78%</strong>
              <span>não têm trabalho remunerado (50% entre mulheres sem deficiência)</span>
            </div>
            <div>
              <strong>80%</strong>
              <span>vivem com renda familiar de até 2 salários mínimos</span>
            </div>
          </div>
          <p className="lead">A Lei de Cotas abre a porta, mas não garante que ninguém fique.</p>
          <p className="source">Fontes: Diário PcD, Radar da Inclusão (23/10/2026), para 78% e 80%; AgênciaGov (07/2024), Lei de Cotas.</p>
        </div>
      ),
    },
    {
      id: 'solucao',
      title: 'Solução',
      part: 'palco',
      time: '0:20',
      tone: 'rose',
      notes: [
        '“Por isso criamos o Acessa Elas, uma plataforma acessível que conecta mulheres com deficiência, comunidade e empresas como o Ateliê para gerar renda, visibilidade e permanência.”',
        '“Ela funciona antes da contratação, com perfil focado no trabalho e vagas sem pedido de diagnóstico, e depois, com madrinhas e check-ins confidenciais nos primeiros 90 dias.”',
        '“Além disso, contamos com o apoio de uma comunidade real, para acolhimento e visibilidade de mulheres com deficiência. Vamos mostrar.”',
      ],
      body: (
        <div className="stack">
          <Eyebrow>A solução</Eyebrow>
          <h2 className="statement">
            Uma plataforma acessível que conecta mulheres com deficiência, comunidade e empresas para gerar{' '}
            <mark>renda, visibilidade e permanência</mark>.
          </h2>
          <div className="cards two">
            <section><h3>Antes da contratação</h3><p>Perfil focado no trabalho. Vagas sem pedido de diagnóstico.</p></section>
            <section><h3>Depois da contratação</h3><p>Madrinhas e check-ins confidenciais nos primeiros 90 dias.</p></section>
          </div>
        </div>
      ),
    },
    {
      id: 'demo',
      title: 'Demo',
      part: 'palco',
      time: '0:55',
      notes: [
        'Clique dentro do site para usar a demo. As setas só voltam a trocar slide depois que você clicar fora do site (na faixa lateral). Ou use “Abrir o site em outra aba”.',
        'Acessibilidade: “Antes de tudo, a plataforma se adapta a ela: três temas visuais, tamanho de letra, leitura em voz e navegação completa pelo teclado.”',
        'Empresas e selo: “A Clara pode ver como cada empresa parceira trata mulheres com deficiência, pelas avaliações de quem já trabalhou lá. E o selo não é autodeclarado: a empresa só recebe o selo de acordo com os feedbacks das profissionais.”',
        'Oportunidades: “Ela encontra a vaga de designer do Ateliê Horizonte: mostra tarefas, formato e adaptações, e não pede laudo. Ela se candidata passo a passo e escolhe o que revelar.”',
        'Madrinhas e check-ins: “Contratada, ela não fica sozinha. Tem duas madrinhas: uma interna, colega da empresa, que ajuda com as adaptações do dia a dia, e uma externa, da comunidade, para uma escuta confidencial. E na semana 1, no mês 1 e no mês 3, ela faz check-ins privados. Só ela vê as próprias respostas.”',
        'Se a demo travar: vá ao slide “Demo em imagens” pelo seletor das notas.',
      ],
      body: (
        <div className="demo">
          <DemoFrame load={demoLoaded} />
          <aside className="demo-side">
            <Eyebrow>Demo ao vivo · 0:55</Eyebrow>
            <ol>
              {demoSteps.map(([t, name, line]) => (
                <li key={name}>
                  <strong>{name}</strong>
                  <span>{line}</span>
                  <small>{t}</small>
                </li>
              ))}
            </ol>
            <p className="small">Dados e pessoas fictícios.</p>
            <a className="link" href="/" target="_blank" rel="noopener">
              Abrir o site em outra aba
            </a>
          </aside>
        </div>
      ),
    },
    {
      id: 'diferencial',
      title: 'Diferencial e próximos passos',
      part: 'palco',
      time: '0:25',
      notes: [
        '“Portais de vagas param na contratação. O Acessa Elas continua depois dela, num ciclo: os check-ins viram um resumo anônimo para a empresa, que sabe o que ajustar sem expor ninguém. E são esses feedbacks que decidem se a empresa parceira recebe e mantém o selo.”',
        '“O próximo passo é um piloto controlado, validando a acessibilidade com mulheres com deficiência e leitores de tela.”',
      ],
      body: (
        <div className="stack">
          <Eyebrow>Por que é diferente</Eyebrow>
          <h2>Portais de vagas param na contratação. Nós continuamos.</h2>
          <ol className="steps four cycle">
            <li><strong>Check-ins privados</strong><span>Semana 1, mês 1 e mês 3.</span></li>
            <li><strong>Resumo anônimo</strong><span>A empresa sabe o que ajustar, sem expor ninguém.</span></li>
            <li><strong>Feedback decide o selo</strong><span>Recebe e mantém só com bons retornos.</span></li>
            <li><strong>Empresa melhora</strong><span>E mais mulheres ficam.</span></li>
          </ol>
          <p className="next"><b>Próximo passo:</b> piloto controlado, validando a acessibilidade com mulheres com deficiência e leitores de tela.</p>
        </div>
      ),
    },
    {
      id: 'fechamento',
      title: 'Fechamento',
      part: 'palco',
      time: '0:15',
      tone: 'deep',
      notes: [
        '“A Clara não precisava de caridade. Precisava de espaço para ser avaliada pelo trabalho e de apoio para ficar.”',
        '“Seu talento merece espaço. Sua história merece oportunidades. Porque nenhuma ideia precisa ser inovadora, mas ela sempre tem que impactar pessoas.”',
        'Pare, “Obrigada”. Fique neste slide durante as perguntas.',
      ],
      body: (
        <div className="center">
          <img src="/logo-acessa-elas.png" alt="Logo do Acessa Elas" className="cover-logo small-logo" />
          <h2 className="slogan">{slogan}</h2>
          <p className="lead">Porque nenhuma ideia precisa ser inovadora, mas ela sempre tem que impactar pessoas.</p>
          <p className="small">Obrigada! · Equipe Ctrl+Elas · {team.join(' · ')}</p>
          <p className="small ia-line">Uso de IA declarado na Ficha da Solução. Personas e dados da demo são fictícios.</p>
        </div>
      ),
    },
    {
      id: 'demo-imagens',
      title: 'Reserva · Demo em imagens',
      part: 'reserva',
      notes: ['Plano B da demo. Siga o mesmo roteiro apontando cada tela.'],
      body: (
        <div className="stack">
          <Eyebrow>Reserva · demo em imagens</Eyebrow>
          <div className="shots">
            {demoShots.map(([src, label, alt]) => (
              <figure key={src}>
                <img src={src} alt={alt} loading="lazy" />
                <figcaption>{label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: 'q-diferenca',
      title: 'Reserva · O que diferencia de portais de vagas?',
      part: 'reserva',
      notes: ['“Três coisas juntas: ela controla o que revela da deficiência, a vaga não pede diagnóstico e o acompanhamento continua depois da contratação, com madrinhas e retorno anônimo à empresa. Os portais param na vaga; o nosso problema é a permanência.”'],
      body: (
        <Qa q="O que diferencia vocês de portais de vagas?">
          <div className="cards three">
            <section><h3>Ela decide o que revela</h3><p>Deficiência é opcional e oculta.</p></section>
            <section><h3>Sem diagnóstico</h3><p>A vaga não pede laudo.</p></section>
            <section><h3>Depois do sim</h3><p>Madrinhas e retorno anônimo à empresa.</p></section>
          </div>
        </Qa>
      ),
    },
    {
      id: 'q-avaliacoes',
      title: 'Reserva · Avaliações verdadeiras e sem retaliação?',
      part: 'reserva',
      notes: [
        '“As avaliações são de mulheres que se cadastraram na plataforma, e o retorno para a empresa é sempre agregado e anônimo, sem identificar ninguém. Moderação e verificação de vínculo estão no plano do piloto.”',
        'Selo: “Nosso papel é orientativo, nunca fiscalizatório. Se a experiência piora, a empresa pode perder o selo. Casos graves são encaminhados a órgãos competentes.”',
      ],
      body: (
        <Qa q="Como garantem avaliações verdadeiras, sem retaliação?">
          <div className="cards two">
            <section><h3>Retorno agregado e anônimo</h3><p>A empresa nunca vê quem respondeu.</p></section>
            <section><h3>Selo pode ser perdido</h3><p>Se a experiência piora, o selo cai. Papel orientativo, não fiscalizatório.</p></section>
            <section><h3>Moderação no piloto</h3><p>Verificação de vínculo e moderação estão no plano.</p></section>
            <section><h3>Regra mínima</h3><p><Dado>nº mínimo de feedbacks antes de conceder o selo e revisão periódica.</Dado></p></section>
          </div>
        </Qa>
      ),
    },
    {
      id: 'q-lgpd',
      title: 'Reserva · Privacidade e LGPD',
      part: 'reserva',
      notes: ['“Dado de saúde é sensível, então a regra é minimização: a plataforma não pede diagnóstico, ela decide o que mostrar, e a empresa só recebe resumos anônimos. O protótipo usa apenas dados fictícios.”'],
      body: (
        <Qa q="E a privacidade dos dados de deficiência?">
          <ul className="pains">
            <li>Minimização: a plataforma não pede diagnóstico.</li>
            <li>Ela decide o que mostrar no perfil.</li>
            <li>A empresa só recebe resumos anônimos.</li>
            <li>O protótipo usa apenas dados fictícios.</li>
          </ul>
        </Qa>
      ),
    },
    {
      id: 'q-sustenta',
      title: 'Reserva · Como se sustenta?',
      part: 'reserva',
      notes: [
        '“O modelo ainda vai ser validado no piloto, e preferimos não chutar números. A hipótese é que a empresa, que tem a obrigação legal e o custo da rotatividade, seja quem financia.”',
        'Confirmem com a equipe antes de dizer que é gratuito para as profissionais.',
      ],
      body: (
        <Qa q="Como isso se sustenta?">
          <ul className="pains">
            <li>Modelo a validar no piloto, sem chutar números.</li>
            <li>Hipótese: quem financia é a empresa, que tem a obrigação legal e o custo da rotatividade.</li>
          </ul>
          <p><span className="dado"><b>[DADO]</b> hipótese de receita da equipe (ex.: plano para empresas).</span></p>
        </Qa>
      ),
    },
    {
      id: 'ia',
      title: 'Uso de IA',
      part: 'reserva',
      tone: 'blue',
      notes: ['“Usamos Claude e Gemini para estruturar a documentação, a ficha e o roteiro do pitch, e AntiGravity no desenvolvimento. Está declarado na Ficha da Solução.”'],
      body: (
        <div className="stack">
          <Eyebrow>Transparência</Eyebrow>
          <h2>Uso de IA declarado</h2>
          <ul className="ia-list">
            <li><strong>Claude e Gemini</strong><span>Documentação, Ficha da Solução, roteiro do pitch e código deste deck.</span></li>
            <li><strong>AntiGravity</strong><span>Desenvolvimento do protótipo.</span></li>
          </ul>
          <p className="small">A equipe revisou e responde por todo o conteúdo, código e dados, inclusive o que foi gerado com IA.</p>
        </div>
      ),
    },
  ]
}

const SLIDE_W = 1280
const SLIDE_H = 720

function readHash(total: number) {
  const n = parseInt(window.location.hash.replace('#', ''), 10)
  return Number.isFinite(n) ? Math.min(Math.max(n - 1, 0), total - 1) : 0
}

function fmt(ms: number) {
  const s = Math.floor(ms / 1000)
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

export default function PitchDeck() {
  const [index, setIndex] = useState(0)
  const [notes, setNotes] = useState(false)
  const [scale, setScale] = useState(1)
  const [demoLoaded, setDemoLoaded] = useState(false)
  const [startedAt, setStartedAt] = useState<number | null>(null)
  const [now, setNow] = useState(0)
  const viewport = useRef<HTMLDivElement>(null)
  const slides = buildSlides(demoLoaded)
  const total = slides.length
  const slide = slides[index]
  const demoIndex = slides.findIndex((s) => s.id === 'demo')

  const go = useCallback(
    (next: number) => {
      const i = Math.min(Math.max(next, 0), total - 1)
      setIndex(i)
      setStartedAt((t) => t ?? Date.now())
      window.history.replaceState(null, '', `#${i + 1}`)
    },
    [total],
  )

  useEffect(() => {
    const sync = () => setIndex(readHash(total))
    sync()
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [total])

  useEffect(() => {
    if (index >= demoIndex - 1) setDemoLoaded(true)
  }, [index, demoIndex])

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
          go(index + 1)
          break
        case ' ':
          if (onControl) return
          e.preventDefault()
          go(e.shiftKey ? index - 1 : index + 1)
          break
        case 'ArrowLeft':
        case 'PageUp':
          e.preventDefault()
          go(index - 1)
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
  }, [go, index, total])

  const next = slides[index + 1]
  const stageCount = slides.filter((s) => s.part === 'palco').length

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
          {slides.map((s, i) => (
            <section
              key={s.id}
              className={`slide tone-${s.tone ?? 'light'}${i === index ? ' active' : ''}`}
              hidden={i !== index}
              aria-hidden={i !== index}
              inert={i !== index}
              aria-roledescription="slide"
              aria-label={`${i + 1} de ${total}: ${s.title}`}
            >
              {s.body}
              {s.part === 'reserva' && <span className="badge">Reserva</span>}
            </section>
          ))}
        </div>
      </div>

      <nav className="controls" aria-label="Navegação dos slides">
        <button type="button" onClick={() => go(index - 1)} disabled={index === 0} aria-label="Slide anterior">
          ←
        </button>
        <span aria-hidden="true">
          {index + 1} / {total}
        </span>
        <button type="button" onClick={() => go(index + 1)} disabled={index === total - 1} aria-label="Próximo slide">
          →
        </button>
        <button type="button" onClick={() => setNotes((v) => !v)} aria-pressed={notes} aria-label="Notas do apresentador (N)">
          N
        </button>
      </nav>

      {notes && (
        <aside className="notes" aria-label="Notas do apresentador">
          <div className="notes-head">
            <strong>
              {index + 1}/{total} · {slide.title}
            </strong>
            <span>{slide.part === 'palco' ? `Tempo previsto: ${slide.time ?? '—'}` : 'Slide de reserva'}</span>
            <span>Cronômetro: {startedAt === null ? '0:00' : fmt(now - startedAt)} (R zera)</span>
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
            Próximo: {next ? next.title : 'fim'} · Palco: slides 1 a {stageCount} (3:00) · ←/→ trocar · N notas · F tela cheia
          </p>
        </aside>
      )}
    </div>
  )
}
