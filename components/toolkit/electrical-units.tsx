'use client'

import { useMemo, useState } from 'react'
import { cn } from '@/lib/utils'
import { parseEng } from '@/lib/electrical'
import { EngInput, Panel, Readout } from './primitives'

type UnitRow = {
  quantity: string
  qSymbol: string
  unit: string
  uSymbol: string
  definition: string
}

const UNITS: UnitRow[] = [
  { quantity: 'Voltage (EMF, potential difference)', qSymbol: 'E, V', unit: 'volt', uSymbol: 'V', definition: '1 V = 1 J/C = 1 W/A' },
  { quantity: 'Current', qSymbol: 'I', unit: 'ampere', uSymbol: 'A', definition: '1 A = 1 C/s' },
  { quantity: 'Resistance', qSymbol: 'R', unit: 'ohm', uSymbol: 'Ω', definition: '1 Ω = 1 V/A' },
  { quantity: 'Conductance', qSymbol: 'G', unit: 'siemens', uSymbol: 'S', definition: 'G = 1/R' },
  { quantity: 'Charge', qSymbol: 'Q', unit: 'coulomb', uSymbol: 'C', definition: '1 C = 1 A·s ≈ 6.24 × 10^18 electrons' },
  { quantity: 'Power (true / real)', qSymbol: 'P', unit: 'watt', uSymbol: 'W', definition: '1 W = 1 J/s = 1 V·A (at PF 1)' },
  { quantity: 'Apparent power', qSymbol: 'S', unit: 'volt-ampere', uSymbol: 'VA', definition: 'S = V × I' },
  { quantity: 'Reactive power', qSymbol: 'Q', unit: 'volt-ampere reactive', uSymbol: 'VAR', definition: 'Q = V × I × sin θ' },
  { quantity: 'Energy / work', qSymbol: 'W', unit: 'joule', uSymbol: 'J', definition: '1 J = 1 W·s; 1 kWh = 3.6 MJ' },
  { quantity: 'Capacitance', qSymbol: 'C', unit: 'farad', uSymbol: 'F', definition: '1 F = 1 C/V' },
  { quantity: 'Inductance', qSymbol: 'L', unit: 'henry', uSymbol: 'H', definition: '1 H = 1 V·s/A' },
  { quantity: 'Inductive reactance', qSymbol: 'X_L', unit: 'ohm', uSymbol: 'Ω', definition: 'X_L = 2πfL' },
  { quantity: 'Capacitive reactance', qSymbol: 'X_C', unit: 'ohm', uSymbol: 'Ω', definition: 'X_C = 1 / (2πfC)' },
  { quantity: 'Impedance', qSymbol: 'Z', unit: 'ohm', uSymbol: 'Ω', definition: 'Z = √(R² + X²)' },
  { quantity: 'Admittance', qSymbol: 'Y', unit: 'siemens', uSymbol: 'S', definition: 'Y = 1/Z' },
  { quantity: 'Susceptance', qSymbol: 'B', unit: 'siemens', uSymbol: 'S', definition: 'B = 1/X' },
  { quantity: 'Frequency', qSymbol: 'f', unit: 'hertz', uSymbol: 'Hz', definition: '1 Hz = 1 cycle/s; f = 1/T' },
  { quantity: 'Period', qSymbol: 'T', unit: 'second', uSymbol: 's', definition: 'T = 1/f' },
  { quantity: 'Angular velocity', qSymbol: 'ω', unit: 'radian per second', uSymbol: 'rad/s', definition: 'ω = 2πf' },
  { quantity: 'Time constant', qSymbol: 'τ', unit: 'second', uSymbol: 's', definition: 'τ = RC or L/R' },
  { quantity: 'Magnetic flux', qSymbol: 'Φ', unit: 'weber', uSymbol: 'Wb', definition: '1 Wb = 1 V·s' },
  { quantity: 'Flux density', qSymbol: 'B', unit: 'tesla', uSymbol: 'T', definition: '1 T = 1 Wb/m²' },
  { quantity: 'Magnetomotive force', qSymbol: 'F', unit: 'ampere-turn', uSymbol: 'At', definition: 'F = N × I' },
  { quantity: 'Magnetizing force', qSymbol: 'H', unit: 'ampere-turn per metre', uSymbol: 'At/m', definition: 'H = NI / l' },
  { quantity: 'Reluctance', qSymbol: 'ℛ', unit: 'ampere-turn per weber', uSymbol: 'At/Wb', definition: 'ℛ = F / Φ' },
  { quantity: 'Permeability', qSymbol: 'µ', unit: 'henry per metre', uSymbol: 'H/m', definition: 'µ₀ = 4π × 10^−7 H/m' },
  { quantity: 'Resistivity', qSymbol: 'ρ', unit: 'ohm-metre', uSymbol: 'Ω·m', definition: 'R = ρl / A' },
  { quantity: 'Electric field strength', qSymbol: 'E', unit: 'volt per metre', uSymbol: 'V/m', definition: 'E = V / d' },
  { quantity: 'Power factor', qSymbol: 'PF', unit: '(ratio)', uSymbol: '—', definition: 'PF = P / S = cos θ' },
  { quantity: 'Luminous flux', qSymbol: 'Φv', unit: 'lumen', uSymbol: 'lm', definition: 'Light output of a source' },
  { quantity: 'Illuminance', qSymbol: 'Ev', unit: 'lux', uSymbol: 'lx', definition: '1 lx = 1 lm/m²' },
]

