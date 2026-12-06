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

const team = ['Amanda Weiler', 'Grazielly Sabino', 'Ana Júlia Alemar de Souza']
const slogan = (
  <>
    Seu talento merece espaço.
    <br />
    Sua história merece oportunidades.
  </>
)

const demoSteps = [
  ['0:15', 'Cadastro e privacidade', 'Deficiência é opcional e fica oculta por padrão.'],
  ['0:20', 'Barra de acessibilidade', 'Perfis prontos: baixa visão, dislexia, TDAH e mais.'],
  ['0:25', 'Explorar empresas', 'Selo Good to Work e avaliações de mulheres PcD.'],
  ['0:10', 'Oportunidades', 'Vagas que dizem quais adaptações existem.'],
  ['0:10', 'Comunidade', 'Trocas, oficinas e histórias.'],
  ['0:15', 'Minha madrinha', 'Apoio na empresa e fora dela, até os 90 dias.'],
] as const

const demoShots = [
  ['/pitch/demo-inicio.png', 'Início', 'Tela inicial do Acessa Elas com o slogan e os atalhos de acessibilidade'],
  ['/pitch/demo-acessibilidade.png', 'Barra de acessibilidade', 'Painel de acessibilidade aberto com os perfis de acessibilidade'],
  ['/pitch/demo-empresas.png', 'Explorar empresas', 'Lista de empresas fictícias com filtros e selo Good to Work'],
  ['/pitch/demo-selo.png', 'Selo Good to Work', 'Página do selo com critérios, método e estados'],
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

function buildSlides(demoLoaded: boolean): Slide[] {
  return [
    {
      id: 'capa',
      title: 'Acessa Elas',
      part: 'palco',
      tone: 'blue',
      notes: [
        'A capa fica no telão enquanto vocês sobem. Não gaste tempo aqui: diga o nome do projeto e já entre no problema.',
        'Desafio 2, Acessibilidade.',
      ],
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
      id: 'problema',
      title: 'Problema',
      part: 'palco',
      time: '0:25',
      notes: [
        '“Esta é a Larissa. Ela é uma persona: inventamos para representar muitas mulheres reais. Larissa é designer e tem baixa visão.”',
        '“Ela tem talento. O que falta é informação: antes de se candidatar, não sabe se a empresa é acessível. Muitas vezes pedem diagnóstico logo na triagem. E, depois do sim, ela fica sozinha para pedir adaptação.”',
        'Fale os dados só depois de confirmar a fonte. Sem fonte oficial, troque o número por “os dados públicos mostram que…” ou corte a frase.',
      ],
      body: (
        <div className="split">
          <div className="stack">
            <Eyebrow>O problema</Eyebrow>
            <h2>A Larissa tem talento. Falta informação.</h2>
            <ul className="pains">
              <li>Não sabe, antes da vaga, se a empresa é acessível.</li>
              <li>Pedem diagnóstico logo na triagem.</li>
              <li>Depois do sim, fica sozinha para pedir adaptação.</li>
            </ul>
            <div className="dados">
              <Dado>% de mulheres com deficiência fora da força de trabalho. Fonte pública a confirmar (ex.: IBGE).</Dado>
              <Dado>Diferença de renda em relação a mulheres sem deficiência. Fonte a confirmar.</Dado>
            </div>
          </div>
          <figure className="persona">
            <img src="/foto-perfil.avif" alt="" />
            <figcaption>
              <strong>Larissa</strong>
              <span>Designer · baixa visão</span>
              <em>Persona fictícia</em>
            </figcaption>
          </figure>
        </div>
      ),
    },
    {
      id: 'solucao',
      title: 'Solução',
      part: 'palco',
      time: '0:15',
      tone: 'rose',
      notes: [
        '“O Acessa Elas é uma rede de trabalho onde mulheres com deficiência descobrem, antes de se candidatar, como cada empresa trata quem trabalha lá. E não ficam sozinhas depois da contratação.”',
        'Uma frase só. Respire e passe para a demo.',
      ],
      body: (
        <div className="center">
          <Eyebrow>A solução em uma frase</Eyebrow>
          <h2 className="statement">
            Uma rede de trabalho onde mulheres com deficiência sabem, <mark>antes de se candidatar</mark>, como cada
            empresa trata quem trabalha lá.
          </h2>
          <p className="lead">E não ficam sozinhas depois do sim.</p>
        </div>
      ),
    },
    {
      id: 'demo',
      title: 'Demo',
      part: 'palco',
      time: '1:35',
      notes: [
        'Clique dentro do site para usar a demo. As setas do teclado só voltam a trocar slide quando você clicar fora do site (na faixa lateral).',
        '1) Cadastro: mostre que deficiência é opcional e oculta. 2) Barra lateral: ative “Baixa visão” e mostre a mudança. 3) Empresas: abra uma com selo e leia uma avaliação. 4) Oportunidades: uma vaga com adaptações. 5) Comunidade: role o feed. 6) Minha madrinha: abra o chat.',
        'Se a demo travar: vá ao slide “Demo em imagens” (na reserva) pelo seletor das notas e siga o mesmo roteiro.',
        'Tudo o que aparece é fictício: diga isso uma vez, no começo.',
      ],
      body: (
        <div className="demo">
          <DemoFrame load={demoLoaded} />
          <aside className="demo-side">
            <Eyebrow>Demo ao vivo · 1:35</Eyebrow>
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
      title: 'Diferencial',
      part: 'palco',
      time: '0:20',
      notes: [
        '“Não somos mais um site de vagas. Sites de vagas mostram a vaga; o Acessa Elas mostra como a empresa trata mulheres com deficiência, contado por quem viveu.”',
        '“O selo Good to Work não é uma nota: exige critérios, provas, análise humana, direito de contestação e vence em 12 meses.”',
        '[VALIDAR] Se a banca perguntar “o que já existe”, citem 1 ou 2 alternativas que a equipe pesquisou de fato.',
      ],
      body: (
        <div className="stack">
          <Eyebrow>Por que é diferente</Eyebrow>
          <h2>Não é mais um site de vagas.</h2>
          <div className="cards three">
            <section>
              <h3>Quem viveu avalia</h3>
              <p>Mulheres com deficiência avaliam a empresa, de forma anônima.</p>
            </section>
            <section className="with-seal">
              <img src="/selo-good-to-work.png" alt="" />
              <h3>Selo que olha além da nota</h3>
              <p>Critérios, provas, análise humana e validade de 12 meses.</p>
            </section>
            <section>
              <h3>Apoio depois do sim</h3>
              <p>Vaga sem pedir diagnóstico, duas madrinhas e 90 dias de acompanhamento.</p>
            </section>
          </div>
        </div>
      ),
    },
    {
      id: 'cuidados',
      title: 'Cuidados',
      part: 'palco',
      time: '0:12',
      notes: [
        '“Três cuidados. Tudo o que vocês viram é fictício. Informação sobre deficiência é opcional e protegida por padrão, seguindo a LGPD. E usamos IA, declarada na Ficha da Solução, com revisão da equipe.”',
      ],
      body: (
        <div className="stack">
          <Eyebrow>Nossos cuidados</Eyebrow>
          <h2>Responsáveis desde o protótipo.</h2>
          <div className="cards three">
            <section>
              <h3>Dados fictícios</h3>
              <p>Empresas, avaliações e pessoas da demo foram inventadas.</p>
            </section>
            <section>
              <h3>Privacidade por padrão</h3>
              <p>Deficiência é opcional e oculta. Avaliações anônimas. LGPD.</p>
            </section>
            <section>
              <h3>IA declarada</h3>
              <p>Usamos IA com revisão da equipe. Detalhes na Ficha da Solução.</p>
            </section>
          </div>
        </div>
      ),
    },
    {
      id: 'fechamento',
      title: 'Fechamento',
      part: 'palco',
      time: '0:13',
      tone: 'deep',
      notes: [
        '“A Larissa não precisa de favor. Precisa de informação e de apoio. Acessa Elas: seu talento merece espaço. Sua história merece oportunidades.”',
        'Pare, sorria, “Obrigada”. Fique neste slide durante as perguntas e vá para a reserva só se precisar.',
      ],
      body: (
        <div className="center">
          <img src="/logo-acessa-elas.png" alt="Logo do Acessa Elas" className="cover-logo small-logo" />
          <h2 className="slogan">{slogan}</h2>
          <p className="lead">Obrigada!</p>
          <p className="small">Equipe Ctrl+Elas · {team.join(' · ')}</p>
          <p className="small ia-line">Uso de IA declarado na Ficha da Solução. Dados e pessoas da demo são fictícios.</p>
        </div>
      ),
    },
    {
      id: 'demo-imagens',
      title: 'Reserva · Demo em imagens',
      part: 'reserva',
      notes: [
        'Plano B da demo. Siga o mesmo roteiro apontando cada tela.',
        'As imagens são capturas do protótipo com dados fictícios. Se mudarem as telas, gere as capturas de novo (pasta public/pitch).',
      ],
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
      id: 'selo',
      title: 'Reserva · Como garantem que a empresa cumpre?',
      part: 'reserva',
      notes: [
        '“Uma nota alta, sozinha, não dá o selo. A empresa envia provas, pessoas analisam e registram o motivo. Empresa e comunidade podem contestar. E o selo vence em 12 meses.”',
        'Seja honesta: no protótipo a análise é simulada. Em produção, seria um comitê com fila de auditoria (está no roadmap).',
      ],
      body: (
        <div className="stack">
          <Eyebrow>Pergunta da banca</Eyebrow>
          <h2>Como garantem que a empresa cumpre?</h2>
          <ol className="steps four">
            <li><strong>Todos os critérios</strong><span>8 pilares. Nota alta sozinha não basta.</span></li>
            <li><strong>Provas e análise</strong><span>A empresa envia evidências; pessoas decidem e registram o motivo.</span></li>
            <li><strong>Pode contestar</strong><span>Empresa e comunidade pedem revisão.</span></li>
            <li><strong>Vale 12 meses</strong><span>Depois, nova análise.</span></li>
          </ol>
          <p className="small">No protótipo, a análise é simulada. Comitê e fila de auditoria estão no roadmap.</p>
        </div>
      ),
    },
    {
      id: 'identidade',
      title: 'Reserva · Como protegem a identidade?',
      part: 'reserva',
      notes: [
        '“Quem avalia aparece como avaliação anônima. Informação sobre deficiência é opcional, fica oculta por padrão e pode ser removida a qualquer momento. Os check-ins dos 90 dias são privados.”',
        '[VALIDAR] Riscos reais: empresa pequena pode adivinhar quem avaliou. Resposta possível: publicar avaliações só depois de um número mínimo por empresa (a definir pela equipe).',
      ],
      body: (
        <div className="stack">
          <Eyebrow>Pergunta da banca</Eyebrow>
          <h2>Como protegem a identidade de quem avalia?</h2>
          <div className="cards two">
            <section><h3>Avaliação anônima</h3><p>O nome não aparece para a empresa nem para o público.</p></section>
            <section><h3>Deficiência é opcional</h3><p>Oculta por padrão. Dá para esconder ou apagar quando quiser.</p></section>
            <section><h3>Check-ins privados</h3><p>O acompanhamento de 90 dias não é mostrado à empresa.</p></section>
            <section><h3>Madrinha independente</h3><p>Uma madrinha da comunidade, fora da empresa, para escuta sigilosa.</p></section>
          </div>
        </div>
      ),
    },
    {
      id: 'dados',
      title: 'Reserva · De onde vêm os dados?',
      part: 'reserva',
      notes: [
        '“Todos os dados da demo são fictícios, como pede o regulamento. Os números de contexto do problema vêm de fontes públicas, citadas no slide.”',
        'Antes de apresentar, substitua cada [DADO] por número + fonte, ou remova.',
      ],
      body: (
        <div className="stack">
          <Eyebrow>Pergunta da banca</Eyebrow>
          <h2>De onde vêm os dados?</h2>
          <div className="cards two">
            <section><h3>Demo: 100% fictícia</h3><p>Empresas, vagas, avaliações, perfis e madrinhas foram inventados pela equipe.</p></section>
            <section><h3>Contexto: fontes públicas</h3><p><Dado>fonte e ano de cada número citado no slide do problema.</Dado></p></section>
          </div>
          <p className="small">Nenhum dado pessoal real (CPF, telefone, endereço, saúde) foi usado.</p>
        </div>
      ),
    },
    {
      id: 'proximos',
      title: 'Reserva · Próximos passos',
      part: 'reserva',
      notes: [
        'Use se perguntarem sobre continuidade ou modelo de negócio.',
        '[A DEFINIR] Modelo de sustentabilidade: a equipe precisa decidir e validar antes de falar. Não invente valores.',
      ],
      body: (
        <div className="stack">
          <Eyebrow>Depois do hackathon</Eyebrow>
          <h2>Próximos passos</h2>
          <ul className="pains">
            <li>Comitê e fila de auditoria do selo Good to Work.</li>
            <li>Painel para empresas com indicadores anônimos de permanência.</li>
            <li>Parcerias com ONGs e redes de apoio.</li>
          </ul>
          <p><span className="dado"><b>[A DEFINIR]</b> Modelo de sustentabilidade, validado pela equipe.</span></p>
        </div>
      ),
    },
    {
      id: 'ia',
      title: 'Uso de IA',
      part: 'reserva',
      tone: 'blue',
      notes: [
        'O regulamento pede declarar na Ficha da Solução quais ferramentas de IA foram usadas e para quê. Este slide resume isso.',
        '[CONFIRMAR] Revise a lista: deixe só o que a equipe usou de fato.',
      ],
      body: (
        <div className="stack">
          <Eyebrow>Transparência</Eyebrow>
          <h2>Uso de IA declarado</h2>
          <ul className="ia-list">
            <li><strong>Claude (Anthropic)</strong><span>Estruturar o roteiro do pitch e gerar o código deste deck. Revisado pela equipe.</span></li>
            <li><span className="dado"><b>[CONFIRMAR]</b> Demais ferramentas (ex.: geração do site e de imagens) e para que foram usadas.</span></li>
          </ul>
          <p className="small">A equipe responde por todo o conteúdo, código e dados, inclusive o que foi gerado com IA.</p>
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
