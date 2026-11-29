'use client'

import { useState } from 'react'
import { Search } from 'lucide-react'
import { CONDUCTOR_SIZES, COPPER_AMPACITY, SMALL_CONDUCTOR_OCP } from '@/lib/cec'
import { Panel } from './primitives'
import { NecArticleGuide } from './nec-article-guide'
import { NecTableGuide } from './nec-table-guide'

const RULES = [
  { article: 'Article 100', rule: 'Definitions', summary: 'Defines terms such as continuous load (3 hours or more), branch circuit, feeder, service and bonding jumper.' },
  { article: 'Article 110', rule: '110.14(C)', summary: 'Terminations: circuits of 100 A or less, or 14–1 AWG, use the 60 °C column unless the equipment is marked for 75 °C.' },
  { article: 'Article 110', rule: '110.26', summary: 'Working space in front of equipment: at least 30 in wide, 3 ft deep for 0–150 V to ground, and 6½ ft of headroom.' },
  { article: 'Article 210', rule: '210.8(A)', summary: 'Dwelling GFCI protection: bathrooms, garages, outdoors, basements, crawl spaces, kitchens, laundry areas and within 6 ft of a sink, tub or shower.' },
  { article: 'Article 210', rule: '210.11(C)', summary: 'Dwellings need at least two 20 A small-appliance circuits for the kitchen, one 20 A laundry circuit and one 20 A bathroom circuit.' },
  { article: 'Article 210', rule: '210.12', summary: 'AFCI protection for 120 V, 15 and 20 A dwelling circuits supplying kitchens, family, dining and living rooms, bedrooms, closets, hallways, laundry areas and similar rooms.' },
  { article: 'Article 210', rule: '210.19 Info. Note', summary: 'Voltage drop is advisory: 3 % on a branch circuit and 5 % total for feeder plus branch circuit gives reasonable efficiency.' },
  { article: 'Article 210', rule: '210.20(A)', summary: 'Overcurrent device must be at least 125 % of the continuous load plus 100 % of the noncontinuous load, unless listed for 100 % operation.' },
  { article: 'Article 210', rule: '210.52(A)', summary: 'Wall receptacles placed so no point along the floor line is more than 6 ft from a receptacle; any wall 2 ft or wider counts.' },
  { article: 'Article 210', rule: '210.52(C)', summary: 'Kitchen countertops: a receptacle for every wall counter space 12 in or wider, with no point more than 24 in from a receptacle.' },
  { article: 'Article 220', rule: '220.12', summary: 'Dwelling general lighting load is 3 VA per square foot of livable area.' },
  { article: 'Article 220', rule: '220.82', summary: 'Optional dwelling calculation: first 10 kVA of general load at 100 % and the rest at 40 %, plus the largest of heating or A/C.' },
  { article: 'Article 230', rule: '230.79(C)', summary: 'A one-family dwelling service disconnect must be rated at least 100 A, 3-wire.' },
  { article: 'Article 230', rule: '230.85', summary: 'One- and two-family dwellings need an emergency disconnect at a readily accessible outdoor location.' },
  { article: 'Article 240', rule: '240.4(D)', summary: 'Small copper conductors: 14 AWG max 15 A, 12 AWG max 20 A, 10 AWG max 30 A overcurrent protection.' },
  { article: 'Article 250', rule: '250.53(A)(2)', summary: 'A single rod, pipe or plate electrode needs a second electrode unless it measures 25 Ω or less; rods at least 6 ft apart.' },
  { article: 'Article 250', rule: '250.66', summary: 'Size the grounding electrode conductor from the largest service conductor; a rod connection never needs more than 6 AWG copper.' },
  { article: 'Article 250', rule: '250.122', summary: 'Size the equipment grounding conductor from the rating of the overcurrent device protecting the circuit.' },
  { article: 'Article 300', rule: '300.5', summary: 'Minimum burial cover: 24 in for direct-buried cable, 18 in for PVC and 6 in for rigid metal conduit in most locations.' },
  { article: 'Article 314', rule: '314.16', summary: 'Box fill: 2.00 in³ per 14 AWG, 2.25 in³ per 12 AWG and 2.50 in³ per 10 AWG; each device yoke counts as two conductors.' },
  { article: 'Article 334', rule: '334.30', summary: 'NM cable must be secured within 12 in of a box and at intervals of no more than 4½ ft.' },
  { article: 'Article 334', rule: '334.80', summary: 'NM cable ampacity is limited to the 60 °C column, though the 90 °C rating may be used for derating.' },
  { article: 'Article 406', rule: '406.12', summary: 'Tamper-resistant receptacles are required for 15 and 20 A, 125 and 250 V receptacles in dwelling units.' },
  { article: 'Article 625', rule: '625.40', summary: 'Each EV outlet or charger needs its own individual branch circuit with no other outlets.' },
  { article: 'Article 680', rule: '680.22(A)', summary: 'Pool pump receptacles at least 6 ft from the inside wall of the pool, with GFCI protection.' },
]

function AmpacityTable() {
  return (
    <Panel
      title="Copper Ampacity — Table 310.16"
      description="Not more than three current-carrying conductors in a raceway, cable or earth, 30 °C (86 °F) ambient. NM cable is limited to the 60 °C column. Values marked * are limited by 240.4(D)."
    >
      <div className="overflow-x-auto rounded-lg border">
        <table className="w-full text-sm">
          <caption className="sr-only">Copper conductor ampacity by insulation temperature rating, NEC Table 310.16</caption>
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
    ? RULES.filter((r) => `${r.article} ${r.rule} ${r.summary}`.toLowerCase().includes(q))
    : RULES

  return (
    <Panel
      title="Key Rules for Residential Work"
      description="Plain-language summaries of 2023 NEC requirements for study. Always confirm the exact wording and any local amendments in the edition your jurisdiction enforces."
    >
      <div className="relative mb-4">
        <label htmlFor="nec-search" className="sr-only">
          Search rules
        </label>
        <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          id="nec-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search e.g. GFCI, 210.52, box fill"
          className="w-full rounded-lg border bg-background py-2.5 pl-9 pr-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
      </div>
      <ul className="divide-y rounded-lg border">
        {results.map((r) => (
          <li key={r.rule} className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:gap-4">
            <div className="flex shrink-0 items-baseline gap-2 sm:w-44">
              <span className="font-mono text-sm font-semibold text-primary">{r.rule}</span>
              <span className="text-xs text-muted-foreground">{r.article}</span>
            </div>
            <p className="text-sm leading-relaxed">{r.summary}</p>
          </li>
        ))}
        {results.length === 0 && <li className="px-4 py-6 text-center text-sm text-muted-foreground">No matching rules.</li>}
      </ul>
    </Panel>
  )
}

export function NecReference() {
  return (
    <div className="flex flex-col gap-6">
      <NecArticleGuide />
      <RuleFinder />
      <NecTableGuide />
      <AmpacityTable />
    </div>
  )
}
