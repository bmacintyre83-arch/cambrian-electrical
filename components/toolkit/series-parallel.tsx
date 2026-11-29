'use client'

import { useState } from 'react'
import { Plus, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { formatEng, parseEng } from '@/lib/electrical'
import { EngInput, Formula, Panel, Readout } from './primitives'

type Component = 'resistor' | 'capacitor' | 'inductor'

const META: Record<Component, { label: string; unit: string; symbol: string; seriesAdds: boolean }> = {
  resistor: { label: 'Resistors', unit: 'Ω', symbol: 'R', seriesAdds: true },
  capacitor: { label: 'Capacitors', unit: 'F', symbol: 'C', seriesAdds: false },
  inductor: { label: 'Inductors', unit: 'H', symbol: 'L', seriesAdds: true },
}

let nextId = 3

export function SeriesParallel() {
  const [kind, setKind] = useState<Component>('resistor')
  const [items, setItems] = useState([
    { id: 1, value: '1k' },
    { id: 2, value: '2.2k' },
  ])

  const meta = META[kind]
  const values = items.map((i) => parseEng(i.value)).filter((v): v is number => v !== null && v > 0)
  const sum = values.reduce((a, b) => a + b, 0)
  const reciprocal = values.length ? 1 / values.reduce((a, b) => a + 1 / b, 0) : null
  const series = values.length ? (meta.seriesAdds ? sum : reciprocal) : null
  const parallel = values.length ? (meta.seriesAdds ? reciprocal : sum) : null

  const s = meta.symbol
  return (
    <div className="flex flex-col gap-6">
      <Panel title="Series & Parallel Combinations" description="Add components to find the equivalent series and parallel value.">
        <div role="radiogroup" aria-label="Component type" className="mb-6 inline-flex flex-wrap rounded-lg border bg-muted p-1">
          {(Object.keys(META) as Component[]).map((k) => (
            <button
              key={k}
              type="button"
              role="radio"
              aria-checked={kind === k}
              onClick={() => setKind(k)}
              className={cn(
                'rounded-md px-4 py-1.5 text-sm font-medium transition-colors',
                kind === k ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {META[k].label}
            </button>
          ))}
        </div>

        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {items.map((item, index) => (
            <li key={item.id} className="flex items-end gap-2">
              <div className="flex-1">
                <EngInput
                  id={`sp-${item.id}`}
                  label={`${s}${index + 1}`}
                  unit={meta.unit}
                  value={item.value}
                  onChange={(v) => setItems((prev) => prev.map((p) => (p.id === item.id ? { ...p, value: v } : p)))}
                />
              </div>
              <Button
                variant="ghost"
                size="icon"
                aria-label={`Remove ${s}${index + 1}`}
                disabled={items.length <= 1}
                onClick={() => setItems((prev) => prev.filter((p) => p.id !== item.id))}
                className="mb-0.5"
              >
                <X aria-hidden="true" />
              </Button>
            </li>
          ))}
        </ul>

        <Button variant="outline" size="sm" className="mt-4" onClick={() => setItems((prev) => [...prev, { id: nextId++, value: '' }])}>
          <Plus aria-hidden="true" />
          Add {meta.label.toLowerCase().slice(0, -1)}
        </Button>
      </Panel>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Readout label={`Series ${s}eq`} value={formatEng(series, meta.unit)} emphasis />
        <Readout label={`Parallel ${s}eq`} value={formatEng(parallel, meta.unit)} emphasis />
      </div>

      <Panel title="Rules">
        <div className="flex flex-wrap gap-2">
          {meta.seriesAdds ? (
            <>
              <Formula>{`${s}series = ${s}1 + ${s}2 + … + ${s}n`}</Formula>
              <Formula>{`1/${s}parallel = 1/${s}1 + 1/${s}2 + … + 1/${s}n`}</Formula>
            </>
          ) : (
            <>
              <Formula>{`1/${s}series = 1/${s}1 + 1/${s}2 + … + 1/${s}n`}</Formula>
              <Formula>{`${s}parallel = ${s}1 + ${s}2 + … + ${s}n`}</Formula>
            </>
          )}
        </div>
      </Panel>
    </div>
  )
}
