const PREFIXES: Record<number, string> = {
  12: 'T',
  9: 'G',
  6: 'M',
  3: 'k',
  0: '',
  [-3]: 'm',
  [-6]: 'µ',
  [-9]: 'n',
  [-12]: 'p',
}

const PREFIX_VALUES: Record<string, number> = {
  T: 1e12,
  G: 1e9,
  M: 1e6,
  k: 1e3,
  K: 1e3,
  m: 1e-3,
  u: 1e-6,
  µ: 1e-6,
  n: 1e-9,
  p: 1e-12,
}

export function formatEng(value: number | null, unit: string, digits = 4): string {
  if (value === null || !Number.isFinite(value)) return '—'
  if (value === 0) return `0 ${unit}`
  const exp = Math.floor(Math.log10(Math.abs(value)) / 3) * 3
  const clamped = Math.max(-12, Math.min(12, exp))
  const scaled = value / 10 ** clamped
  return `${Number(scaled.toPrecision(digits))} ${PREFIXES[clamped]}${unit}`
}

export function parseEng(input: string): number | null {
  const match = input
    .trim()
    .match(/^([-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?)\s*([TGMkKmuµnp])?\s*(?:V|A|W|Ω|ohms?|F|H|Hz|VA|VAR|s)?$/)
  if (!match) return null
  const base = Number.parseFloat(match[1])
  if (!Number.isFinite(base)) return null
  return match[2] ? base * PREFIX_VALUES[match[2]] : base
}

export type BandColor = {
  name: string
  hex: string
  digit?: number
  multiplier?: number
  tolerance?: number
}

export const BAND_COLORS: BandColor[] = [
  { name: 'Black', hex: '#1a1a1a', digit: 0, multiplier: 1 },
  { name: 'Brown', hex: '#7a4a24', digit: 1, multiplier: 10, tolerance: 1 },
  { name: 'Red', hex: '#d32f2f', digit: 2, multiplier: 100, tolerance: 2 },
  { name: 'Orange', hex: '#f57c00', digit: 3, multiplier: 1e3 },
  { name: 'Yellow', hex: '#fbc02d', digit: 4, multiplier: 1e4 },
  { name: 'Green', hex: '#388e3c', digit: 5, multiplier: 1e5, tolerance: 0.5 },
  { name: 'Blue', hex: '#1976d2', digit: 6, multiplier: 1e6, tolerance: 0.25 },
  { name: 'Violet', hex: '#7b1fa2', digit: 7, multiplier: 1e7, tolerance: 0.1 },
  { name: 'Grey', hex: '#8a8a8a', digit: 8, multiplier: 1e8, tolerance: 0.05 },
  { name: 'White', hex: '#f5f5f5', digit: 9, multiplier: 1e9 },
  { name: 'Gold', hex: '#c9a227', multiplier: 0.1, tolerance: 5 },
  { name: 'Silver', hex: '#b8bcc2', multiplier: 0.01, tolerance: 10 },
]

export const DIGIT_COLORS = BAND_COLORS.filter((c) => c.digit !== undefined)
export const MULTIPLIER_COLORS = BAND_COLORS.filter((c) => c.multiplier !== undefined)
export const TOLERANCE_COLORS = BAND_COLORS.filter((c) => c.tolerance !== undefined)

export function colorByName(name: string): BandColor {
  return BAND_COLORS.find((c) => c.name === name) ?? BAND_COLORS[0]
}
