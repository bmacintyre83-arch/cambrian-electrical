export type CalcInput = {
  id: string
  label: string
  unit?: string
  default: number
  step?: number
  min?: number
  max?: number
  options?: { value: number; label: string }[]
}

export type CalcResult = {
  label: string
  value: string
  detail?: string
  tone?: 'ok' | 'warn'
}

export type TradeCalc = {
  inputs: CalcInput[]
  compute: (v: Record<string, number>) => CalcResult[]
  notes?: string[]
}

const fmt = (n: number, digits = 2) =>
  Number.isFinite(n) ? n.toLocaleString('en-CA', { maximumFractionDigits: digits, minimumFractionDigits: 0 }) : '—'

const deg = (rad: number) => (rad * 180) / Math.PI
const rad = (d: number) => (d * Math.PI) / 180

function gcd(a: number, b: number): number {
  return b ? gcd(b, a % b) : a
}

export function fraction(inches: number, denominator = 16) {
  const sign = inches < 0 ? '-' : ''
  const abs = Math.abs(inches)
  let whole = Math.floor(abs)
  let num = Math.round((abs - whole) * denominator)
  if (num === denominator) {
    whole += 1
    num = 0
  }
  if (!num) return `${sign}${whole}"`
  const g = gcd(num, denominator)
  return `${sign}${whole ? `${whole} ` : ''}${num / g}/${denominator / g}"`
}

export function feetInches(inches: number, denominator = 16) {
  const feet = Math.floor(inches / 12)
  const rest = inches - feet * 12
  const frac = fraction(rest, denominator)
  if (frac === '12"') return `${feet + 1}' 0"`
  return feet ? `${feet}' ${frac}` : frac
}

const yes = (ok: boolean): CalcResult['tone'] => (ok ? 'ok' : 'warn')

// Huebscher equivalent round diameter for a rectangular duct.
const equivalentRound = (a: number, b: number) => (1.3 * (a * b) ** 0.625) / (a + b) ** 0.25

function rectangularSide(diameter: number, side: number) {
  let lo = 0.5
  let hi = 200
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2
    if (equivalentRound(side, mid) < diameter) lo = mid
    else hi = mid
  }
  return (lo + hi) / 2
}

const UNC_STRESS_AREA: Record<number, number> = {
  0.25: 0.0318,
  0.3125: 0.0524,
  0.375: 0.0775,
  0.4375: 0.1063,
  0.5: 0.1419,
  0.625: 0.226,
  0.75: 0.334,
  0.875: 0.462,
  1: 0.606,
}

// Short flexible couplings, offset in mils and angularity in mils per inch.
const ALIGNMENT_TOLERANCE = [
  { rpm: 600, offset: [5, 9], angle: [1, 1.5] },
  { rpm: 900, offset: [3, 6], angle: [0.7, 1] },
  { rpm: 1200, offset: [2.5, 4], angle: [0.5, 0.8] },
  { rpm: 1800, offset: [2, 3], angle: [0.3, 0.5] },
  { rpm: 3600, offset: [1, 1.5], angle: [0.2, 0.3] },
]

const REBAR_WEIGHT: Record<number, number> = { 3: 0.376, 4: 0.668, 5: 1.043, 6: 1.502 }

