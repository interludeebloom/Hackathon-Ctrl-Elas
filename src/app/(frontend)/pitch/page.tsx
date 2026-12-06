import type { Metadata } from 'next'
import { IBM_Plex_Mono, Lexend, Plus_Jakarta_Sans } from 'next/font/google'
import PitchDeck from './PitchDeck'
import './pitch.css'

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['700', '800'], variable: '--font-jakarta' })
const lexend = Lexend({ subsets: ['latin'], weight: ['400', '600'], variable: '--font-lexend' })
const plex = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '600'], variable: '--font-plex' })

export const metadata: Metadata = {
  title: 'Pitch · AcessaElas',
  description: 'Apresentação do AcessaElas no Hackathon Conectadas Brasília 2026.',
  robots: { index: false, follow: false },
}

export default function PitchPage() {
  return (
    <div className={`${jakarta.variable} ${lexend.variable} ${plex.variable}`}>
      <PitchDeck />
    </div>
  )
}