type Conv = { id: string; label: string; factor: number }
type Category = { id: string; label: string; units: Conv[] }

const CATEGORIES: Category[] = [
  {
    id: 'power',
    label: 'Power',
    units: [
      { id: 'W', label: 'watt (W)', factor: 1 },
      { id: 'kW', label: 'kilowatt (kW)', factor: 1e3 },
      { id: 'hp', label: 'horsepower (hp, 746 W)', factor: 746 },
      { id: 'BTU/h', label: 'BTU per hour', factor: 0.29307107 },
      { id: 'MW', label: 'megawatt (MW)', factor: 1e6 },
    ],
  },
  {
    id: 'energy',
    label: 'Energy',
    units: [
      { id: 'J', label: 'joule (J)', factor: 1 },
      { id: 'Wh', label: 'watt-hour (Wh)', factor: 3600 },
      { id: 'kWh', label: 'kilowatt-hour (kWh)', factor: 3.6e6 },
      { id: 'BTU', label: 'BTU', factor: 1055.056 },
      { id: 'cal', label: 'calorie (cal)', factor: 4.184 },
    ],
  },
  {
    id: 'area',
    label: 'Wire area',
    units: [
      { id: 'mm2', label: 'square millimetre (mm²)', factor: 1 },
      { id: 'cmil', label: 'circular mil (cmil)', factor: 0.000506707 },
      { id: 'kcmil', label: 'kcmil (MCM)', factor: 0.506707 },
      { id: 'in2', label: 'square inch (in²)', factor: 645.16 },
    ],
  },
  {
    id: 'length',
    label: 'Length',
    units: [
      { id: 'm', label: 'metre (m)', factor: 1 },
      { id: 'mm', label: 'millimetre (mm)', factor: 1e-3 },
      { id: 'ft', label: 'foot (ft)', factor: 0.3048 },
      { id: 'in', label: 'inch (in)', factor: 0.0254 },
      { id: 'mil', label: 'mil (0.001 in)', factor: 0.0000254 },
    ],
  },
  {
    id: 'charge',
    label: 'Charge',
    units: [
      { id: 'C', label: 'coulomb (C)', factor: 1 },
      { id: 'Ah', label: 'ampere-hour (Ah)', factor: 3600 },
      { id: 'mAh', label: 'milliampere-hour (mAh)', factor: 3.6 },
    ],
  },
]

function fmt(n: number | null) {
  if (n === null || !Number.isFinite(n)) return '—'
  if (n === 0) return '0'
  const abs = Math.abs(n)
  if (abs >= 1e7 || abs < 1e-4) return n.toExponential(4)
  return String(Number(n.toPrecision(6)))
}

const selectClass =
  'h-10 w-full rounded-md border bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

