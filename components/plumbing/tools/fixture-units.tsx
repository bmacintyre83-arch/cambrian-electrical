'use client'

import { useState } from 'react'
import { Minus, Plus, RotateCcw } from 'lucide-react'
import { Panel, Readout } from '@/components/toolkit/primitives'
import { formatNumber, parseNumber } from '@/lib/plumbing/format'
import { DataTable, Note } from '../ui'

const FIXTURES = [
  { id: 'wc', name: 'Water closet (1.6 gpf, tank)', dfu: '3' },
  { id: 'lav', name: 'Lavatory', dfu: '1' },
  { id: 'tub', name: 'Bathtub or tub/shower', dfu: '2' },
  { id: 'shower', name: 'Shower', dfu: '2' },
  { id: 'kitchen', name: 'Kitchen sink', dfu: '2' },
  { id: 'dish', name: 'Dishwasher', dfu: '2' },
  { id: 'washer', name: 'Clothes washer standpipe', dfu: '2' },
  { id: 'laundry', name: 'Laundry tray', dfu: '2' },
  { id: 'floor', name: 'Floor drain', dfu: '2' },
  { id: 'bar', name: 'Bar sink', dfu: '2' },
]

const BRANCH_LIMITS = [
  { size: '1 1/2"', max: 3 },
  { size: '2"', max: 6 },
  { size: '2 1/2"', max: 12 },
  { size: '3"', max: 20 },
  { size: '4"', max: 160 },
  { size: '5"', max: 360 },
  { size: '6"', max: 620 },
]

export function FixtureUnits() {
  const [counts, setCounts] = useState<Record<string, number>>({})
  const [values, setValues] = useState<Record<string, string>>(() => Object.fromEntries(FIXTURES.map((f) => [f.id, f.dfu])))

  const total = FIXTURES.reduce((sum, f) => {
    const dfu = parseNumber(values[f.id])
    return sum + (Number.isFinite(dfu) ? dfu * (counts[f.id] ?? 0) : 0)
  }, 0)
  const fixtures = Object.values(counts).reduce((a, b) => a + b, 0)
  const smallest = BRANCH_LIMITS.find((b) => total <= b.max)

  const change = (id: string, by: number) => setCounts((c) => ({ ...c, [id]: Math.max(0, (c[id] ?? 0) + by) }))

  return (
    <div className="flex flex-col gap-6">
      <Panel title="Fixtures on this branch" description="Values are common IPC drainage fixture unit ratings for private use. Edit any rating to match your code table.">
        <ul className="flex flex-col divide-y rounded-lg border">
          {FIXTURES.map((f) => {
            const count = counts[f.id] ?? 0
            return (
              <li key={f.id} className="flex flex-wrap items-center gap-3 px-3 py-2.5">
                <span className="min-w-0 basis-full text-sm font-medium sm:flex-1 sm:basis-auto">{f.name}</span>
                <label className="flex items-center gap-2 text-xs text-muted-foreground max-sm:mr-auto">
                  <span>DFU</span>
                  <input
                    inputMode="decimal"
                    value={values[f.id]}
                    onChange={(e) => setValues((v) => ({ ...v, [f.id]: e.target.value }))}
                    aria-label={`${f.name} fixture unit rating`}
                    className="w-14 rounded-md border bg-background px-2 py-1.5 text-center font-mono text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </label>
                <div className="flex items-center gap-1" role="group" aria-label={`${f.name} count`}>
                  <button
                    type="button"
                    onClick={() => change(f.id, -1)}
                    disabled={count === 0}
                    className="flex size-9 items-center justify-center rounded-md border text-muted-foreground hover:bg-muted disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <Minus aria-hidden="true" className="size-4" />
                    <span className="sr-only">{`Remove one ${f.name}`}</span>
                  </button>
                  <output aria-live="polite" className="w-8 text-center font-mono text-sm tabular-nums">
                    {count}
                  </output>
                  <button
                    type="button"
                    onClick={() => change(f.id, 1)}
                    className="flex size-9 items-center justify-center rounded-md border text-primary hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <Plus aria-hidden="true" className="size-4" />
                    <span className="sr-only">{`Add one ${f.name}`}</span>
                  </button>
                </div>
              </li>
            )
          })}
        </ul>
        <button
          type="button"
          onClick={() => setCounts({})}
          className="mt-3 inline-flex items-center gap-2 rounded-md px-2 py-1.5 text-sm font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <RotateCcw aria-hidden="true" className="size-4" />
          Clear counts
        </button>
      </Panel>

      <div className="grid gap-3 sm:grid-cols-3">
        <Readout label="Fixtures" value={String(fixtures)} />
        <Readout label="Total DFU" value={formatNumber(total, 1)} emphasis />
        <Readout label="Smallest horizontal branch" value={total > 0 && smallest ? smallest.size : '—'} />
      </div>

      <Panel
        title="Horizontal fixture branch capacity"
        description="Maximum DFU on a horizontal fixture branch, from IPC Table 710.1(2). Not for building drains or stacks."
      >
        <DataTable caption="Horizontal fixture branch capacity" head={['Pipe size', 'Max DFU']} rows={BRANCH_LIMITS.map((b) => [b.size, String(b.max)])} />
        <div className="mt-4">
          <Note>
            {
              'Codes also limit how many water closets a branch can take: a 3" branch is usually limited to two, and no water closet discharges into a pipe under 3". Canadian codes use hydraulic loads with different values, so always size from the table in your own code.'
            }
          </Note>
        </div>
      </Panel>
    </div>
  )
}
