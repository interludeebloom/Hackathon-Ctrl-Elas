import { useEffect, useState } from 'react'
import { tagColors, type Post } from './Feed'
import { initials } from './ui'

export default function CommunityCarousel({
  posts,
  blocked,
  openFeed,
}: {
  posts: Post[]
  blocked?: boolean
  openFeed: () => void
}) {
  const [index, setIndex] = useState(0)
  const [perPage, setPerPage] = useState(3)
  const [interacting, setInteracting] = useState(false)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updateMotion = () => setReduced(mqMotion.matches)
    updateMotion()
    mqMotion.addEventListener('change', updateMotion)

    const updateSize = () => {
      const w = window.innerWidth
      setPerPage(w >= 1024 ? 3 : w >= 640 ? 2 : 1)
    }
    updateSize()
    window.addEventListener('resize', updateSize)
    return () => {
      mqMotion.removeEventListener('change', updateMotion)
      window.removeEventListener('resize', updateSize)
    }
  }, [])

  const maxIndex = Math.max(0, posts.length - perPage)
  const safeIndex = Math.min(index, maxIndex)
  const autoOff = Boolean(blocked) || reduced || interacting || maxIndex === 0

  useEffect(() => {
    if (autoOff) return
    const timer = window.setInterval(() => {
      setIndex(i => (i >= maxIndex ? 0 : i + 1))
    }, 5000)
    return () => window.clearInterval(timer)
  }, [autoOff, maxIndex])

  const stops = maxIndex + 1

  return (
    <div
      role="region"
      aria-roledescription="carrossel"
      aria-label="Publicações recentes da comunidade"
      className="grid min-w-0 gap-4"
      onMouseEnter={() => setInteracting(true)}
      onMouseLeave={() => setInteracting(false)}
      onFocus={() => setInteracting(true)}
      onBlur={e => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setInteracting(false)
      }}
    >
      <div className="-mx-2 overflow-hidden">
        <ul
          className={`flex ${blocked || reduced ? '' : 'transition-transform duration-500 ease-out'}`}
          style={{ transform: `translateX(-${(safeIndex * 100) / perPage}%)` }}
        >
          {posts.map(p => (
            <li key={p.id} style={{ flex: `0 0 ${100 / perPage}%` }} className="min-w-0 px-2">
              <article className="lift flex h-full flex-col gap-3 rounded-2xl border border-[var(--soft)] bg-[var(--surface)] p-5">
                <header className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="grid size-11 shrink-0 place-items-center rounded-full bg-[var(--blue-soft)] text-[.95em] font-bold text-[var(--blue)]"
                  >
                    {initials(p.name)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate font-bold leading-snug">{p.name}</h3>
                    <p className="truncate text-[.85em] text-[var(--muted)]">{p.role}</p>
                  </div>
                </header>

                <span
                  className={`w-fit rounded-full px-2.5 py-0.5 text-[.75em] font-semibold ${tagColors[p.kind]?.badge ?? 'bg-[var(--rose-soft)] text-[var(--rose)]'}`}
                >
                  <span aria-hidden="true" className="opacity-60">
                    #
                  </span>
                  {p.kind}
                </span>

                {p.media && !p.media.video && (
                  <img src={p.media.url} alt={p.media.alt} className="h-40 w-full rounded-xl object-cover" />
                )}

                {!p.media && p.art && (
                  <svg
                    role="img"
                    aria-label={p.art}
                    viewBox="0 0 600 200"
                    className="h-40 w-full rounded-xl bg-[var(--bg)]"
                  >
                    <rect width="190" height="200" fill="#315f86" />
                    <rect x="205" width="190" height="200" fill="#f1dfe6" />
                    <rect x="410" width="190" height="200" fill="#87445f" />
                    <circle cx="95" cy="100" r="46" fill="#dceaf4" />
                    <path d="M255 140 300 55l45 85z" fill="#87445f" />
                    <rect x="460" y="55" width="90" height="90" rx="26" fill="#f1dfe6" />
                  </svg>
                )}

                <p className="line-clamp-3 flex-1 text-[.95em] leading-relaxed">{p.text}</p>

                <footer className="flex items-center justify-between gap-2 border-t border-[var(--soft)] pt-3 text-[.85em] text-[var(--muted)]">
                  <span>
                    {p.likes} curtidas · {p.comments.length}{' '}
                    {p.comments.length === 1 ? 'comentário' : 'comentários'}
                  </span>
                  <button
                    type="button"
                    onClick={openFeed}
                    className="min-h-9 font-bold text-[var(--accent)] underline-offset-4 hover:underline"
                  >
                    Ver post <span aria-hidden="true">→</span>
                  </button>
                </footer>
              </article>
            </li>
          ))}
        </ul>
      </div>

      {maxIndex > 0 && (
        <div
          role="group"
          aria-label="Posição no carrossel"
          className="flex flex-wrap items-center justify-center gap-2"
        >
          {Array.from({ length: stops }, (_, i) => {
            const active = i === safeIndex
            return (
              <button
                key={i}
                type="button"
                aria-label={`Ir para o grupo ${i + 1} de ${stops}`}
                aria-current={active ? 'true' : undefined}
                onClick={() => setIndex(i)}
                className="grid min-h-9 min-w-9 place-items-center rounded-full"
              >
                <span
                  aria-hidden="true"
                  className={`block h-2.5 rounded-full transition-all ${
                    active ? 'w-7 bg-[var(--rose)]' : 'w-2.5 bg-[var(--line)] opacity-45 hover:opacity-80'
                  }`}
                />
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
