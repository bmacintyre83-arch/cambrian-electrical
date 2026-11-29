'use client'

import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { cn } from '@/lib/utils'
import * as S from './symbols'
import type { SymbolComponent } from './symbols'

type Entry = {
  name: string
  symbol: SymbolComponent
  category: Category
  use: string
  note?: string
}

const CATEGORIES = ['All', 'Sources', 'Passive', 'Switching & Protection', 'Loads & Meters', 'Semiconductors', 'Wiring', 'Control'] as const
type Category = Exclude<(typeof CATEGORIES)[number], 'All'>

const ENTRIES: Entry[] = [
  { name: 'Battery / DC source', symbol: S.BatterySymbol, category: 'Sources', use: 'Multi-cell DC source. The long plate is positive (+).', note: 'A single long and short plate pair is one cell.' },
  { name: 'AC source', symbol: S.AcSourceSymbol, category: 'Sources', use: 'Alternating voltage source, such as a generator or the supply.' },
  { name: 'Resistor (ANSI)', symbol: S.ResistorSymbol, category: 'Passive', use: 'Fixed resistance. Opposes current and turns energy into heat.', note: 'Zig-zag style used in the course textbook.' },
  { name: 'Resistor (IEC)', symbol: S.ResistorIecSymbol, category: 'Passive', use: 'The same fixed resistor, drawn to IEC 60617.', note: 'Common on European and many CAD drawings.' },
  { name: 'Variable resistor', symbol: S.VariableResistorSymbol, category: 'Passive', use: 'Adjustable resistance, such as a rheostat or trimmer.' },
  { name: 'Capacitor', symbol: S.CapacitorSymbol, category: 'Passive', use: 'Stores energy in an electric field. Blocks DC and passes AC.' },
  { name: 'Polarized capacitor', symbol: S.PolarizedCapacitorSymbol, category: 'Passive', use: 'Electrolytic capacitor. The (+) lead must go to the higher potential.' },
  { name: 'Inductor / coil', symbol: S.InductorSymbol, category: 'Passive', use: 'Stores energy in a magnetic field and opposes changes in current.' },
  { name: 'Transformer (iron core)', symbol: S.TransformerSymbol, category: 'Passive', use: 'Two coupled windings that step AC voltage up or down. The lines between them show the core.' },
  { name: 'Switch (SPST)', symbol: S.SwitchSymbol, category: 'Switching & Protection', use: 'Single-pole single-throw switch, shown open.' },
  { name: 'Push button (N.O.)', symbol: S.PushButtonSymbol, category: 'Switching & Protection', use: 'Momentary contact that closes only while pressed.' },
  { name: 'Fuse', symbol: S.FuseSymbol, category: 'Switching & Protection', use: 'Overcurrent protection. The element melts and opens the circuit.' },
  { name: 'Circuit breaker', symbol: S.BreakerSymbol, category: 'Switching & Protection', use: 'Resettable overcurrent protection device.' },
  { name: 'Lamp', symbol: S.LampSymbol, category: 'Loads & Meters', use: 'Incandescent lamp or indicator light.' },
  { name: 'Motor', symbol: S.MotorSymbol, category: 'Loads & Meters', use: 'Electric motor. A circle with the letter M.' },
  { name: 'Voltmeter', symbol: S.VoltmeterSymbol, category: 'Loads & Meters', use: 'Measures potential difference. Connect it in parallel with the part.' },
  { name: 'Ammeter', symbol: S.AmmeterSymbol, category: 'Loads & Meters', use: 'Measures current. Connect it in series with the circuit.' },
  { name: 'Ohmmeter', symbol: S.OhmmeterSymbol, category: 'Loads & Meters', use: 'Measures resistance. Use it only on a de-energized circuit.' },
  { name: 'Diode', symbol: S.DiodeSymbol, category: 'Semiconductors', use: 'Conducts in one direction only, from anode to cathode (the bar).' },
  { name: 'LED', symbol: S.LedSymbol, category: 'Semiconductors', use: 'Light-emitting diode. The arrows show light leaving the part.' },
  { name: 'Duplex receptacle', symbol: S.ReceptacleSymbol, category: 'Wiring', use: 'Standard duplex receptacle on residential floor plans.' },
  { name: 'Junction (connected)', symbol: S.JunctionSymbol, category: 'Wiring', use: 'A solid dot means the conductors are joined.' },
  { name: 'Crossover (not connected)', symbol: S.CrossoverSymbol, category: 'Wiring', use: 'Wires cross without connecting. Shown with a hop, or plain with no dot.' },
  { name: 'Earth ground', symbol: S.GroundSymbol, category: 'Wiring', use: 'Connection to earth through the grounding electrode system.' },
  { name: 'Chassis ground', symbol: S.ChassisGroundSymbol, category: 'Wiring', use: 'Bonded to the equipment frame or enclosure.' },
  { name: 'Relay / control coil', symbol: S.RelayCoilSymbol, category: 'Control', use: 'Coil of a control relay (CR) on a ladder diagram. Contacts share its tag.' },
  { name: 'Contact, normally open', symbol: S.ContactNoSymbol, category: 'Control', use: 'Closes when its coil is energized.' },
  { name: 'Contact, normally closed', symbol: S.ContactNcSymbol, category: 'Control', use: 'Opens when its coil is energized.' },
]

export function SymbolsReference() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All')

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return ENTRIES.filter(
      (e) =>
        (category === 'All' || e.category === category) &&
        (!q || `${e.name} ${e.use} ${e.note ?? ''} ${e.category}`.toLowerCase().includes(q)),
    )
  }, [query, category])

  return (
    <div className="flex flex-col gap-5">
      <p className="text-sm leading-relaxed text-muted-foreground">
        {
          'Symbols are drawn in the ANSI/IEEE 315 style used in the course textbook, with IEC 60617 versions where they differ. Your instructor or drawing standard always has the final word.'
        }
      </p>

      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <label className="relative flex-1">
          <span className="sr-only">Search symbols</span>
          <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search, e.g. ground, coil, fuse"
            className="w-full rounded-lg border bg-card py-2.5 pr-3 pl-9 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </label>
      </div>

      <div role="group" aria-label="Filter by category" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:px-0">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={category === c}
            onClick={() => setCategory(c)}
            className={cn(
              'shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors',
              category === c ? 'border-primary bg-primary text-primary-foreground' : 'bg-card hover:bg-muted',
            )}
          >
            {c}
          </button>
        ))}
      </div>

      <p className="text-xs text-muted-foreground" aria-live="polite">
        {`${results.length} of ${ENTRIES.length} symbols`}
      </p>

      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {results.map((e) => {
          const Symbol = e.symbol
          return (
            <li key={e.name} className="flex gap-4 rounded-xl border bg-card p-4">
              <div className="flex size-16 shrink-0 items-center justify-center rounded-lg border bg-background text-primary [background-image:radial-gradient(var(--border)_1px,transparent_1px)] [background-size:8px_8px]">
                <Symbol className="size-12" />
              </div>
              <div className="flex min-w-0 flex-col gap-1">
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">{e.category}</span>
                <h3 className="text-sm font-semibold leading-snug">{e.name}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{e.use}</p>
                {e.note && <p className="text-xs leading-relaxed text-muted-foreground/80">{e.note}</p>}
              </div>
            </li>
          )
        })}
      </ul>
      {results.length === 0 && (
        <p className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">No symbols match that search.</p>
      )}
    </div>
  )
}