function UnitConverter() {
  const [catId, setCatId] = useState(CATEGORIES[0].id)
  const cat = CATEGORIES.find((c) => c.id === catId) ?? CATEGORIES[0]
  const [from, setFrom] = useState(cat.units[2].id)
  const [to, setTo] = useState(cat.units[0].id)
  const [raw, setRaw] = useState('1')

  const fromUnit = cat.units.find((u) => u.id === from) ?? cat.units[0]
  const toUnit = cat.units.find((u) => u.id === to) ?? cat.units[1] ?? cat.units[0]
  const value = parseEng(raw)
  const result = value === null ? null : (value * fromUnit.factor) / toUnit.factor

  function pickCategory(id: string) {
    const next = CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[0]
    setCatId(next.id)
    setFrom(next.units[1].id)
    setTo(next.units[0].id)
  }

  return (
    <Panel title="Unit converter" description="Convert between SI and imperial units you meet on the job: hp to watts, kWh to joules, kcmil to mm², and more.">
      <div role="radiogroup" aria-label="Unit category" className="mb-5 flex flex-wrap gap-1 rounded-lg border bg-muted/50 p-1">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            role="radio"
            aria-checked={catId === c.id}
            onClick={() => pickCategory(c.id)}
            className={cn(
              'rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
              catId === c.id ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {c.label}
          </button>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <EngInput id="uc-value" label="Value" unit={fromUnit.id} value={raw} onChange={setRaw} />
        <div className="flex flex-col gap-1.5">
          <label htmlFor="uc-from" className="text-sm font-medium">From</label>
          <select id="uc-from" className={selectClass} value={fromUnit.id} onChange={(e) => setFrom(e.target.value)}>
            {cat.units.map((u) => (
              <option key={u.id} value={u.id}>{u.label}</option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="uc-to" className="text-sm font-medium">To</label>
          <select id="uc-to" className={selectClass} value={toUnit.id} onChange={(e) => setTo(e.target.value)}>
            {cat.units.map((u) => (
              <option key={u.id} value={u.id}>{u.label}</option>
            ))}
          </select>
        </div>
        <Readout label="Result" value={result === null ? '—' : `${fmt(result)} ${toUnit.id}`} emphasis />
      </div>
    </Panel>
  )
}

function UnitReference() {
  const [query, setQuery] = useState('')
  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return UNITS
    return UNITS.filter((r) =>
      [r.quantity, r.qSymbol, r.unit, r.uSymbol, r.definition].some((f) => f.toLowerCase().includes(q)),
    )
  }, [query])

  return (
    <Panel title="Electrical units" description="SI quantities, their symbols and units, and how each unit is defined.">
      <div className="mb-4 flex flex-col gap-1.5 sm:max-w-sm">
        <label htmlFor="units-search" className="text-sm font-medium">Search units</label>
        <input
          id="units-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g. henry, reactance, Wb"
          className={selectClass}
        />
      </div>
      <div className="overflow-x-auto rounded-lg border">
        <table className="w-full text-sm">
          <caption className="sr-only">Electrical quantities and units</caption>
          <thead className="bg-muted/50 text-left text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th scope="col" className="px-4 py-2 font-medium">Quantity</th>
              <th scope="col" className="px-4 py-2 font-medium">Symbol</th>
              <th scope="col" className="px-4 py-2 font-medium">Unit</th>
              <th scope="col" className="px-4 py-2 font-medium">Unit symbol</th>
              <th scope="col" className="px-4 py-2 font-medium">Definition</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.quantity} className="border-t">
                <th scope="row" className="px-4 py-2 text-left font-medium">{r.quantity}</th>
                <td className="px-4 py-2 font-mono">{r.qSymbol}</td>
                <td className="px-4 py-2 text-muted-foreground">{r.unit}</td>
                <td className="px-4 py-2 font-mono font-semibold">{r.uSymbol}</td>
                <td className="px-4 py-2 font-mono text-muted-foreground">{r.definition}</td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr className="border-t">
                <td colSpan={5} className="px-4 py-6 text-center text-muted-foreground">
                  No units match &ldquo;{query}&rdquo;.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Panel>
  )
}

export function ElectricalUnits() {
  return (
    <div className="flex flex-col gap-6">
      <UnitReference />
      <UnitConverter />
    </div>
  )
}
