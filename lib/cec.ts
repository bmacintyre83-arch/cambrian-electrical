export const CONDUCTOR_SIZES = ['14', '12', '10', '8', '6', '4', '3', '2', '1', '1/0', '2/0', '3/0', '4/0'] as const
export type ConductorSize = (typeof CONDUCTOR_SIZES)[number]

/** Copper ampacities, not more than 3 conductors in raceway or cable, 30 °C ambient (CEC Table 2). */
export const COPPER_AMPACITY: Record<ConductorSize, { c60: number; c75: number; c90: number }> = {
  '14': { c60: 15, c75: 20, c90: 25 },
  '12': { c60: 20, c75: 25, c90: 30 },
  '10': { c60: 30, c75: 35, c90: 40 },
  '8': { c60: 40, c75: 50, c90: 55 },
  '6': { c60: 55, c75: 65, c90: 75 },
  '4': { c60: 70, c75: 85, c90: 95 },
  '3': { c60: 85, c75: 100, c90: 115 },
  '2': { c60: 95, c75: 115, c90: 130 },
  '1': { c60: 110, c75: 130, c90: 145 },
  '1/0': { c60: 125, c75: 150, c90: 170 },
  '2/0': { c60: 145, c75: 175, c90: 195 },
  '3/0': { c60: 165, c75: 200, c90: 225 },
  '4/0': { c60: 195, c75: 230, c90: 260 },
}

/** Uncoated copper DC resistance at 75 °C, Ω per km. */
export const COPPER_RESISTANCE: Record<ConductorSize, number> = {
  '14': 10.1,
  '12': 6.33,
  '10': 3.97,
  '8': 2.51,
  '6': 1.61,
  '4': 1.01,
  '3': 0.804,
  '2': 0.636,
  '1': 0.505,
  '1/0': 0.4,
  '2/0': 0.317,
  '3/0': 0.251,
  '4/0': 0.199,
}

/** Rule 14-104(2): maximum overcurrent device for small copper conductors. */
export const SMALL_CONDUCTOR_OCP: Partial<Record<ConductorSize, number>> = { '14': 15, '12': 20, '10': 30 }

/** CEC Table 23: usable box volume required per insulated conductor, cm³. */
export const BOX_VOLUME_PER_CONDUCTOR = { '14': 24.6, '12': 28.7, '10': 36.9, '8': 45.1, '6': 73.7 } as const
export type BoxConductorSize = keyof typeof BOX_VOLUME_PER_CONDUCTOR

export const COMMON_BOXES = [
  { id: 'device-25', label: 'Device box 3 × 2 × 2½ in', volume: 205 },
  { id: 'device-35', label: 'Device box 3 × 2 × 3½ in', volume: 295 },
  { id: 'octagon-15', label: 'Octagon 4 × 1½ in', volume: 245 },
  { id: 'square-15', label: 'Square 4 × 1½ in', volume: 345 },
  { id: 'square-21', label: 'Square 4 × 2⅛ in', volume: 491 },
] as const

export const STANDARD_SERVICES = [60, 100, 125, 150, 200, 400] as const

export type DwellingInputs = {
  groundFloorM2: number
  upperFloorsM2: number
  basementM2: number
  heatingW: number
  airConW: number
  interlocked: boolean
  rangeW: number
  hasRange: boolean
  continuous100W: number
  evW: number
  otherLoadsW: number
}

export type DwellingResult = {
  livingArea: number
  lines: { label: string; watts: number; note: string }[]
  calculatedW: number
  minimumW: number
  governingW: number
  amps: number
  service: number | null
}

/** Rule 8-200(1) single dwelling calculated load at 120/240 V. */
export function dwellingLoad(d: DwellingInputs): DwellingResult {
  const livingArea = d.groundFloorM2 + d.upperFloorsM2 + d.basementM2 * 0.75
  const lines: DwellingResult['lines'] = []

  const extraBlocks = livingArea > 90 ? Math.ceil((livingArea - 90) / 90) : 0
  lines.push({ label: 'Basic load', watts: 5000, note: 'First 90 m² of living area' })
  if (extraBlocks > 0) {
    lines.push({ label: 'Additional area', watts: extraBlocks * 1000, note: `${extraBlocks} × 1000 W per 90 m² or portion` })
  }

  const heatDemand = d.heatingW <= 10000 ? d.heatingW : 10000 + (d.heatingW - 10000) * 0.75
  if (d.interlocked) {
    const larger = Math.max(heatDemand, d.airConW)
    if (larger > 0) {
      lines.push({
        label: heatDemand >= d.airConW ? 'Space heating' : 'Air conditioning',
        watts: larger,
        note: 'Interlocked — larger of heating or A/C only (8-106(3))',
      })
    }
  } else {
    if (heatDemand > 0) lines.push({ label: 'Space heating', watts: heatDemand, note: 'First 10 kW at 100 %, balance at 75 % (62-118)' })
    if (d.airConW > 0) lines.push({ label: 'Air conditioning', watts: d.airConW, note: '100 %' })
  }

  if (d.hasRange) {
    const rangeDemand = 6000 + Math.max(0, d.rangeW - 12000) * 0.4
    lines.push({ label: 'Electric range', watts: rangeDemand, note: '6000 W + 40 % of rating over 12 kW' })
  }

  if (d.continuous100W > 0) lines.push({ label: 'Tankless / pool / hot tub heaters', watts: d.continuous100W, note: '100 %' })
  if (d.evW > 0) lines.push({ label: 'EV supply equipment', watts: d.evW, note: '100 % (unless an EVEMS is used)' })

  if (d.otherLoadsW > 0) {
    const other = d.hasRange
      ? d.otherLoadsW * 0.25
      : Math.min(d.otherLoadsW, 6000) + Math.max(0, d.otherLoadsW - 6000) * 0.25
    lines.push({
      label: 'Other loads over 1500 W',
      watts: other,
      note: d.hasRange ? '25 % (electric range provided)' : '100 % up to 6000 W + 25 % of excess',
    })
  }

  const calculatedW = lines.reduce((sum, l) => sum + l.watts, 0)
  const minimumW = d.groundFloorM2 + d.upperFloorsM2 >= 80 ? 100 * 240 : 60 * 240
  const governingW = Math.max(calculatedW, minimumW)
  const amps = governingW / 240
  const service = STANDARD_SERVICES.find((s) => s >= amps) ?? null

  return { livingArea, lines, calculatedW, minimumW, governingW, amps, service }
}
