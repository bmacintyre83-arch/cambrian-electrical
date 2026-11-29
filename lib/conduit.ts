export type LengthUnit = 'in' | 'mm'

export const MM_PER_IN = 25.4
export const MM2_PER_IN2 = 645.16

const DEG = Math.PI / 180

export const csc = (deg: number) => 1 / Math.sin(deg * DEG)
export const shrinkPerUnit = (deg: number) => Math.tan((deg * DEG) / 2)

/** Parses "12", "12.5", "3/8", "12 3/8" and "12-3/8". */
export function parseLength(input: string): number | null {
  const s = input.trim().replace(/["”]$/, '').trim()
  if (!s) return null
  const mixed = s.match(/^(\d+(?:\.\d+)?)[\s-]+(\d+)\/(\d+)$/)
  if (mixed) {
    const den = Number(mixed[3])
    return den ? Number(mixed[1]) + Number(mixed[2]) / den : null
  }
  const frac = s.match(/^(\d+)\/(\d+)$/)
  if (frac) {
    const den = Number(frac[2])
    return den ? Number(frac[1]) / den : null
  }
  if (!/^\d*\.?\d+$|^\d+\.$/.test(s)) return null
  const n = Number(s)
  return Number.isFinite(n) ? n : null
}

/** Nearest 1/16 inch as a trade fraction, e.g. 12-3/8". */
export function toFraction(inches: number) {
  const sign = inches < 0 ? '-' : ''
  const sixteenths = Math.round(Math.abs(inches) * 16)
  const whole = Math.floor(sixteenths / 16)
  let num = sixteenths % 16
  let den = 16
  while (num && num % 2 === 0) {
    num /= 2
    den /= 2
  }
  if (!num) return `${sign}${whole}"`
  return whole ? `${sign}${whole}-${num}/${den}"` : `${sign}${num}/${den}"`
}

export function formatLength(value: number, unit: LengthUnit) {
  if (!Number.isFinite(value)) return '—'
  if (unit === 'mm') return `${Math.round(value).toLocaleString('en-CA')} mm`
  // Non-breaking hyphen keeps "24-9/16" on one line in narrow result tiles.
  return `${toFraction(value).replace('-', '\u2011')} (${value.toFixed(2)})`
}

/** Converts a value stored in inches to the display unit. */
export const fromInches = (inches: number, unit: LengthUnit) => (unit === 'mm' ? inches * MM_PER_IN : inches)

export const OFFSET_ANGLES = [10, 22.5, 30, 45, 60] as const

/** Shrink fractions printed on most benders and trade charts. */
export const TRADE_SHRINK: Record<(typeof OFFSET_ANGLES)[number], string> = {
  10: '1/16"',
  22.5: '3/16"',
  30: '1/4"',
  45: '3/8"',
  60: '1/2"',
}

export type BenderPreset = {
  id: string
  label: string
  takeUp: number
  od: number
}

/** Typical hand-bender deducts (inches). The 1/2–1" rigid shoes share the 3/4–1-1/4" EMT shoes. */
export const BENDER_PRESETS: readonly BenderPreset[] = [
  { id: 'emt-050', label: '1/2" EMT (16 mm)', takeUp: 5, od: 0.706 },
  { id: 'emt-075', label: '3/4" EMT (21 mm)', takeUp: 6, od: 0.922 },
  { id: 'emt-100', label: '1" EMT (27 mm)', takeUp: 8, od: 1.163 },
  { id: 'emt-125', label: '1-1/4" EMT (35 mm)', takeUp: 11, od: 1.51 },
  { id: 'rmc-050', label: '1/2" Rigid / IMC (16 mm)', takeUp: 6, od: 0.84 },
  { id: 'rmc-075', label: '3/4" Rigid / IMC (21 mm)', takeUp: 8, od: 1.05 },
  { id: 'rmc-100', label: '1" Rigid / IMC (27 mm)', takeUp: 11, od: 1.315 },
]

/** Centerline radius, developed length and gain of a 90° bend from the bender take-up. */
export function ninetyGeometry(takeUp: number, od: number) {
  const radius = Math.max(takeUp - od / 2, 0)
  const developed = (Math.PI * radius) / 2
  const gain = 2 * takeUp - developed
  return { radius, developed, gain }
}

export type RacewayType = 'emt' | 'rmc' | 'pvc40' | 'pvc80'

export const RACEWAY_TYPES: readonly { id: RacewayType; label: string }[] = [
  { id: 'emt', label: 'EMT' },
  { id: 'rmc', label: 'Rigid metal (RMC)' },
  { id: 'pvc40', label: 'Rigid PVC, Sch. 40' },
  { id: 'pvc80', label: 'Rigid PVC, Sch. 80' },
]

export const TRADE_SIZES = ['1/2', '3/4', '1', '1-1/4', '1-1/2', '2', '2-1/2', '3', '3-1/2', '4'] as const
export type TradeSize = (typeof TRADE_SIZES)[number]

export const METRIC_DESIGNATOR: Record<TradeSize, number> = {
  '1/2': 16,
  '3/4': 21,
  '1': 27,
  '1-1/4': 35,
  '1-1/2': 41,
  '2': 53,
  '2-1/2': 63,
  '3': 78,
  '3-1/2': 91,
  '4': 103,
}

/** Total internal area, 100 % (in²) — NEC Chapter 9 Table 4. */
export const RACEWAY_AREA: Record<RacewayType, Record<TradeSize, number>> = {
  emt: { '1/2': 0.304, '3/4': 0.533, '1': 0.864, '1-1/4': 1.496, '1-1/2': 2.036, '2': 3.356, '2-1/2': 5.858, '3': 8.846, '3-1/2': 11.545, '4': 14.753 },
  rmc: { '1/2': 0.314, '3/4': 0.549, '1': 0.887, '1-1/4': 1.526, '1-1/2': 2.071, '2': 3.408, '2-1/2': 4.866, '3': 7.499, '3-1/2': 10.01, '4': 12.882 },
  pvc40: { '1/2': 0.285, '3/4': 0.508, '1': 0.832, '1-1/4': 1.453, '1-1/2': 1.986, '2': 3.291, '2-1/2': 4.695, '3': 7.268, '3-1/2': 9.737, '4': 12.554 },
  pvc80: { '1/2': 0.217, '3/4': 0.409, '1': 0.688, '1-1/4': 1.237, '1-1/2': 1.711, '2': 2.874, '2-1/2': 4.119, '3': 6.442, '3-1/2': 8.688, '4': 11.258 },
}

export const WIRE_SIZES = ['14', '12', '10', '8', '6', '4', '3', '2', '1', '1/0', '2/0', '3/0', '4/0', '250', '300', '350', '400', '500'] as const
export type WireSize = (typeof WIRE_SIZES)[number]

export type InsulationType = 'thhn' | 'xhhw'

export const INSULATION_TYPES: readonly { id: InsulationType; label: string }[] = [
  { id: 'thhn', label: 'T90 Nylon / THHN / THWN-2' },
  { id: 'xhhw', label: 'RW90 XLPE / XHHW-2' },
]

/** Approximate conductor area including insulation (in²) — NEC Chapter 9 Table 5. */
export const CONDUCTOR_AREA: Record<InsulationType, Record<WireSize, number>> = {
  thhn: { '14': 0.0097, '12': 0.0133, '10': 0.0211, '8': 0.0366, '6': 0.0507, '4': 0.0824, '3': 0.0973, '2': 0.1158, '1': 0.1562, '1/0': 0.1855, '2/0': 0.2223, '3/0': 0.2679, '4/0': 0.3237, '250': 0.397, '300': 0.4608, '350': 0.5242, '400': 0.5863, '500': 0.7073 },
  xhhw: { '14': 0.0139, '12': 0.0181, '10': 0.0243, '8': 0.0437, '6': 0.059, '4': 0.0814, '3': 0.0962, '2': 0.1146, '1': 0.1534, '1/0': 0.1825, '2/0': 0.219, '3/0': 0.2642, '4/0': 0.3197, '250': 0.3904, '300': 0.4536, '350': 0.5166, '400': 0.5782, '500': 0.6984 },
}

export const wireLabel = (s: WireSize) => (Number(s) >= 250 ? `${s} kcmil` : `${s} AWG`)

/** CEC Table 8 / NEC Ch. 9 Table 1 maximum fill. Nipples up to 600 mm (24 in) may be filled to 60 %. */
export function maxFillPercent(conductorCount: number, nipple: boolean) {
  if (nipple) return 60
  if (conductorCount <= 0) return 40
  if (conductorCount === 1) return 53
  if (conductorCount === 2) return 31
  return 40
}

/** Minimum radius to the centreline of a field bend (in) — NEC Chapter 9 Table 2. */
export const MIN_BEND_RADIUS: Record<TradeSize, { oneShot: number; other: number }> = {
  '1/2': { oneShot: 4, other: 4 },
  '3/4': { oneShot: 4.5, other: 5 },
  '1': { oneShot: 5.75, other: 6 },
  '1-1/4': { oneShot: 7.25, other: 8 },
  '1-1/2': { oneShot: 8.25, other: 10 },
  '2': { oneShot: 9.5, other: 12 },
  '2-1/2': { oneShot: 10.5, other: 15 },
  '3': { oneShot: 13, other: 18 },
  '3-1/2': { oneShot: 15, other: 21 },
  '4': { oneShot: 16, other: 24 },
}
