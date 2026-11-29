'use client'

import { useState } from 'react'
import { Search } from 'lucide-react'
import { Panel } from './primitives'

const SHEET = [
  {
    topic: 'DC Fundamentals',
    items: [
      ['Ohm’s law', 'V = I × R'],
      ['Power', 'P = V × I = I²R = V²/R'],
      ['Charge', 'Q = I × t'],
      ['Energy', 'W = P × t'],
      ['Conductor resistance', 'R = ρL / A'],
      ['Voltage divider', 'Vx = Vs × Rx / Rtotal'],
      ['Current divider (2 branch)', 'I1 = It × R2 / (R1 + R2)'],
    ],
  },
  {
    topic: 'Network Theorems',
    items: [
      ['Kirchhoff’s voltage law', 'ΣV around a loop = 0'],
      ['Kirchhoff’s current law', 'ΣI into a node = 0'],
      ['Thevenin ↔ Norton', 'Vth = IN × RN,  Rth = RN'],
      ['Max power transfer', 'RL = Rth,  Pmax = Vth² / 4Rth'],
    ],
  },
  {
    topic: 'AC Circuits',
    items: [
      ['RMS (sine)', 'Vrms = Vpeak / √2 ≈ 0.707 Vpeak'],
      ['Period', 'T = 1 / f'],
      ['Angular frequency', 'ω = 2πf'],
      ['Impedance (series RLC)', 'Z = √(R² + (XL − XC)²)'],
      ['Phase angle', 'θ = tan⁻¹((XL − XC) / R)'],
      ['Power factor', 'PF = cos θ = P / S'],
      ['Quality factor', 'Q = XL / R'],
    ],
  },
  {
    topic: 'Three-Phase Systems',
    items: [
      ['Wye voltage', 'VL = √3 × VPh,  IL = IPh'],
      ['Delta current', 'IL = √3 × IPh,  VL = VPh'],
      ['Apparent power', 'S = √3 × VL × IL'],
      ['Real power', 'P = √3 × VL × IL × cos θ'],
    ],
  },
  {
    topic: 'Transformers & Machines',
    items: [
      ['Turns ratio', 'Vp / Vs = Np / Ns = Is / Ip'],
      ['Efficiency', 'η = Pout / Pin × 100%'],
      ['Synchronous speed', 'ns = 120f / P  (rpm)'],
      ['Slip', 's = (ns − nr) / ns'],
      ['Torque', 'T = P / ω = 9.55 × P / n'],
    ],
  },
  {
    topic: 'Electronics',
    items: [
      ['Diode (Si) drop', 'VF ≈ 0.7 V'],
      ['BJT current gain', 'IC = β × IB,  IE = IC + IB'],
      ['Inverting op-amp', 'Av = −Rf / Rin'],
      ['Non-inverting op-amp', 'Av = 1 + Rf / Rin'],
      ['Decibels (voltage)', 'dB = 20 log(Vout / Vin)'],
      ['RC cutoff frequency', 'fc = 1 / (2πRC)'],
    ],
  },
]

export function FormulaSheet() {
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()
  const filtered = SHEET.map((section) => ({
    ...section,
    items: section.items.filter(
      ([name, eq]) => !q || name.toLowerCase().includes(q) || eq.toLowerCase().includes(q) || section.topic.toLowerCase().includes(q),
    ),
  })).filter((s) => s.items.length)

  return (
    <div className="flex flex-col gap-6">
      <div className="relative">
        <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <label htmlFor="formula-search" className="sr-only">
          Search formulas
        </label>
        <input
          id="formula-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search formulas, e.g. impedance, transformer, op-amp"
          className="w-full rounded-lg border bg-card py-3 pl-10 pr-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
      </div>

      {filtered.length === 0 && <p className="py-10 text-center text-sm text-muted-foreground">No formulas match &ldquo;{query}&rdquo;.</p>}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {filtered.map((section) => (
          <Panel key={section.topic} title={section.topic}>
            <dl className="divide-y">
              {section.items.map(([name, eq]) => (
                <div key={name} className="flex flex-col gap-1 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                  <dt className="text-sm text-muted-foreground">{name}</dt>
                  <dd className="font-mono text-sm font-medium">{eq}</dd>
                </div>
              ))}
            </dl>
          </Panel>
        ))}
      </div>
    </div>
  )
}
