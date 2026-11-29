/** Parses a field value, accepting simple fractions such as "1/4" or "2 1/2". Returns NaN when blank or invalid. */
export function parseNumber(value: string): number {
  const text = value.trim().replace(',', '.')
  if (!text) return Number.NaN
  const mixed = text.match(/^(-?\d+)\s+(\d+)\/(\d+)$/)
  if (mixed) return Number(mixed[1]) + Number(mixed[2]) / Number(mixed[3])
  const fraction = text.match(/^(-?\d+)\/(\d+)$/)
  if (fraction) return Number(fraction[1]) / Number(fraction[2])
  return /^-?\d*\.?\d+$/.test(text) ? Number(text) : Number.NaN
}

export function isUsable(...values: number[]) {
  return values.every((v) => Number.isFinite(v))
}

export function formatNumber(value: number, digits = 2) {
  if (!Number.isFinite(value)) return '—'
  return value.toLocaleString('en-CA', { maximumFractionDigits: digits, minimumFractionDigits: 0 })
}

/** Rounds inches to the nearest 1/16 and writes them the way they read on a tape. */
export function formatInches(inches: number) {
  if (!Number.isFinite(inches)) return '—'
  const sign = inches < 0 ? '-' : ''
  const sixteenths = Math.round(Math.abs(inches) * 16)
  const whole = Math.floor(sixteenths / 16)
  let num = sixteenths % 16
  let den = 16
  while (num > 0 && num % 2 === 0) {
    num /= 2
    den /= 2
  }
  const fraction = num ? `${num}/${den}` : ''
  if (!whole && !fraction) return '0"'
  return `${sign}${whole ? whole : ''}${whole && fraction ? ' ' : ''}${fraction}"`
}
