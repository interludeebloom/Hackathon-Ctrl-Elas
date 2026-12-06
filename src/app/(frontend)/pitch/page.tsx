import type { Metadata } from 'next'
import PitchDeck from './PitchDeck'
import './pitch.css'

export const metadata: Metadata = {
  title: 'Pitch · Acessa Elas',
  description: 'Apresentação do Acessa Elas no Hackathon Conectadas.',
  robots: { index: false, follow: false },
}

export default function PitchPage() {
  return <PitchDeck />
}
