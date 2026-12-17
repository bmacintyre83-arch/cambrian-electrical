'use client'

import { useMemo, useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { Panel } from '@/components/toolkit/primitives'
import { DataTable, Note, SelectField } from '../ui'

const SIZES = ['1/2 in', '3/4 in', '1 in', '1 1/4 in', '1 1/2 in', '2 in'] as const

const CAPACITY: { length: number; cfh: number[] }[] = [
  { length: 10, cfh: [172, 360, 678, 1390, 2090, 4020] },
  { length: 20, cfh: [118, 247, 466, 957, 1430, 2760] },
  { length: 30, cfh: [95, 199, 374, 768, 1150, 2220] },
  { length: 40, cfh: [81, 170, 320, 657, 985, 1900] },
  { length: 50, cfh: [72, 151, 284, 583, 873, 1680] },
  { length: 60, cfh: [65, 137, 257, 528, 791, 1520] },
  { length: 80, cfh: [56, 117, 220, 452, 677, 1300] },
  { length: 100, cfh: [50, 104, 195, 400, 600, 1160] },
]

const PRESETS = [
  { label: 'Furnace', btu: 80000 },
  { label: 'Water heater', btu: 40000 },
  { label: 'Range', btu: 65000 },
  { label: 'Dryer', btu: 22000 },
  { label: 'Fireplace', btu: 30000 },
  { label: 'BBQ', btu: 50000 },
]

type Appliance = { id: number; label: string; btu: string }

const HEATING_VALUE = 1000

export function GasSizing() {
  const [items, setItems] = useState<Appliance[]>([
    { id: 1, label: 'Furnace', btu: '80000' },
    { id: 2, label: 'Water heater', btu: '40000' },
  ])
  const [length, setLength] = useState('40')

  const totalBtu = items.reduce((sum, i) => sum + (Number.parseFloat(i.btu) > 0 ? Number.parseFloat(i.btu) : 0), 0)
  const cfh = totalBtu / HEATING_VALUE

  const result = useMemo(() => {
    const row = CAPACITY.find((r) => r.length >= Number(length)) ?? CAPACITY[CAPACITY.length - 1]
    const index = row.cfh.findIndex((c) => c >= cfh)
    return { row, index }
  }, [cfh, length])

  const addItem = (label: string, btu: number) =>
    setItems((prev) => [...prev, { id: Math.max(0, ...prev.map((p) => p.id)) + 1, label, btu: String(btu) }])

  return (
    <div className="flex flex-col gap-6">
      <Panel
        title="Gas pipe sizing"
        description="Natural gas, Schedule 40 steel, under 2 psi, 0.5 in w.c. pressure drop, longest-length method."
      >
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Appliances</span>
            <ul className="flex flex-col gap-2">
              {items.map((item) => (
                <li key={item.id} className="flex items-center gap-2">
                  <label className="sr-only" htmlFor={`gas-name-${item.id}`}>
                    Appliance name
                  </label>
                  <input
                    id={`gas-name-${item.id}`}
                    value={item.label}
                    onChange={(e) => setItems((prev) => prev.map((p) => (p.id === item.id ? { ...p, label: e.target.value } : p)))}
                    className="h-[2.625rem] min-w-0 flex-1 rounded-lg border bg-background px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                  <label className="sr-only" htmlFor={`gas-btu-${item.id}`}>
                    {`${item.label} input in BTU per hour`}
                  </label>
                  <div className="flex h-[2.625rem] w-36 items-center rounded-lg border bg-background pr-3 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
                    <input
                      id={`gas-btu-${item.id}`}
                      inputMode="numeric"
                      value={item.btu}
                      onChange={(e) =>
                        setItems((prev) => prev.map((p) => (p.id === item.id ? { ...p, btu: e.target.value.replace(/[^\d.]/g, '') } : p)))
                      }
                      className="h-full min-w-0 flex-1 bg-transparent px-3 font-mono text-sm outline-none"
                    />
                    <span className="font-mono text-xs text-muted-foreground">BTU/h</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setItems((prev) => prev.filter((p) => p.id !== item.id))}
                    aria-label={`Remove ${item.label}`}
                    className="flex size-[2.625rem] shrink-0 items-center justify-center rounded-lg border text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <Trash2 className="size-4" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => addItem(p.label, p.btu)}
                  className="flex min-h-9 items-center gap-1 rounded-md border px-3 text-sm text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Plus className="size-3.5" aria-hidden="true" />
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="max-w-xs">
            <SelectField
              id="gas-length"
              label="Longest run from meter"
              value={length}
              onChange={setLength}
              options={CAPACITY.map((r) => ({ value: String(r.length), label: `Up to ${r.length} ft` }))}
            />
          </div>

          <div className="grid gap-3 rounded-lg border bg-muted/40 p-4 sm:grid-cols-3" aria-live="polite">
            <div className="flex flex-col gap-1">
              <span className="text-xs uppercase tracking-wider text-muted-foreground">Total load</span>
              <span className="font-mono text-lg tabular-nums">{`${totalBtu.toLocaleString()} BTU/h`}</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs uppercase tracking-wider text-muted-foreground">Gas flow</span>
              <span className="font-mono text-lg tabular-nums">{`${Math.round(cfh)} CFH`}</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs uppercase tracking-wider text-muted-foreground">Main size</span>
              <span className="font-mono text-lg font-semibold tabular-nums text-primary">
                {totalBtu === 0 ? 'Add a load' : result.index === -1 ? 'Over 2 in' : SIZES[result.index]}
              </span>
            </div>
          </div>
          {result.index === -1 && totalBtu > 0 && (
            <Note tone="warn">{'This load needs a larger pipe or a higher-pressure system. Size it with your full code table or an engineer.'}</Note>
          )}
        </div>
      </Panel>

      <Panel title="Capacity table" description="Cubic feet per hour of natural gas (about 1,000 BTU per cubic foot).">
        <DataTable
          caption="Schedule 40 steel natural gas capacity in cubic feet per hour"
          head={['Length', ...SIZES]}
          rows={CAPACITY.map((r) => [`${r.length} ft`, ...r.cfh.map((c) => c.toLocaleString())])}
        />
      </Panel>

      <Note tone="warn">
        {'Study and estimating aid only. Gas work requires a gas fitter licence. Size with the table in your adopted code (CSA B149.1 in Canada, IFGC or NFPA 54 in the US), size each branch from the same longest length, and pressure-test before lighting.'}
      </Note>
    </div>
  )
}
