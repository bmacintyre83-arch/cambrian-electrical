import { renderElectricalOg } from '@/lib/og/electrical-og'

export const alt = "Electrical Kit™: Ohm's law, colour codes, code reference and practice quizzes for electricians"
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return renderElectricalOg()
}