export const TRADE_CALCS: Record<string, TradeCalc> = {
  'carpentry:stairs': {
    inputs: [
      { id: 'rise', label: 'Total rise (floor to floor)', unit: 'in', default: 108, min: 1 },
      { id: 'maxRiser', label: 'Maximum riser height', unit: 'in', default: 7.75, step: 0.125, min: 1 },
      { id: 'tread', label: 'Tread run (depth)', unit: 'in', default: 10, step: 0.125, min: 1 },
    ],
    compute: ({ rise, maxRiser, tread }) => {
      const risers = Math.ceil(rise / maxRiser)
      const riser = rise / risers
      const treads = risers - 1
      const run = treads * tread
      const stringer = Math.hypot(rise, run)
      const comfort = 2 * riser + tread
      return [
        { label: 'Risers', value: `${risers}`, detail: `${fraction(riser)} each (${fmt(riser * 25.4, 0)} mm)` },
        { label: 'Treads', value: `${treads}`, detail: `${fraction(tread)} run each` },
        { label: 'Total run', value: feetInches(run), detail: `${fmt(run * 25.4, 0)} mm` },
        { label: 'Stringer length', value: feetInches(stringer), detail: `Angle ${fmt(deg(Math.atan(riser / tread)), 1)}°` },
        {
          label: 'Riser check',
          value: riser <= 7.875 ? 'Within 200 mm' : 'Over 200 mm',
          detail: 'Typical maximum for dwelling stairs',
          tone: yes(riser <= 7.875),
        },
        {
          label: 'Comfort rule (2R + T)',
          value: fraction(comfort),
          detail: 'Aim for 24" to 25"',
          tone: yes(comfort >= 24 && comfort <= 25.5),
        },
      ]
    },
    notes: ['Add one tread thickness at the top stringer cut when the floor finish differs.', 'Headroom is usually 1950 mm (6\' 5") minimum in dwellings.'],
  },

  'carpentry:rafters': {
    inputs: [
      { id: 'pitch', label: 'Roof pitch (rise per 12)', unit: 'in/12', default: 6, step: 0.5, min: 0.5 },
      { id: 'span', label: 'Building span', unit: 'ft', default: 24, min: 1 },
      { id: 'overhang', label: 'Overhang (level)', unit: 'in', default: 12, min: 0 },
      { id: 'ridge', label: 'Ridge board thickness', unit: 'in', default: 1.5, step: 0.25, min: 0 },
    ],
    compute: ({ pitch, span, overhang, ridge }) => {
      const run = (span * 12) / 2 - ridge / 2
      const factor = Math.hypot(12, pitch) / 12
      const angle = deg(Math.atan(pitch / 12))
      return [
        { label: 'Pitch', value: `${fmt(angle, 1)}°`, detail: `${fmt((pitch / 12) * 100, 1)}% slope` },
        { label: 'Common rafter (to plate)', value: feetInches(run * factor), detail: `Run ${feetInches(run)}` },
        { label: 'Overhang (on slope)', value: feetInches(overhang * factor) },
        { label: 'Total rafter length', value: feetInches((run + overhang) * factor), detail: 'Before plumb-cut trim' },
        { label: 'Plumb cut', value: `${fmt(angle, 1)}°`, detail: `Seat cut ${fmt(90 - angle, 1)}°` },
        { label: 'Total rise', value: feetInches((run + ridge / 2) * (pitch / 12)), detail: 'Plate to ridge centre' },
      ]
    },
  },

  'carpentry:board-feet': {
    inputs: [
      { id: 'thick', label: 'Thickness (nominal)', unit: 'in', default: 2, step: 0.25, min: 0.25 },
      { id: 'width', label: 'Width (nominal)', unit: 'in', default: 6, step: 0.25, min: 0.25 },
      { id: 'length', label: 'Length', unit: 'ft', default: 12, min: 0.5 },
      { id: 'qty', label: 'Pieces', default: 10, min: 1, step: 1 },
      { id: 'price', label: 'Price per board foot', unit: '$', default: 2.5, step: 0.05, min: 0 },
    ],
    compute: ({ thick, width, length, qty, price }) => {
      const each = (thick * width * length) / 12
      const total = each * qty
      return [
        { label: 'Board feet each', value: fmt(each) },
        { label: 'Total board feet', value: fmt(total) },
        { label: 'Linear feet', value: fmt(length * qty) },
        { label: 'Estimated cost', value: `$${fmt(total * price)}`, detail: 'Before tax and waste' },
      ]
    },
  },

  'carpentry:fractions': {
    inputs: [
      { id: 'decimal', label: 'Decimal inches', unit: 'in', default: 47.3125, step: 0.0001, min: 0 },
      {
        id: 'denom',
        label: 'Round to',
        default: 16,
        options: [
          { value: 8, label: '1/8"' },
          { value: 16, label: '1/16"' },
          { value: 32, label: '1/32"' },
        ],
      },
    ],
    compute: ({ decimal, denom }) => {
      const rounded = Math.round(decimal * denom) / denom
      return [
        { label: 'Feet and inches', value: feetInches(decimal, denom) },
        { label: 'Inches', value: fraction(decimal, denom), detail: `Rounding error ${fmt(Math.abs(rounded - decimal), 4)}"` },
        { label: 'Millimetres', value: `${fmt(decimal * 25.4, 1)} mm` },
        { label: 'Centimetres', value: `${fmt(decimal * 2.54, 2)} cm` },
      ]
    },
  },

  'carpentry:squaring': {
    inputs: [
      { id: 'length', label: 'Length', unit: 'ft', default: 24, min: 0.1 },
      { id: 'width', label: 'Width', unit: 'ft', default: 16, min: 0.1 },
      { id: 'oc', label: 'Member spacing (on centre)', unit: 'in', default: 16, min: 1 },
    ],
    compute: ({ length, width, oc }) => {
      const diag = Math.hypot(length, width) * 12
      const members = Math.ceil((length * 12) / oc) + 1
      return [
        { label: 'Diagonal', value: feetInches(diag), detail: 'Both diagonals equal = square' },
        { label: '3-4-5 check', value: `3' · 4' · 5'`, detail: "Or scale up: 6' · 8' · 10'" },
        { label: 'Members along length', value: `${members}`, detail: `At ${fraction(oc)} o.c., including both ends` },
        { label: 'Area', value: `${fmt(length * width)} sq ft` },
      ]
    },
  },

  'hvac:heat-load': {
    inputs: [
      { id: 'area', label: 'Floor area', unit: 'sq ft', default: 1500, min: 1 },
      { id: 'ceiling', label: 'Ceiling height', unit: 'ft', default: 8, min: 6 },
      {
        id: 'factor',
        label: 'Envelope',
        default: 25,
        options: [
          { value: 18, label: 'New, well insulated' },
          { value: 25, label: 'Average' },
          { value: 35, label: 'Older, drafty' },
        ],
      },
      { id: 'people', label: 'Occupants', default: 4, min: 0, step: 1 },
      { id: 'sun', label: 'South/west glass', unit: 'sq ft', default: 60, min: 0 },
    ],
    compute: ({ area, ceiling, factor, people, sun }) => {
      const btu = area * factor * (ceiling / 8) + people * 600 + sun * 100
      return [
        { label: 'Estimated cooling load', value: `${fmt(btu, 0)} BTU/h`, detail: `${fmt(btu / 3412, 1)} kW` },
        { label: 'Equipment size', value: `${fmt(btu / 12000, 2)} tons`, detail: `Nearest half ton: ${fmt(Math.ceil(btu / 6000) / 2, 1)}` },
        { label: 'Per square foot', value: `${fmt(btu / area, 1)} BTU/h` },
      ]
    },
    notes: ['A rule-of-thumb estimate for quoting and study. Size equipment with a full Manual J or CSA F280 calculation.'],
  },

  'hvac:duct': {
    inputs: [
      { id: 'cfm', label: 'Airflow', unit: 'CFM', default: 400, min: 1 },
      { id: 'friction', label: 'Friction rate', unit: 'in. w.c./100 ft', default: 0.08, step: 0.01, min: 0.01 },
      { id: 'side', label: 'Rectangular duct height', unit: 'in', default: 8, min: 2 },
    ],
    compute: ({ cfm, friction, side }) => {
      const d = ((0.109136 * cfm ** 1.9) / friction) ** (1 / 5.02)
      const area = (Math.PI * d * d) / 4 / 144
      const velocity = cfm / area
      const other = rectangularSide(d, side)
      return [
        { label: 'Round duct', value: `${fmt(d, 1)}"`, detail: `Use ${Math.ceil(d)}" round` },
        { label: 'Rectangular equivalent', value: `${fmt(side, 0)}" × ${Math.ceil(other)}"`, detail: 'Huebscher equivalent' },
        {
          label: 'Velocity',
          value: `${fmt(velocity, 0)} FPM`,
          detail: 'Residential supply branches 600 to 900 FPM',
          tone: yes(velocity <= 900),
        },
      ]
    },
  },

  'hvac:airflow': {
    inputs: [
      { id: 'btu', label: 'Sensible heat', unit: 'BTU/h', default: 60000, min: 1 },
      { id: 'dt', label: 'Temperature rise / drop', unit: '°F', default: 45, min: 1 },
      { id: 'volume', label: 'Room volume', unit: 'cu ft', default: 12000, min: 1 },
    ],
    compute: ({ btu, dt, volume }) => {
      const cfm = btu / (1.08 * dt)
      return [
        { label: 'Required airflow', value: `${fmt(cfm, 0)} CFM`, detail: `${fmt(cfm * 0.4719, 0)} L/s` },
        { label: 'Air changes per hour', value: fmt((cfm * 60) / volume, 1) },
        { label: 'Formula', value: 'Q = 1.08 × CFM × ΔT' },
      ]
    },
  },

  'hvac:superheat': {
    inputs: [
      { id: 'satSuction', label: 'Saturated suction temp', unit: '°F', default: 45, step: 0.5 },
      { id: 'suctionLine', label: 'Suction line temp', unit: '°F', default: 57, step: 0.5 },
      { id: 'satCond', label: 'Saturated condensing temp', unit: '°F', default: 110, step: 0.5 },
      { id: 'liquidLine', label: 'Liquid line temp', unit: '°F', default: 100, step: 0.5 },
      { id: 'wb', label: 'Indoor wet bulb', unit: '°F', default: 63, step: 0.5 },
      { id: 'odb', label: 'Outdoor dry bulb', unit: '°F', default: 85, step: 0.5 },
    ],
    compute: ({ satSuction, suctionLine, satCond, liquidLine, wb, odb }) => {
      const sh = suctionLine - satSuction
      const sc = satCond - liquidLine
      const target = (3 * wb - 80 - odb) / 2
      return [
        { label: 'Superheat', value: `${fmt(sh, 1)}°F` },
        { label: 'Subcooling', value: `${fmt(sc, 1)}°F`, detail: 'TXV systems: often 8 to 12°F, check the nameplate' },
        {
          label: 'Fixed orifice target superheat',
          value: target < 5 ? 'Too low to charge' : `${fmt(target, 1)}°F`,
          detail: 'Charge within ±5°F of target',
          tone: yes(target >= 5 && Math.abs(sh - target) <= 5),
        },
      ]
    },
    notes: ['Read saturation temperatures from your gauge manifold for the refrigerant in the system.'],
  },

  'welding:settings': {
    inputs: [
      { id: 'thick', label: 'Steel thickness', unit: 'in', default: 0.1875, step: 0.0625, min: 0.03 },
      {
        id: 'wire',
        label: 'MIG wire diameter',
        default: 1.6,
        options: [
          { value: 2, label: '.030"' },
          { value: 1.6, label: '.035"' },
          { value: 1, label: '.045"' },
        ],
      },
    ],
    compute: ({ thick, wire }) => {
      const amps = thick * 1000
      return [
        { label: 'Starting amperage', value: `${fmt(amps, 0)} A`, detail: '1 amp per 0.001" of steel' },
        { label: 'Wire feed speed', value: `${fmt(amps * wire, 0)} IPM` },
        { label: 'Arc voltage (short circuit)', value: `${fmt(14 + amps * 0.05, 1)} V`, detail: 'Fine-tune by sound and bead shape' },
        { label: 'Shielding gas', value: '20 to 30 CFH', detail: 'More outdoors or with draft' },
        {
          label: 'Single pass?',
          value: thick <= 0.25 ? 'Yes, with good fit-up' : 'Bevel and multi-pass',
          tone: yes(thick <= 0.25),
        },
      ]
    },
    notes: ['Starting points for carbon steel. Follow the WPS and filler manufacturer data when one applies.'],
  },

  'welding:heat-input': {
    inputs: [
      { id: 'amps', label: 'Current', unit: 'A', default: 180, min: 1 },
      { id: 'volts', label: 'Voltage', unit: 'V', default: 24, min: 1 },
      { id: 'speed', label: 'Travel speed', unit: 'in/min', default: 10, min: 0.1 },
      { id: 'limit', label: 'Procedure limit', unit: 'kJ/in', default: 40, min: 0 },
    ],
    compute: ({ amps, volts, speed, limit }) => {
      const hi = (amps * volts * 60) / (speed * 1000)
      return [
        { label: 'Heat input', value: `${fmt(hi, 1)} kJ/in`, detail: `${fmt(hi / 25.4, 2)} kJ/mm` },
        {
          label: 'Against procedure',
          value: limit && hi > limit ? `Over by ${fmt(hi - limit, 1)}` : 'Within limit',
          tone: yes(!limit || hi <= limit),
        },
        { label: 'Formula', value: 'V × A × 60 ÷ (speed × 1000)' },
      ]
    },
  },

  'welding:preheat': {
    inputs: [
      { id: 'c', label: 'Carbon (C)', unit: '%', default: 0.2, step: 0.01, min: 0 },
      { id: 'mn', label: 'Manganese (Mn)', unit: '%', default: 1.2, step: 0.01, min: 0 },
      { id: 'cr', label: 'Cr + Mo + V', unit: '%', default: 0.1, step: 0.01, min: 0 },
      { id: 'ni', label: 'Ni + Cu', unit: '%', default: 0.2, step: 0.01, min: 0 },
    ],
    compute: ({ c, mn, cr, ni }) => {
      const ce = c + mn / 6 + cr / 5 + ni / 15
      const preheat =
        ce < 0.45 ? 'Usually not required' : ce <= 0.6 ? '200 to 400°F (95 to 205°C)' : '400 to 700°F (205 to 370°C)'
      return [
        { label: 'Carbon equivalent (IIW)', value: fmt(ce, 3) },
        { label: 'Suggested preheat', value: preheat, tone: yes(ce < 0.45) },
        { label: 'Weldability', value: ce < 0.45 ? 'Good' : ce <= 0.6 ? 'Fair, use low hydrogen' : 'Poor, control hydrogen and cooling' },
      ]
    },
    notes: ['Thicker sections and high restraint raise the preheat needed. Code tables (CSA W59, AWS D1.1) govern.'],
  },

  'welding:filler': {
    inputs: [
      { id: 'leg', label: 'Fillet leg size', unit: 'in', default: 0.25, step: 0.0625, min: 0.0625 },
      { id: 'length', label: 'Weld length', unit: 'ft', default: 50, min: 0.1 },
      {
        id: 'eff',
        label: 'Process',
        default: 0.65,
        options: [
          { value: 0.65, label: 'SMAW (65%)' },
          { value: 0.85, label: 'FCAW (85%)' },
          { value: 0.95, label: 'GMAW solid (95%)' },
        ],
      },
    ],
    compute: ({ leg, length, eff }) => {
      const perFt = ((leg * leg) / 2) * 12 * 0.2836
      const metal = perFt * length
      return [
        { label: 'Weld metal per foot', value: `${fmt(perFt, 3)} lb` },
        { label: 'Weld metal total', value: `${fmt(metal, 2)} lb`, detail: `${fmt(metal * 0.4536, 2)} kg` },
        { label: 'Filler to buy', value: `${fmt(metal / eff, 2)} lb`, detail: 'Add 10 to 15% for reinforcement' },
      ]
    },
  },

  'automotive:torque': {
    inputs: [
      { id: 'torque', label: 'Spec torque', unit: 'ft-lb', default: 80, min: 0 },
      { id: 'wrench', label: 'Wrench length (pivot to handle)', unit: 'in', default: 18, min: 1 },
      { id: 'ext', label: 'Extension / crowfoot length', unit: 'in', default: 2, min: 0 },
    ],
    compute: ({ torque, wrench, ext }) => [
      { label: 'Newton metres', value: `${fmt(torque * 1.3558, 1)} N·m` },
      { label: 'Inch pounds', value: `${fmt(torque * 12, 0)} in-lb` },
      {
        label: 'Set wrench to',
        value: `${fmt((torque * wrench) / (wrench + ext), 1)} ft-lb`,
        detail: 'For an in-line extension. At 90° no correction is needed.',
      },
    ],
  },

  'automotive:tires': {
    inputs: [
      { id: 'w1', label: 'Current width', unit: 'mm', default: 225, min: 100 },
      { id: 'a1', label: 'Current aspect', unit: '%', default: 65, min: 20 },
      { id: 'r1', label: 'Current rim', unit: 'in', default: 17, min: 10 },
      { id: 'w2', label: 'New width', unit: 'mm', default: 235, min: 100 },
      { id: 'a2', label: 'New aspect', unit: '%', default: 60, min: 20 },
      { id: 'r2', label: 'New rim', unit: 'in', default: 18, min: 10 },
      { id: 'speed', label: 'Speedometer reading', unit: 'km/h', default: 100, min: 1 },
    ],
    compute: ({ w1, a1, r1, w2, a2, r2, speed }) => {
      const d1 = r1 + (2 * w1 * a1) / 100 / 25.4
      const d2 = r2 + (2 * w2 * a2) / 100 / 25.4
      const diff = (d2 / d1 - 1) * 100
      return [
        { label: 'Current diameter', value: `${fmt(d1, 2)}"`, detail: `${fmt(63360 / (Math.PI * d1), 0)} revs/mile` },
        { label: 'New diameter', value: `${fmt(d2, 2)}"`, detail: `${fmt(63360 / (Math.PI * d2), 0)} revs/mile` },
        { label: 'Difference', value: `${diff > 0 ? '+' : ''}${fmt(diff, 2)}%`, detail: 'Keep within ±3%', tone: yes(Math.abs(diff) <= 3) },
        { label: 'Actual road speed', value: `${fmt(speed * (d2 / d1), 1)} km/h`, detail: `When the speedometer reads ${fmt(speed, 0)}` },
      ]
    },
  },

  'automotive:gearing': {
    inputs: [
      { id: 'tire', label: 'Tire diameter', unit: 'in', default: 29, min: 10 },
      { id: 'axle', label: 'Axle ratio', unit: ':1', default: 3.73, step: 0.01, min: 0.5 },
      { id: 'gear', label: 'Transmission gear ratio', unit: ':1', default: 1, step: 0.01, min: 0.1 },
      { id: 'rpm', label: 'Engine speed', unit: 'RPM', default: 2000, min: 1 },
      { id: 'mph', label: 'Road speed', unit: 'mph', default: 65, min: 1 },
    ],
    compute: ({ tire, axle, gear, rpm, mph }) => [
      { label: 'Overall ratio', value: `${fmt(axle * gear, 2)}:1` },
      { label: 'Speed at RPM', value: `${fmt((rpm * tire) / (axle * gear * 336), 1)} mph`, detail: `${fmt(((rpm * tire) / (axle * gear * 336)) * 1.609, 1)} km/h` },
      { label: 'RPM at speed', value: `${fmt((mph * axle * gear * 336) / tire, 0)} RPM` },
    ],
  },

  'automotive:engine': {
    inputs: [
      { id: 'bore', label: 'Bore', unit: 'in', default: 4, step: 0.001, min: 0.5 },
      { id: 'stroke', label: 'Stroke', unit: 'in', default: 3.48, step: 0.001, min: 0.5 },
      { id: 'cyl', label: 'Cylinders', default: 8, step: 1, min: 1 },
      { id: 'clearance', label: 'Clearance volume per cylinder', unit: 'cc', default: 75, min: 1 },
      { id: 'tq', label: 'Torque', unit: 'lb-ft', default: 380, min: 0 },
      { id: 'rpm', label: 'At RPM', unit: 'RPM', default: 4400, min: 1 },
    ],
    compute: ({ bore, stroke, cyl, clearance, tq, rpm }) => {
      const perCyl = (Math.PI / 4) * bore * bore * stroke
      const cc = perCyl * 16.387
      return [
        { label: 'Displacement', value: `${fmt(perCyl * cyl, 1)} CID`, detail: `${fmt((cc * cyl) / 1000, 2)} L` },
        { label: 'Compression ratio', value: `${fmt((cc + clearance) / clearance, 1)}:1` },
        { label: 'Horsepower', value: `${fmt((tq * rpm) / 5252, 0)} hp`, detail: `${fmt(((tq * rpm) / 5252) * 0.7457, 0)} kW` },
      ]
    },
  },

  'diesel:hydraulics': {
    inputs: [
      { id: 'bore', label: 'Cylinder bore', unit: 'in', default: 4, step: 0.125, min: 0.25 },
      { id: 'rod', label: 'Rod diameter', unit: 'in', default: 2, step: 0.125, min: 0 },
      { id: 'psi', label: 'System pressure', unit: 'psi', default: 2500, min: 1 },
      { id: 'gpm', label: 'Pump flow', unit: 'GPM', default: 15, min: 0.1 },
    ],
    compute: ({ bore, rod, psi, gpm }) => {
      const cap = (Math.PI / 4) * bore * bore
      const ann = cap - (Math.PI / 4) * rod * rod
      if (ann <= 0) return [{ label: 'Check sizes', value: 'Rod must be smaller than bore', tone: 'warn' }]
      return [
        { label: 'Extend force', value: `${fmt(psi * cap, 0)} lb`, detail: `${fmt((psi * cap) / 2000, 2)} US tons` },
        { label: 'Retract force', value: `${fmt(psi * ann, 0)} lb` },
        { label: 'Extend speed', value: `${fmt((gpm * 231) / 60 / cap, 2)} in/s` },
        { label: 'Retract speed', value: `${fmt((gpm * 231) / 60 / ann, 2)} in/s` },
        { label: 'Hydraulic horsepower', value: `${fmt((psi * gpm) / 1714, 1)} hp` },
      ]
    },
  },

  'diesel:engine': {
    inputs: [
      { id: 'bore', label: 'Bore', unit: 'mm', default: 137, min: 10 },
      { id: 'stroke', label: 'Stroke', unit: 'mm', default: 169, min: 10 },
      { id: 'cyl', label: 'Cylinders', default: 6, step: 1, min: 1 },
      { id: 'hp', label: 'Rated power', unit: 'hp', default: 450, min: 1 },
      { id: 'load', label: 'Average load', unit: '%', default: 50, min: 1, max: 100 },
      { id: 'bsfc', label: 'BSFC', unit: 'lb/hp·h', default: 0.36, step: 0.01, min: 0.2 },
    ],
    compute: ({ bore, stroke, cyl, hp, load, bsfc }) => {
      const litres = ((Math.PI / 4) * bore * bore * stroke * cyl) / 1e6
      const gph = (hp * (load / 100) * bsfc) / 7.1
      return [
        { label: 'Displacement', value: `${fmt(litres, 1)} L`, detail: `${fmt(litres * 61.024, 0)} CID` },
        { label: 'Fuel burn', value: `${fmt(gph, 1)} US gal/h`, detail: `${fmt(gph * 3.785, 1)} L/h` },
        { label: 'Per 10 hour shift', value: `${fmt(gph * 37.85, 0)} L` },
      ]
    },
  },

  'diesel:gearing': {
    inputs: [
      { id: 'revs', label: 'Tire revolutions per mile', default: 500, min: 100 },
      { id: 'trans', label: 'Transmission ratio', unit: ':1', default: 1, step: 0.01, min: 0.1 },
      { id: 'axle', label: 'Rear axle ratio', unit: ':1', default: 3.36, step: 0.01, min: 0.5 },
      { id: 'rpm', label: 'Engine speed', unit: 'RPM', default: 1450, min: 1 },
    ],
    compute: ({ revs, trans, axle, rpm }) => {
      const mph = (rpm * 60) / (trans * axle * revs)
      return [
        { label: 'Overall reduction', value: `${fmt(trans * axle, 2)}:1` },
        { label: 'Road speed', value: `${fmt(mph, 1)} mph`, detail: `${fmt(mph * 1.609, 1)} km/h` },
        { label: 'RPM at 100 km/h', value: `${fmt((62.14 * trans * axle * revs) / 60, 0)} RPM` },
      ]
    },
  },

  'masonry:concrete': {
    inputs: [
      { id: 'length', label: 'Length', unit: 'ft', default: 20, min: 0.1 },
      { id: 'width', label: 'Width', unit: 'ft', default: 12, min: 0.1 },
      { id: 'thick', label: 'Thickness / depth', unit: 'in', default: 4, min: 0.5 },
      { id: 'count', label: 'How many', default: 1, step: 1, min: 1 },
      { id: 'waste', label: 'Waste allowance', unit: '%', default: 10, min: 0, max: 50 },
    ],
    compute: ({ length, width, thick, count, waste }) => {
      const cuft = length * width * (thick / 12) * count * (1 + waste / 100)
      return [
        { label: 'Ready-mix', value: `${fmt(cuft / 27, 2)} yd³`, detail: `${fmt(cuft * 0.02832, 2)} m³` },
        { label: '30 kg premix bags', value: `${Math.ceil(cuft / 0.5)}`, detail: 'About 0.5 ft³ per bag' },
        { label: '80 lb premix bags', value: `${Math.ceil(cuft / 0.6)}`, detail: 'About 0.6 ft³ per bag' },
      ]
    },
  },

  'masonry:block': {
    inputs: [
      { id: 'length', label: 'Wall length', unit: 'ft', default: 40, min: 0.1 },
      { id: 'height', label: 'Wall height', unit: 'ft', default: 8, min: 0.1 },
      { id: 'openings', label: 'Openings', unit: 'sq ft', default: 21, min: 0 },
      {
        id: 'perSqft',
        label: 'Unit',
        default: 1.125,
        options: [
          { value: 1.125, label: '8" × 16" block' },
          { value: 6.75, label: 'Modular brick' },
          { value: 4.5, label: 'Utility brick' },
        ],
      },
    ],
    compute: ({ length, height, openings, perSqft }) => {
      const area = Math.max(length * height - openings, 0)
      const units = Math.ceil(area * perSqft * 1.05)
      const isBlock = perSqft < 2
      const bags = Math.ceil(units / (isBlock ? 30 : 140))
      return [
        { label: 'Net wall area', value: `${fmt(area, 1)} sq ft` },
        { label: 'Units', value: `${units}`, detail: 'Includes 5% breakage' },
        { label: 'Mortar', value: `${bags} bags`, detail: 'Masonry cement, about 30 block or 140 brick per bag' },
        { label: 'Masonry sand', value: `${fmt(bags * 0.11, 2)} tons`, detail: 'About 3 parts sand per bag' },
      ]
    },
  },

  'masonry:rebar': {
    inputs: [
      { id: 'length', label: 'Slab length', unit: 'ft', default: 24, min: 1 },
      { id: 'width', label: 'Slab width', unit: 'ft', default: 20, min: 1 },
      { id: 'spacing', label: 'Spacing each way', unit: 'in', default: 16, min: 2 },
      { id: 'cover', label: 'Edge cover', unit: 'in', default: 3, min: 0 },
      {
        id: 'size',
        label: 'Bar size',
        default: 4,
        options: [
          { value: 3, label: '#3 (10M)' },
          { value: 4, label: '#4 (13M)' },
          { value: 5, label: '#5 (16M)' },
          { value: 6, label: '#6 (19M)' },
        ],
      },
    ],
    compute: ({ length, width, spacing, cover, size }) => {
      const runL = length - (2 * cover) / 12
      const runW = width - (2 * cover) / 12
      const barsAlongL = Math.floor((runW * 12) / spacing) + 1
      const barsAlongW = Math.floor((runL * 12) / spacing) + 1
      const lap = (40 * size) / 8 / 12
      const lapsPer = (len: number) => Math.max(Math.ceil(len / 20) - 1, 0)
      const total = barsAlongL * (runL + lapsPer(runL) * lap) + barsAlongW * (runW + lapsPer(runW) * lap)
      return [
        { label: 'Bars running lengthwise', value: `${barsAlongL}`, detail: `${feetInches(runL * 12)} each` },
        { label: 'Bars running widthwise', value: `${barsAlongW}`, detail: `${feetInches(runW * 12)} each` },
        { label: 'Total length', value: `${fmt(total, 0)} ft`, detail: `Includes 40-diameter laps (${fmt(lap * 12, 0)}")` },
        { label: '20 ft sticks', value: `${Math.ceil(total / 20)}` },
        { label: 'Weight', value: `${fmt(total * REBAR_WEIGHT[size], 0)} lb` },
      ]
    },
  },

  'masonry:coursing': {
    inputs: [
      { id: 'height', label: 'Target height', unit: 'in', default: 96, min: 1 },
      {
        id: 'course',
        label: 'Course height (unit + joint)',
        default: 8,
        options: [
          { value: 8, label: 'Block, 8"' },
          { value: 8 / 3, label: 'Modular brick, 2-2/3"' },
          { value: 3.2, label: 'Engineer brick, 3.2"' },
          { value: 4, label: 'Utility brick, 4"' },
        ],
      },
    ],
    compute: ({ height, course }) => {
      const below = Math.floor(height / course)
      const above = Math.ceil(height / course)
      return [
        { label: 'Courses (nearest)', value: `${Math.round(height / course)}` },
        { label: 'Height at or below', value: feetInches(below * course), detail: `${below} courses` },
        { label: 'Height at or above', value: feetInches(above * course), detail: `${above} courses` },
        { label: 'Story pole marks', value: `Every ${fraction(course, 15)}` },
      ]
    },
  },

  'millwright:alignment': {
    inputs: [
      { id: 'offset', label: 'Vertical offset at coupling', unit: 'mils', default: 6, step: 0.5 },
      { id: 'angle', label: 'Angularity', unit: 'mils/in', default: 0.8, step: 0.1 },
      { id: 'front', label: 'Coupling centre to front feet', unit: 'in', default: 8, min: 0 },
      { id: 'back', label: 'Coupling centre to back feet', unit: 'in', default: 24, min: 0 },
      {
        id: 'rpm',
        label: 'Machine speed',
        default: 1800,
        options: ALIGNMENT_TOLERANCE.map((t) => ({ value: t.rpm, label: `${t.rpm} RPM` })),
      },
    ],
    compute: ({ offset, angle, front, back, rpm }) => {
      const tol = ALIGNMENT_TOLERANCE.find((t) => t.rpm === rpm) ?? ALIGNMENT_TOLERANCE[3]
      const frontMove = offset + angle * front
      const backMove = offset + angle * back
      const shim = (move: number) => (move > 0 ? `Remove ${fmt(move, 1)} mils` : `Add ${fmt(-move, 1)} mils`)
      return [
        { label: 'Front feet', value: shim(frontMove), detail: 'Positive reading = motor high' },
        { label: 'Back feet', value: shim(backMove) },
        {
          label: 'Offset',
          value: Math.abs(offset) <= tol.offset[0] ? 'Excellent' : Math.abs(offset) <= tol.offset[1] ? 'Acceptable' : 'Out of tolerance',
          detail: `Excellent ≤ ${tol.offset[0]}, acceptable ≤ ${tol.offset[1]} mils`,
          tone: yes(Math.abs(offset) <= tol.offset[1]),
        },
        {
          label: 'Angularity',
          value: Math.abs(angle) <= tol.angle[0] ? 'Excellent' : Math.abs(angle) <= tol.angle[1] ? 'Acceptable' : 'Out of tolerance',
          detail: `Excellent ≤ ${tol.angle[0]}, acceptable ≤ ${tol.angle[1]} mils/in`,
          tone: yes(Math.abs(angle) <= tol.angle[1]),
        },
      ]
    },
    notes: ['Sign convention: positive means the movable machine sits high or opens at the top. Correct soft foot first.'],
  },

  'millwright:pulleys': {
    inputs: [
      { id: 'rpm', label: 'Driver speed', unit: 'RPM', default: 1750, min: 1 },
      { id: 'd1', label: 'Driver pitch diameter', unit: 'in', default: 5, step: 0.1, min: 0.5 },
      { id: 'd2', label: 'Driven pitch diameter', unit: 'in', default: 10, step: 0.1, min: 0.5 },
      { id: 'c', label: 'Centre distance', unit: 'in', default: 24, min: 1 },
    ],
    compute: ({ rpm, d1, d2, c }) => {
      const length = 2 * c + (Math.PI * (d1 + d2)) / 2 + (d2 - d1) ** 2 / (4 * c)
      const fpm = (Math.PI * d1 * rpm) / 12
      return [
        { label: 'Driven speed', value: `${fmt((rpm * d1) / d2, 0)} RPM`, detail: `Ratio ${fmt(d2 / d1, 2)}:1` },
        { label: 'Belt pitch length', value: `${fmt(length, 1)}"` },
        { label: 'Belt speed', value: `${fmt(fpm, 0)} FPM`, detail: 'V-belts run best under 6,500 FPM', tone: yes(fpm <= 6500) },
      ]
    },
  },

  'millwright:bolts': {
    inputs: [
      {
        id: 'dia',
        label: 'UNC bolt size',
        default: 0.5,
        options: Object.keys(UNC_STRESS_AREA).map((k) => {
          const n = Number(k)
          return { value: n, label: n === 1 ? '1"' : fraction(n, 16) }
        }),
      },
      {
        id: 'proof',
        label: 'Grade',
        default: 85000,
        options: [
          { value: 85000, label: 'SAE Grade 5' },
          { value: 120000, label: 'SAE Grade 8' },
        ],
      },
      {
        id: 'k',
        label: 'Condition',
        default: 0.2,
        options: [
          { value: 0.2, label: 'Dry, plain' },
          { value: 0.15, label: 'Lubricated' },
          { value: 0.12, label: 'Anti-seize / moly' },
        ],
      },
    ],
    compute: ({ dia, proof, k }) => {
      const preload = 0.75 * proof * (UNC_STRESS_AREA[dia] ?? 0)
      const torque = (k * dia * preload) / 12
      return [
        { label: 'Target preload', value: `${fmt(preload, 0)} lb`, detail: '75% of proof load' },
        { label: 'Tightening torque', value: `${fmt(torque, 0)} ft-lb`, detail: `${fmt(torque * 1.3558, 0)} N·m` },
        { label: 'Formula', value: 'T = K × D × F' },
      ]
    },
    notes: ['Use the equipment manufacturer torque when given. Dry torque values can over-stress bolts if applied to lubricated threads.'],
  },

  'millwright:rigging': {
    inputs: [
      { id: 'load', label: 'Load weight', unit: 'lb', default: 4000, min: 1 },
      { id: 'legs', label: 'Sling legs carrying the load', default: 2, step: 1, min: 1, max: 4 },
      { id: 'angle', label: 'Sling angle from horizontal', unit: '°', default: 60, min: 5, max: 90 },
      { id: 'wll', label: 'Sling WLL (vertical)', unit: 'lb', default: 3200, min: 1 },
    ],
    compute: ({ load, legs, angle, wll }) => {
      const factor = 1 / Math.sin(rad(angle))
      const tension = (load / legs) * factor
      return [
        { label: 'Load angle factor', value: fmt(factor, 3) },
        { label: 'Tension per leg', value: `${fmt(tension, 0)} lb`, detail: `${fmt(tension * 0.4536, 0)} kg` },
        { label: 'WLL check', value: tension <= wll ? 'Sling is rated' : 'Overloaded', tone: yes(tension <= wll) },
        { label: 'Angle check', value: angle >= 45 ? 'OK' : 'Under 45°: avoid', tone: yes(angle >= 45) },
      ]
    },
    notes: ['With 3 or 4 legs, assume only 2 carry the load unless the lift is engineered.'],
  },
}

export function getTradeCalc(kit: string, tool: string) {
  return TRADE_CALCS[`${kit}:${tool}`]
}
