'use client'

import { useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { formatEng, parseEng } from '@/lib/electrical'
import { EngInput, Formula, Panel, Readout } from './primitives'
import { WorkedExampleCard } from './worked-example'
import { OHMS_PRACTICE } from '@/lib/worked-examples'

type Key = 'V' | 'I' | 'R' | 'P'

function solve(v: Record<Key, number | null>): Record<Key, number | null> | null {
  const { V, I, R, P } = v
  if (V !== null && I !== null) return { V, I, R: V / I, P: V * I }
  if (V !== null && R !== null) return { V, I: V / R, R, P: (V * V) / R }
  if (V !== null && P !== null) return { V, I: P / V, R: (V * V) / P, P }
  if (I !== null && R !== null) return { V: I * R, I, R, P: I * I * R }
  if (I !== null && P !== null) return { V: P / I, I, R: P / (I * I), P }
  if (R !== null && P !== null) return { V: Math.sqrt(P * R), I: Math.sqrt(P / R), R, P }
  return null
}

const FIELDS: { key: Key; label: string; unit: string; placeholder: string }[] = [
  { key: 'V', label: 'Voltage', unit: 'V', placeholder: 'e.g. 12' },
  { key: 'I', label: 'Current', unit: 'A', placeholder: 'e.g. 250m' },
  { key: 'R', label: 'Resistance', unit: 'Ω', placeholder: 'e.g. 4.7k' },
  { key: 'P', label: 'Power', unit: 'W', placeholder: 'e.g. 0.5' },
]

const FORMULA_GROUPS: { key: Key; title: string; formulas: { expr: string; when: string }[] }[] = [
  {
    key: 'V',
    title: 'Voltage (E or V, volts)',
    formulas: [
      { expr: 'E = I × R', when: 'Known: current and resistance' },
      { expr: 'E = P / I', when: 'Known: power and current' },
      { expr: 'E = √(P × R)', when: 'Known: power and resistance' },
    ],
  },
  {
    key: 'I',
    title: 'Current (I, amperes)',
    formulas: [
      { expr: 'I = E / R', when: 'Known: voltage and resistance' },
      { expr: 'I = P / E', when: 'Known: power and voltage' },
      { expr: 'I = √(P / R)', when: 'Known: power and resistance' },
    ],
  },
  {
    key: 'R',
    title: 'Resistance (R, ohms)',
    formulas: [
      { expr: 'R = E / I', when: 'Known: voltage and current' },
      { expr: 'R = E² / P', when: 'Known: voltage and power' },
      { expr: 'R = P / I²', when: 'Known: power and current' },
    ],
  },
  {
    key: 'P',
    title: 'Power (P, watts)',
    formulas: [
      { expr: 'P = E × I', when: 'Known: voltage and current' },
      { expr: 'P = I² × R', when: 'Known: current and resistance' },
      { expr: 'P = E² / R', when: 'Known: voltage and resistance' },
    ],
  },
]

export function OhmsLaw() {
  const [values, setValues] = useState<Record<Key, string>>({ V: '', I: '', R: '', P: '' })

  const parsed = Object.fromEntries(
    FIELDS.map(({ key }) => [key, values[key] ? parseEng(values[key]) : null]),
  ) as Record<Key, number | null>
  const invalid = FIELDS.filter(({ key }) => values[key].trim() !== '' && !(parsed[key] !== null && parsed[key]! > 0))
  for (const { key } of invalid) parsed[key] = null
  const filled = FIELDS.filter(({ key }) => parsed[key] !== null).map(({ key }) => key)
  const result = invalid.length === 0 && filled.length === 2 ? solve(parsed) : null

  return (
    <div className="flex flex-col gap-6">
      <Panel
        title="Ohm's Law & Power Solver"
        description="Enter any two values and the other two are solved. Engineering prefixes work: 4.7k, 250m, 10u, 1M."
      >
        {/* Password-manager extensions (e.g. Proton Pass) inject data-* attributes on input groups before hydration. */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2" suppressHydrationWarning>
          {FIELDS.map((f) => (
            <EngInput
              key={f.key}
              id={`ohm-${f.key}`}
              label={f.label}
              unit={f.unit}
              placeholder={f.placeholder}
              value={values[f.key]}
              highlighted={filled.includes(f.key)}
              onChange={(val) => setValues((prev) => ({ ...prev, [f.key]: val }))}
            />
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground" aria-live="polite">
            {invalid.length > 0 ? (
              <span className="text-destructive">
                {invalid.map((f) => f.label).join(' and ')} must be a number greater than zero, e.g. 12, 250m or 4.7k.
              </span>
            ) : (
              <>
                {filled.length < 2 && `Enter ${2 - filled.length} more value${filled.length === 1 ? '' : 's'}.`}
                {filled.length === 2 && 'Solved.'}
                {filled.length > 2 && 'Too many values. Clear one so exactly two remain.'}
              </>
            )}
          </p>
          <Button variant="outline" size="sm" onClick={() => setValues({ V: '', I: '', R: '', P: '' })}>
            <RotateCcw aria-hidden="true" />
            Clear
          </Button>
        </div>
      </Panel>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {FIELDS.map((f) => (
          <Readout
            key={f.key}
            label={f.label}
            value={result ? formatEng(result[f.key], f.unit) : '—'}
            emphasis={Boolean(result) && !filled.includes(f.key)}
          />
        ))}
      </div>

      <Panel
        title="Ohm's Law Wheel: all 12 formulas"
        description="Each quantity can be found from any two of the others. E (voltage) is also written V."
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {FORMULA_GROUPS.map((group) => (
            <section key={group.key} aria-labelledby={`formula-${group.key}`} className="flex flex-col gap-2">
              <h3 id={`formula-${group.key}`} className="text-sm font-medium text-foreground">
                {group.title}
              </h3>
              <ul className="flex flex-col gap-2">
                {group.formulas.map((f) => (
                  <li key={f.expr} className="flex flex-col gap-1">
                    <Formula>{f.expr}</Formula>
                    <span className="text-xs text-muted-foreground">{f.when}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </Panel>

      <Panel
        title="Ohm's Law worked problems"
        description="One practice problem for each formula on the wheel. Try it first, then open the solution to check your steps."
      >
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
          {OHMS_PRACTICE.map((ex) => (
            <WorkedExampleCard key={ex.formula} example={ex} label={ex.formula} />
          ))}
        </div>
      </Panel>
    </div>
  )
}
