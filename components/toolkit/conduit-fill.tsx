'use client'

import { useId, useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import {
  CONDUCTOR_AREA,
  INSULATION_TYPES,
  METRIC_DESIGNATOR,
  MM2_PER_IN2,
  RACEWAY_AREA,
  RACEWAY_TYPES,
  TRADE_SIZES,
  WIRE_SIZES,
  maxFillPercent,
  wireLabel,
  type InsulationType,
  type LengthUnit,
  type RacewayType,
  type TradeSize,
  type WireSize,
} from '@/lib/conduit'
import { Formula, Panel, Readout } from './primitives'
import { SelectField, Status } from './conduit-ui'

type Row = { key: number; size: WireSize; insulation: InsulationType; qty: string }

const diameter = (area: number) => Math.sqrt((4 * area) / Math.PI)

export function ConduitFill({ unit }: { unit: LengthUnit }) {
  const baseId = useId()
  const [raceway, setRaceway] = useState<RacewayType>('emt')
  const [chosen, setChosen] = useState<'auto' | TradeSize>('auto')
  const [nipple, setNipple] = useState(false)
  const [rows, setRows] = useState<Row[]>([
    { key: 1, size: '12', insulation: 'thhn', qty: '3' },
    { key: 2, size: '12', insulation: 'thhn', qty: '1' },
  ])

  const area = (inches2: number) =>
    unit === 'mm' ? `${(inches2 * MM2_PER_IN2).toFixed(1)} mm²` : `${inches2.toFixed(4)} in²`

  const counted = rows.map((r) => {
    const qty = Math.max(0, Math.floor(Number(r.qty) || 0))
    return { ...r, qty, each: CONDUCTOR_AREA[r.insulation][r.size], total: qty * CONDUCTOR_AREA[r.insulation][r.size] }
  })
  const count = counted.reduce((n, r) => n + r.qty, 0)
  const totalArea = counted.reduce((n, r) => n + r.total, 0)
  const limit = maxFillPercent(count, nipple)
  const requiredArea = totalArea / (limit / 100)

  const smallest = TRADE_SIZES.find((s) => RACEWAY_AREA[raceway][s] >= requiredArea)
  const size = chosen === 'auto' ? smallest : chosen
  const racewayArea = size ? RACEWAY_AREA[raceway][size] : 0
  const fill = racewayArea ? (totalArea / racewayArea) * 100 : 0
  const ok = !!size && fill <= limit

  const used = counted.filter((r) => r.qty > 0)
  const jam =
    count === 3 && used.length > 0 && used.every((r) => r.size === used[0].size && r.insulation === used[0].insulation) && size
      ? diameter(racewayArea) / diameter(used[0].each)
      : null

  function update(key: number, patch: Partial<Row>) {
    setRows((prev) => prev.map((r) => (r.key === key ? { ...r, ...patch } : r)))
  }

  return (
    <Panel
      title="Conduit Fill — CEC Table 8 / NEC Ch. 9"
      description="Add every conductor, including the bonding conductor. Areas are for building wire with insulation; the fill limit depends on how many conductors are in the raceway."
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <SelectField
          id={`${baseId}-type`}
          label="Raceway"
          value={raceway}
          onChange={(v) => setRaceway(v as RacewayType)}
          options={RACEWAY_TYPES.map((t) => ({ value: t.id, label: t.label }))}
        />
        <SelectField
          id={`${baseId}-size`}
          label="Trade size"
          value={chosen}
          onChange={(v) => setChosen(v as 'auto' | TradeSize)}
          options={[
            { value: 'auto', label: 'Smallest that fits' },
            ...TRADE_SIZES.map((s) => ({ value: s, label: `${s}" (${METRIC_DESIGNATOR[s]} mm)` })),
          ]}
        />
        <label htmlFor={`${baseId}-nipple`} className="flex cursor-pointer items-center gap-2 self-end pb-2.5 text-sm">
          <input
            id={`${baseId}-nipple`}
            type="checkbox"
            checked={nipple}
            onChange={(e) => setNipple(e.target.checked)}
            className="size-4 accent-primary"
          />
          {'Nipple 600 mm (24 in) or shorter'}
        </label>
      </div>

      <div className="mt-5 overflow-x-auto rounded-lg border">
        <table className="w-full min-w-[36rem] text-sm">
          <caption className="sr-only">Conductors in the raceway</caption>
          <thead className="bg-muted/60 text-left text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th scope="col" className="px-3 py-2 font-medium">Size</th>
              <th scope="col" className="px-3 py-2 font-medium">Insulation</th>
              <th scope="col" className="px-3 py-2 font-medium">Qty</th>
              <th scope="col" className="px-3 py-2 text-right font-medium">Each</th>
              <th scope="col" className="px-3 py-2 text-right font-medium">Total</th>
              <th scope="col" className="px-3 py-2"><span className="sr-only">Remove</span></th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {counted.map((r, i) => (
              <tr key={r.key}>
                <td className="px-3 py-2">
                  <label className="sr-only" htmlFor={`${baseId}-r${r.key}-size`}>{`Conductor ${i + 1} size`}</label>
                  <select
                    id={`${baseId}-r${r.key}-size`}
                    value={r.size}
                    onChange={(e) => update(r.key, { size: e.target.value as WireSize })}
                    className="rounded-md border bg-background px-2 py-1.5 text-sm"
                  >
                    {WIRE_SIZES.map((s) => (
                      <option key={s} value={s}>{wireLabel(s)}</option>
                    ))}
                  </select>
                </td>
                <td className="px-3 py-2">
                  <label className="sr-only" htmlFor={`${baseId}-r${r.key}-ins`}>{`Conductor ${i + 1} insulation`}</label>
                  <select
                    id={`${baseId}-r${r.key}-ins`}
                    value={r.insulation}
                    onChange={(e) => update(r.key, { insulation: e.target.value as InsulationType })}
                    className="rounded-md border bg-background px-2 py-1.5 text-sm"
                  >
                    {INSULATION_TYPES.map((t) => (
                      <option key={t.id} value={t.id}>{t.label}</option>
                    ))}
                  </select>
                </td>
                <td className="px-3 py-2">
                  <label className="sr-only" htmlFor={`${baseId}-r${r.key}-qty`}>{`Conductor ${i + 1} quantity`}</label>
                  <input
                    id={`${baseId}-r${r.key}-qty`}
                    inputMode="numeric"
                    value={rows[i].qty}
                    onChange={(e) => update(r.key, { qty: e.target.value })}
                    className="w-16 rounded-md border bg-background px-2 py-1.5 font-mono text-sm"
                  />
                </td>
                <td className="px-3 py-2 text-right font-mono tabular-nums text-muted-foreground">{area(r.each)}</td>
                <td className="px-3 py-2 text-right font-mono tabular-nums">{area(r.total)}</td>
                <td className="px-3 py-2 text-right">
                  <button
                    type="button"
                    onClick={() => setRows((prev) => prev.filter((p) => p.key !== r.key))}
                    disabled={rows.length === 1}
                    aria-label={`Remove conductor ${i + 1}`}
                    className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-destructive disabled:opacity-40"
                  >
                    <Trash2 aria-hidden="true" className="size-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button
        type="button"
        onClick={() =>
          setRows((prev) => [...prev, { key: Math.max(0, ...prev.map((p) => p.key)) + 1, size: '12', insulation: 'thhn', qty: '1' }])
        }
        className="mt-3 inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm font-medium hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Plus aria-hidden="true" className="size-4" />
        Add conductor
      </button>

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <Readout label="Conductors" value={`${count}`} />
        <Readout label="Conductor area" value={area(totalArea)} />
        <Readout label="Fill limit" value={`${limit} %`} />
        <Readout label="Min. raceway area" value={area(requiredArea)} />
        <Readout
          label={size ? `Fill in ${size}"` : 'Fill'}
          value={size ? `${fill.toFixed(1)} %` : '> 4"'}
          emphasis
        />
      </div>
      {count > 0 && (
        <Status ok={ok}>
          {!size
            ? 'Exceeds a 4" raceway — split the conductors into parallel runs.'
            : ok
              ? `OK — ${size}" (${METRIC_DESIGNATOR[size]} mm) ${RACEWAY_TYPES.find((t) => t.id === raceway)?.label} is ${fill.toFixed(1)} % full (limit ${limit} %).${chosen === 'auto' ? '' : smallest && smallest !== size ? ` Smallest that fits: ${smallest}".` : ''}`
              : `Overfilled — ${fill.toFixed(1)} % exceeds ${limit} %. ${smallest ? `Use at least ${smallest}" (${METRIC_DESIGNATOR[smallest]} mm).` : ''}`}
        </Status>
      )}
      {jam !== null && jam >= 2.8 && jam <= 3.2 && (
        <Status ok={false}>
          {`Jam ratio ${jam.toFixed(2)} — three conductors can wedge side-by-side during the pull when the raceway ID is 2.8 to 3.2 times the conductor OD. Go up a size or pull with care.`}
        </Status>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        <Formula>{'Fill % = Σ conductor area ÷ raceway area × 100'}</Formula>
        <Formula>{'1 wire 53 % · 2 wires 31 % · 3+ wires 40 %'}</Formula>
        <Formula>{'Jam ratio = raceway ID ÷ conductor OD'}</Formula>
      </div>
    </Panel>
  )
}
