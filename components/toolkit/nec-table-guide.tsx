'use client'

import { useState } from 'react'
import { Search } from 'lucide-react'
import { Panel } from './primitives'

type TableSummary = {
  table: string
  category: string
  title: string
  purpose: string
  usedWith: string
}

const TABLES: TableSummary[] = [
  { table: '310.16', category: 'Ampacity', title: 'Conductors in raceway, cable or earth', purpose: 'The ampacity table used most. Not more than three current-carrying conductors, 30 °C (86 °F) ambient, with 60, 75 and 90 °C columns for copper and aluminum.', usedWith: '110.14(C), 240.4, 310.15' },
  { table: '310.17', category: 'Ampacity', title: 'Single conductors in free air', purpose: 'Higher ampacities for single insulated conductors with free air around them.', usedWith: '310.15' },
  { table: '310.15(B)(1)', category: 'Correction factors', title: 'Ambient temperature correction', purpose: 'Multiplies the table ampacity down when the surrounding temperature is above 30 °C (86 °F), such as on rooftops or in hot attics.', usedWith: 'Tables 310.16 and 310.17' },
  { table: '310.15(C)(1)', category: 'Correction factors', title: 'More than three current-carrying conductors', purpose: 'Adjustment factors when four or more current-carrying conductors share a raceway or cable, because they heat each other.', usedWith: 'Table 310.16' },
  { table: '310.12', category: 'Ampacity', title: 'Dwelling service and feeder conductors', purpose: 'Lets the service or main feeder of a dwelling be sized at 83 % of the service rating, for 120/240 V single-phase systems.', usedWith: 'Article 230; Table 310.16' },
  { table: '240.6(A)', category: 'Overcurrent', title: 'Standard ampere ratings', purpose: 'Lists the standard fuse and breaker sizes, which you use when rounding up to the next standard size is allowed.', usedWith: '240.4(B)' },
  { table: '250.66', category: 'Grounding & bonding', title: 'Grounding electrode conductor size', purpose: 'Sizes the grounding electrode conductor from the size of the largest ungrounded service conductor.', usedWith: '250.50, 250.64' },
  { table: '250.102(C)(1)', category: 'Grounding & bonding', title: 'Grounded conductor, main and supply-side bonding jumpers', purpose: 'Minimum size of the main bonding jumper, the system bonding jumper and the grounded conductor brought to the service.', usedWith: '250.24, 250.28' },
  { table: '250.122', category: 'Grounding & bonding', title: 'Equipment grounding conductor size', purpose: 'Sizes the equipment grounding conductor from the rating of the overcurrent device ahead of the circuit.', usedWith: '250.118, 250.122(B)' },
  { table: '300.5', category: 'Installation', title: 'Minimum cover requirements', purpose: 'Minimum burial depth for cables and raceways, depending on the wiring method and what is above it, such as driveways or under a building.', usedWith: '300.5(D) protection from damage' },
  { table: '314.16(A)', category: 'Boxes', title: 'Metal boxes', purpose: 'Volume and maximum number of conductors for standard metal box sizes.', usedWith: '314.16(B)' },
  { table: '314.16(B)', category: 'Boxes', title: 'Volume allowance per conductor', purpose: 'Cubic inches each conductor size takes up in a box. Devices count as two conductors, and all equipment grounds together count as one.', usedWith: '314.16(B)(1)–(5)' },
  { table: '220.12', category: 'Load calculation', title: 'General lighting loads by occupancy', purpose: 'Unit load in volt-amperes per square foot for each type of occupancy. Dwellings use 3 VA per square foot.', usedWith: '220.42 demand factors' },
  { table: '220.42', category: 'Load calculation', title: 'Lighting load demand factors', purpose: 'Reduces the general lighting load for dwellings and some other occupancies, because not everything runs at once.', usedWith: '220.12, 220.52' },
  { table: '220.54 / 220.55', category: 'Load calculation', title: 'Dryer and range demand factors', purpose: 'Demand loads for household clothes dryers and for ranges, ovens and cooktops, based on how many units there are.', usedWith: 'Article 220 Part III' },
  { table: '430.248 / 430.250', category: 'Motors', title: 'Full-load current for single- and three-phase motors', purpose: 'Standard full-load currents used to size conductors and short-circuit protection instead of the nameplate current.', usedWith: '430.6(A), 430.22' },
  { table: '430.52', category: 'Motors', title: 'Motor branch-circuit short-circuit protection', purpose: 'Maximum fuse or breaker setting as a percentage of full-load current, by motor type and protective device.', usedWith: 'Tables 430.248 and 430.250' },
  { table: '450.3(B)', category: 'Transformers', title: 'Transformer overcurrent protection, 1000 V and less', purpose: 'Maximum primary and secondary protection as a percentage of the transformer rated current.', usedWith: 'Article 450' },
  { table: 'Ch. 9 Table 1', category: 'Raceways', title: 'Percent of cross-section for conduit fill', purpose: 'Maximum fill: 53 % for one conductor, 31 % for two and 40 % for three or more.', usedWith: 'Chapter 9 Tables 4 and 5' },
  { table: 'Ch. 9 Table 4', category: 'Raceways', title: 'Raceway dimensions and areas', purpose: 'Internal diameter and usable area of each raceway type and trade size.', usedWith: 'Chapter 9 Tables 1 and 5' },
  { table: 'Ch. 9 Table 5', category: 'Raceways', title: 'Insulated conductor dimensions', purpose: 'Approximate diameter and area of conductors by insulation type and size, for mixed-size fill calculations.', usedWith: 'Chapter 9 Tables 1 and 4' },
  { table: 'Ch. 9 Table 8', category: 'Conductors', title: 'Conductor properties', purpose: 'Area, stranding and DC resistance of conductors. Used for voltage drop calculations.', usedWith: '210.19 informational note' },
  { table: 'Ch. 9 Table 9', category: 'Conductors', title: 'AC resistance and reactance', purpose: 'Effective AC impedance of conductors in different raceways, for more accurate voltage drop on larger circuits.', usedWith: 'Chapter 9 Table 8' },
  { table: 'Annex C', category: 'Raceways', title: 'Conduit and tubing fill tables', purpose: 'Quick lookup for how many conductors of one size and type fit in each raceway size.', usedWith: 'Chapter 9 Table 1' },
]

