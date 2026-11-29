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
  { table: 'Table 1', category: 'Ampacity', title: 'Copper, single conductors in free air', purpose: 'Allowable current for individual copper conductors with space around them for heat to escape, such as open wiring or spaced conductors.', usedWith: 'Rule 4-004; Tables 5A–5D for corrections' },
  { table: 'Table 2', category: 'Ampacity', title: 'Copper, up to three conductors in raceway or cable', purpose: 'The table used most in residential and commercial work. Gives ampacity by insulation temperature column (60, 75, 90 °C) for copper in conduit or cable.', usedWith: 'Rules 4-004, 4-006, 14-104' },
  { table: 'Table 3', category: 'Ampacity', title: 'Aluminum, single conductors in free air', purpose: 'Same purpose as Table 1, for aluminum conductors. Aluminum carries less current than copper of the same size.', usedWith: 'Rule 4-004' },
  { table: 'Table 4', category: 'Ampacity', title: 'Aluminum, up to three conductors in raceway or cable', purpose: 'Same purpose as Table 2, for aluminum. Common for larger feeders and services.', usedWith: 'Rule 4-004' },
  { table: 'Table 5A', category: 'Correction factors', title: 'Ambient temperature correction', purpose: 'Multiplies the base ampacity down when the surrounding air is hotter than the table assumes (30 °C), for example in attics or near boilers.', usedWith: 'Tables 1–4' },
  { table: 'Table 5B', category: 'Correction factors', title: 'Spacing of single conductors in free air', purpose: 'Adjusts free-air ampacity when single conductors are grouped close together instead of being widely spaced.', usedWith: 'Tables 1 and 3' },
  { table: 'Table 5C', category: 'Correction factors', title: 'More than three conductors in a raceway or cable', purpose: 'Reduces ampacity when four or more current-carrying conductors share a raceway or cable, because they heat each other.', usedWith: 'Tables 2 and 4' },
  { table: 'Table 6 series', category: 'Raceways', title: 'Conductor counts by raceway trade size', purpose: 'Quick lookup for how many conductors of one size and insulation type fit in a given conduit or tubing size.', usedWith: 'Section 12 raceway rules' },
  { table: 'Table 8', category: 'Raceways', title: 'Maximum allowable conduit fill (%)', purpose: 'Sets the maximum percentage of the raceway cross-section conductors may occupy, depending on how many conductors are installed.', usedWith: 'Tables 9 and 10' },
  { table: 'Table 9 series', category: 'Raceways', title: 'Raceway internal cross-sectional areas', purpose: 'Internal area of each raceway type and trade size, used to calculate fill when the conductors are mixed sizes.', usedWith: 'Table 8' },
  { table: 'Table 10', category: 'Raceways', title: 'Conductor dimensions', purpose: 'Diameter and area of conductors by size and insulation type, used with Tables 8 and 9 for fill calculations.', usedWith: 'Tables 8 and 9' },
  { table: 'Table 11', category: 'Conductors', title: 'Conditions of use for flexible cords', purpose: 'Lists cord types and the locations and services each is suitable for, such as hard usage, damp locations, or extra-hard usage.', usedWith: 'Section 4 flexible cord rules' },
  { table: 'Table 12', category: 'Conductors', title: 'Ampacity of flexible cords', purpose: 'Allowable current for flexible cords and equipment wire by size.', usedWith: 'Table 11' },
  { table: 'Table 16', category: 'Grounding & bonding', title: 'Minimum bonding conductor size', purpose: 'Sizes the equipment bonding conductor based on the rating of the overcurrent device protecting the circuit.', usedWith: 'Section 10' },
  { table: 'Table 17', category: 'Grounding & bonding', title: 'Minimum grounding conductor size', purpose: 'Sizes the system grounding conductor based on the size of the largest service conductor.', usedWith: 'Section 10' },
  { table: 'Table 19', category: 'Conductors', title: 'Conditions of use for wires and cables', purpose: 'Identifies which insulation and cable types (for example NMD90, TECK90, RW90) may be used in dry, damp, wet, or buried locations, and their temperature ratings.', usedWith: 'Section 4 and Section 12' },
  { table: 'Table 21', category: 'Installation', title: 'Supporting conductors in vertical raceways', purpose: 'Maximum vertical run before conductors in a raceway must be supported, so their weight does not strain terminations.', usedWith: 'Section 12' },
  { table: 'Table 22', category: 'Boxes', title: 'Space for conductors in boxes', purpose: 'Volume each conductor size takes up inside an outlet or junction box.', usedWith: 'Table 23; Rule 12-3034' },
  { table: 'Table 23', category: 'Boxes', title: 'Number of conductors in boxes', purpose: 'Maximum number of conductors of a given size allowed in standard box sizes. Devices and certain fittings count as extra conductors.', usedWith: 'Rule 12-3034' },
  { table: 'Table 37', category: 'Installation', title: 'Minimum cover for underground wiring', purpose: 'Minimum burial depth for direct-buried cables and raceways, depending on the location and what is above them.', usedWith: 'Section 12 underground rules' },
  { table: 'Table 39', category: 'Clearances', title: 'Overhead conductor clearances', purpose: 'Minimum vertical clearance of overhead supply conductors above roads, driveways, walkways, and buildings.', usedWith: 'Section 6 and Section 12' },
  { table: 'Table 44', category: 'Motors', title: 'Full-load current, three-phase AC motors', purpose: 'Standard full-load current values to use for sizing conductors and protection instead of the nameplate, by horsepower and voltage.', usedWith: 'Section 28' },
  { table: 'Table 45', category: 'Motors', title: 'Full-load current, single-phase AC motors', purpose: 'Same purpose as Table 44, for single-phase motors.', usedWith: 'Section 28' },
  { table: 'Table 29', category: 'Motors', title: 'Motor branch-circuit overcurrent protection', purpose: 'Maximum fuse or breaker rating, as a percentage of motor full-load current, by motor type and starting method.', usedWith: 'Section 28; Tables 44 and 45' },
  { table: 'Table 50', category: 'Transformers', title: 'Transformer overcurrent protection', purpose: 'Maximum primary and secondary protection ratings for transformers as a percentage of rated current.', usedWith: 'Section 26 transformer rules' },
  { table: 'Table D3', category: 'Appendix D', title: 'Voltage drop distance guide', purpose: 'Distance-based lookup for copper conductors that helps check a run against the voltage drop limits in Rule 8-102.', usedWith: 'Rule 8-102' },
]

const CATEGORIES = ['All', ...Array.from(new Set(TABLES.map((t) => t.category)))]

export function CecTableGuide() {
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
      title="CEC Table Guide"
      description="What each commonly used table is for, in plain language. Values are not reproduced. Look them up in your current CSA C22.1 and check provincial amendments, because table numbers can shift between editions."
    >
      <div className="mb-4 flex flex-col gap-3">
        <div className="relative">
          <label htmlFor="cec-table-search" className="sr-only">
            Search tables
          </label>
          <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            id="cec-table-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search e.g. box fill, bonding, motor"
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
              <span className="font-mono text-sm font-semibold text-primary">{t.table}</span>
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
