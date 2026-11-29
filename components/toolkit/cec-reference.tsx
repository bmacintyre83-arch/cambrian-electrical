'use client'

import { useState } from 'react'
import { Search } from 'lucide-react'
import { CONDUCTOR_SIZES, COPPER_AMPACITY, SMALL_CONDUCTOR_OCP } from '@/lib/cec'
import { Panel } from './primitives'
import { CecTableGuide } from './cec-table-guide'
import { CecSectionGuide } from './cec-section-guide'

const RULES = [
  { section: 'Section 0', rule: 'Definitions', summary: 'Defines terms such as dwelling unit, branch circuit, feeder, service, and bonding.' },
  { section: 'Section 2', rule: '2-100', summary: 'Equipment must be marked with its rating (voltage, current, and frequency where applicable).' },
  { section: 'Section 4', rule: '4-004', summary: 'Conductor ampacity comes from Tables 1 to 4, adjusted for ambient temperature and the number of conductors.' },
  { section: 'Section 4', rule: '4-006', summary: 'Use the termination temperature rating, usually 75 °C, unless the equipment is marked otherwise.' },
  { section: 'Section 6', rule: '6-112', summary: 'Service head, mast, and supply conductor attachment height and clearance requirements.' },
  { section: 'Section 8', rule: '8-102', summary: 'Voltage drop: 3 % maximum in a feeder or branch circuit, 5 % total from the supply side of the service to the point of use.' },
  { section: 'Section 8', rule: '8-104', summary: 'A continuous load must not exceed 80 % of the overcurrent device rating unless the device is marked for 100 %.' },
  { section: 'Section 8', rule: '8-110', summary: 'Living area: 100 % of the ground floor and upper floors plus 75 % of a basement taller than 1.8 m.' },
  { section: 'Section 8', rule: '8-200', summary: 'Single dwelling calculated load: 5000 W for the first 90 m², plus 1000 W per additional 90 m², plus heating, A/C, range, and other loads.' },
  { section: 'Section 8', rule: '8-200(1)(b)', summary: 'Minimum service ampacity: 100 A when the area above grade is 80 m² or more, 60 A when it is less.' },
  { section: 'Section 10', rule: '10-114', summary: 'Grounding and bonding conductors must be continuous and of adequate size (see Tables 16 and 17).' },
  { section: 'Section 12', rule: '12-3034', summary: 'Box fill: the number of conductors is limited by box volume using Table 23; a device takes two conductor spaces.' },
  { section: 'Section 12', rule: '12-510', summary: 'NMD90 cable must be supported within 300 mm of a box and at intervals of no more than 1.5 m.' },
  { section: 'Section 14', rule: '14-104(2)', summary: 'Small copper conductors: 14 AWG max 15 A, 12 AWG max 20 A, 10 AWG max 30 A overcurrent protection.' },
  { section: 'Section 26', rule: '26-656', summary: 'AFCI protection is required on 125 V, 20 A or smaller branch circuits supplying receptacles in dwelling units, with listed exceptions.' },
  { section: 'Section 26', rule: '26-700', summary: 'GFCI protection is required for receptacles within 1.5 m of a sink, bathtub, or shower, and for outdoor receptacles.' },
  { section: 'Section 26', rule: '26-722', summary: 'Wall receptacles are spaced so that no point along the floor line is more than 1.8 m from a receptacle.' },
  { section: 'Section 26', rule: '26-724', summary: 'Kitchen counter receptacles: no point along the counter wall more than 900 mm from a receptacle; T-slot 20 A receptacles.' },
  { section: 'Section 26', rule: '26-710', summary: 'Receptacles must not be installed face-up in countertops or work surfaces.' },
  { section: 'Section 30', rule: '30-200', summary: 'Luminaire installation, including outlet boxes and support for luminaires.' },
  { section: 'Section 32', rule: '32-110', summary: 'Smoke alarms in dwelling units must be permanently connected to a lighting or mixed-load branch circuit.' },
  { section: 'Section 62', rule: '62-118', summary: 'Dwelling electric heating demand: first 10 kW at 100 %, the remainder at 75 %.' },
  { section: 'Section 86', rule: '86-300', summary: 'EV supply equipment requires a separate branch circuit; an EVEMS may be used to manage the load.' },
]

function AmpacityTable() {
  return (
    <Panel
      title="Copper Ampacity — Table 2"
      description="Not more than three conductors in a raceway or cable, 30 °C ambient. NMD90 cable is rated at the 60 °C column. Values marked * are limited by Rule 14-104(2)."
    >
      <div className="overflow-x-auto rounded-lg border">
        <table className="w-full text-sm">
          <caption className="sr-only">Copper conductor ampacity by insulation temperature rating</caption>
          <thead className="bg-muted/60 text-left text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th scope="col" className="px-4 py-2 font-medium">Size</th>
              <th scope="col" className="px-4 py-2 text-right font-medium">60 °C</th>
              <th scope="col" className="px-4 py-2 text-right font-medium">75 °C</th>
              <th scope="col" className="px-4 py-2 text-right font-medium">90 °C</th>
              <th scope="col" className="px-4 py-2 text-right font-medium">Max OCP</th>
            </tr>
          </thead>
          <tbody className="divide-y font-mono tabular-nums">
            {CONDUCTOR_SIZES.map((s) => {
              const a = COPPER_AMPACITY[s]
              const ocp = SMALL_CONDUCTOR_OCP[s]
              return (
                <tr key={s}>
                  <th scope="row" className="px-4 py-2 text-left font-sans font-medium">{`${s} AWG`}</th>
                  <td className="px-4 py-2 text-right">{a.c60}</td>
                  <td className="px-4 py-2 text-right">{a.c75}</td>
                  <td className="px-4 py-2 text-right">{a.c90}</td>
                  <td className="px-4 py-2 text-right">{ocp ? `${ocp} A*` : '—'}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </Panel>
  )
}

function RuleFinder() {
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()
  const results = q
    ? RULES.filter((r) => `${r.section} ${r.rule} ${r.summary}`.toLowerCase().includes(q))
    : RULES

  return (
    <Panel
      title="Key Rules for Residential Work"
      description="Plain-language summaries for study. Always confirm the exact wording and any provincial amendments in the current CEC Part I."
    >
      <div className="relative mb-4">
        <label htmlFor="cec-search" className="sr-only">
          Search rules
        </label>
        <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          id="cec-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search e.g. GFCI, 8-200, box fill"
          className="w-full rounded-lg border bg-background py-2.5 pl-9 pr-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
      </div>
      <ul className="divide-y rounded-lg border">
        {results.map((r) => (
          <li key={r.rule} className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:gap-4">
            <div className="flex shrink-0 items-baseline gap-2 sm:w-44">
              <span className="font-mono text-sm font-semibold text-primary">{r.rule}</span>
              <span className="text-xs text-muted-foreground">{r.section}</span>
            </div>
            <p className="text-sm leading-relaxed">{r.summary}</p>
          </li>
        ))}
        {results.length === 0 && <li className="px-4 py-6 text-center text-sm text-muted-foreground">No matching rules.</li>}
      </ul>
    </Panel>
  )
}

export function CecReference() {
  return (
    <div className="flex flex-col gap-6">
      <CecSectionGuide />
      <RuleFinder />
      <CecTableGuide />
      <AmpacityTable />
    </div>
  )
}