const CATEGORIES = ['All', ...Array.from(new Set(TABLES.map((t) => t.category)))]

export function NecTableGuide() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const q = query.trim().toLowerCase()
  const results = TABLES.filter(
    (t) =>
      (category === 'All' || t.category === category) &&
      (!q || `${t.table} ${t.title} ${t.purpose} ${t.usedWith}`.toLowerCase().includes(q)),
  )

  return (
    <Panel
      title="NEC Table Guide"
      description="What each commonly used table is for, in plain language. Values are not reproduced. Look them up in the NEC edition your jurisdiction has adopted, because table numbers shift between editions."
    >
      <div className="mb-4 flex flex-col gap-3">
        <div className="relative">
          <label htmlFor="nec-table-search" className="sr-only">
            Search tables
          </label>
          <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            id="nec-table-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search e.g. box fill, grounding, motor"
            className="w-full rounded-lg border bg-background py-2.5 pl-9 pr-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                category === c ? 'border-primary bg-primary text-primary-foreground' : 'bg-background text-muted-foreground hover:text-foreground'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
      <ul className="divide-y rounded-lg border">
        {results.map((t) => (
          <li key={t.table} className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:gap-4">
            <div className="flex shrink-0 flex-col sm:w-44">
              <span className="font-mono text-sm font-semibold text-primary">
                {t.table.startsWith('Ch.') || t.table.startsWith('Annex') ? t.table : `Table ${t.table}`}
              </span>
              <span className="text-xs text-muted-foreground">{t.category}</span>
            </div>
            <div className="flex flex-col gap-1">
              <p className="text-sm font-medium">{t.title}</p>
              <p className="text-sm leading-relaxed text-muted-foreground">{t.purpose}</p>
              <p className="text-xs text-muted-foreground">
                <span className="font-medium text-foreground">Used with:</span> {t.usedWith}
              </p>
            </div>
          </li>
        ))}
        {results.length === 0 && <li className="px-4 py-6 text-center text-sm text-muted-foreground">No matching tables.</li>}
      </ul>
    </Panel>
  )
}
