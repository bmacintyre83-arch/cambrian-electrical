'use client'

import { useState } from 'react'
import { ChevronDown, Search } from 'lucide-react'
import { Panel } from './primitives'

type ArticleSummary = {
  article: string
  group: string
  title: string
  summary: string
  covers: string[]
}

const ARTICLES: ArticleSummary[] = [
  {
    article: '90',
    group: 'Ch. 1 General',
    title: 'Introduction',
    summary: 'States the purpose of the Code, what it does and does not cover, and how mandatory rules, permissive rules and informational notes are written.',
    covers: ['Purpose: practical safeguarding of persons and property', 'Installations covered and not covered', 'Mandatory vs. permissive language', 'Enforcement by the authority having jurisdiction (AHJ)'],
  },
  {
    article: '100',
    group: 'Ch. 1 General',
    title: 'Definitions',
    summary: 'Defines the terms used throughout the Code. Many exam questions hinge on the exact meaning of words like accessible, readily accessible, bonded or continuous load.',
    covers: ['Branch circuit, feeder and service', 'Grounded, grounding and bonding terms', 'Dwelling unit and habitable room', 'Continuous load and ampacity', 'Location terms: dry, damp and wet'],
  },
  {
    article: '110',
    group: 'Ch. 1 General',
    title: 'Requirements for electrical installations',
    summary: 'General rules that apply everywhere: approved and listed equipment, workmanship, terminations, marking and the working space required around equipment.',
    covers: ['Listed and labeled equipment', 'Termination temperature ratings', 'Working space and headroom', 'Field marking of arc-flash hazards', 'Equipment over 1000 V'],
  },
  {
    article: '200',
    group: 'Ch. 2 Wiring & protection',
    title: 'Use and identification of grounded conductors',
    summary: 'How the grounded (neutral) conductor is identified, usually white or gray, and where it may be used.',
    covers: ['White, gray and three white stripes', 'Re-identifying larger conductors', 'Polarity of connections'],
  },
  {
    article: '210',
    group: 'Ch. 2 Wiring & protection',
    title: 'Branch circuits',
    summary: 'Ratings, required circuits and outlet locations for branch circuits. Contains most dwelling receptacle, GFCI and AFCI rules.',
    covers: ['GFCI protection (210.8)', 'Required dwelling circuits (210.11)', 'AFCI protection (210.12)', 'Receptacle outlet spacing (210.52)', 'Lighting outlets (210.70)'],
  },
  {
    article: '215',
    group: 'Ch. 2 Wiring & protection',
    title: 'Feeders',
    summary: 'Minimum size and protection of feeder conductors that run from the service to subpanels.',
    covers: ['Feeder ampacity and sizing', 'Overcurrent protection', 'Ground-fault protection of equipment'],
  },
  {
    article: '220',
    group: 'Ch. 2 Wiring & protection',
    title: 'Branch-circuit, feeder and service load calculations',
    summary: 'How to calculate the load for branch circuits, feeders and services, including the standard and optional methods for dwellings.',
    covers: ['General lighting load per square foot', 'Small-appliance and laundry loads', 'Range and dryer demand factors', 'Optional dwelling calculation (220.82)', 'Existing dwelling calculations'],
  },
  {
    article: '225',
    group: 'Ch. 2 Wiring & protection',
    title: 'Outside branch circuits and feeders',
    summary: 'Overhead and underground circuits between buildings, such as a feeder to a detached garage.',
    covers: ['Clearances for overhead spans', 'Disconnecting means at each building', 'Number of supplies allowed'],
  },
  {
    article: '230',
    group: 'Ch. 2 Wiring & protection',
    title: 'Services',
    summary: 'The utility connection point: service conductors, clearances, the service disconnect and its rating.',
    covers: ['Overhead and underground service conductors', 'Service mast and drop clearances', 'Service disconnect location and count', 'Minimum 100 A for one-family dwellings', 'Outdoor emergency disconnect (230.85)'],
  },
  {
    article: '240',
    group: 'Ch. 2 Wiring & protection',
    title: 'Overcurrent protection',
    summary: 'Fuses and circuit breakers: how to size them, where to put them and the limits on small conductors.',
    covers: ['Conductor protection (240.4)', 'Small conductor limits (240.4(D))', 'Standard ampere ratings (240.6)', 'Location in the circuit', 'Tap rules'],
  },
  {
    article: '250',
    group: 'Ch. 2 Wiring & protection',
    title: 'Grounding and bonding',
    summary: 'Connecting the system to earth and bonding metal parts so faults clear quickly. One of the most tested articles.',
    covers: ['Grounding electrode system', 'Main and system bonding jumpers', 'Grounding electrode conductor sizing (250.66)', 'Equipment grounding conductor sizing (250.122)', 'Bonding of piping and structural steel'],
  },
  {
    article: '300',
    group: 'Ch. 3 Wiring methods',
    title: 'General requirements for wiring methods',
    summary: 'Rules common to all wiring methods: protection from damage, burial depths, sealing and keeping circuit conductors together.',
    covers: ['Protection against physical damage', 'Minimum cover depths (Table 300.5)', 'Conductors of the same circuit together', 'Boxes required at splices'],
  },
  {
    article: '310',
    group: 'Ch. 3 Wiring methods',
    title: 'Conductors for general wiring',
    summary: 'Conductor types, insulation ratings and ampacity tables, plus corrections for temperature and bundling.',
    covers: ['Ampacity Table 310.16', 'Ambient temperature correction', 'Adjustment for more than three conductors', 'Dwelling service conductors (310.12)', 'Conductor insulation types'],
  },
  {
    article: '312 / 314',
    group: 'Ch. 3 Wiring methods',
    title: 'Cabinets, boxes and fittings',
    summary: 'Enclosures for devices and splices, including box fill calculations and support requirements.',
    covers: ['Box fill calculations (314.16)', 'Box support and mounting', 'Covers and canopies', 'Pull and junction box sizing'],
  },
  {
    article: '320–340',
    group: 'Ch. 3 Wiring methods',
    title: 'Cable wiring methods (AC, MC, NM, SE, UF)',
    summary: 'Each cable type has its own article covering where it may be used, how it is supported and its ampacity.',
    covers: ['Armored cable (320) and metal-clad cable (330)', 'Nonmetallic-sheathed cable NM (334)', 'Service-entrance cable (338)', 'Underground feeder cable UF (340)'],
  },
  {
    article: '342–362',
    group: 'Ch. 3 Wiring methods',
    title: 'Raceways (RMC, IMC, EMT, PVC, FMC, LFMC, ENT)',
    summary: 'Conduit and tubing types, each with its own uses permitted, bending limits and support spacing.',
    covers: ['Rigid metal and intermediate metal conduit', 'Electrical metallic tubing (358)', 'Rigid PVC conduit (352)', 'Flexible and liquidtight conduit', 'Maximum 360° of bends between pull points'],
  },
  {
    article: '400–406',
    group: 'Ch. 4 Equipment',
    title: 'Cords, switches and receptacles',
    summary: 'Flexible cords, switches and receptacles, including tamper-resistant and weather-resistant requirements.',
    covers: ['Flexible cord uses and prohibitions', 'Switch ratings and mounting', 'Tamper-resistant receptacles (406.12)', 'Receptacles in damp and wet locations'],
  },
  {
    article: '408',
    group: 'Ch. 4 Equipment',
    title: 'Switchboards and panelboards',
    summary: 'Installation, protection and labeling of panelboards and switchboards.',
    covers: ['Circuit directory and labeling', 'Panelboard overcurrent protection', 'Clearances and wire bending space'],
  },
  {
    article: '410 / 411',
    group: 'Ch. 4 Equipment',
    title: 'Luminaires and low-voltage lighting',
    summary: 'Light fixtures, lampholders and their support, plus clearances in closets and near insulation.',
    covers: ['Luminaire support and boxes', 'Clothes closet clearances', 'Recessed luminaires and insulation', 'Wet and damp locations'],
  },
  {
    article: '422–424',
    group: 'Ch. 4 Equipment',
    title: 'Appliances and fixed space heating',
    summary: 'Branch circuits, disconnects and protection for appliances and electric space heating.',
    covers: ['Appliance disconnecting means', 'Water heater circuits at 125 %', 'Baseboard heater placement', 'Heating equipment controls'],
  },
  {
    article: '430',
    group: 'Ch. 4 Equipment',
    title: 'Motors, motor circuits and controllers',
    summary: 'Sizing conductors, short-circuit protection and overload protection for motors using table full-load currents.',
    covers: ['Full-load current tables (430.247–430.250)', 'Conductors at 125 % of FLC', 'Branch-circuit short-circuit protection (Table 430.52)', 'Overload protection', 'Disconnecting means within sight'],
  },
  {
    article: '440',
    group: 'Ch. 4 Equipment',
    title: 'Air-conditioning and refrigerating equipment',
    summary: 'Circuits for hermetic compressors, sized from the nameplate MCA and MOCP.',
    covers: ['Minimum circuit ampacity (MCA)', 'Maximum overcurrent protection (MOCP)', 'Disconnect location'],
  },
  {
    article: '445 / 450 / 480',
    group: 'Ch. 4 Equipment',
    title: 'Generators, transformers and batteries',
    summary: 'Protection, conductor sizing and installation for generators, transformers and storage batteries.',
    covers: ['Generator conductor sizing', 'Transformer overcurrent protection (Table 450.3)', 'Transformer vaults', 'Battery installations'],
  },
  {
    article: '500–516',
    group: 'Ch. 5 Special occupancies',
    title: 'Hazardous (classified) locations',
    summary: 'Wiring where flammable gases, dusts or fibers may be present, using the Class/Division or Zone systems.',
    covers: ['Class I, II and III locations', 'Divisions and Zones', 'Seals and explosionproof equipment', 'Garages, fuel dispensing and spray booths'],
  },
  {
    article: '517',
    group: 'Ch. 5 Special occupancies',
    title: 'Health care facilities',
    summary: 'Extra redundancy and grounding in hospitals, clinics and patient care spaces.',
    covers: ['Patient care space categories', 'Redundant grounding', 'Essential electrical systems', 'Isolated power systems'],
  },
  {
    article: '518–525',
    group: 'Ch. 5 Special occupancies',
    title: 'Assembly, theaters and carnivals',
    summary: 'Places of assembly, theaters, studios and temporary shows and rides.',
    covers: ['Assembly occupancy wiring methods', 'Stage equipment', 'Portable power for carnivals and fairs'],
  },
  {
    article: '547–555',
    group: 'Ch. 5 Special occupancies',
    title: 'Agricultural buildings, mobile homes, RVs and marinas',
    summary: 'Farm buildings, manufactured homes, RV parks and docks, where moisture, animals or water raise the risk.',
    covers: ['Equipotential planes in livestock areas', 'Manufactured home feeders', 'RV site supply', 'Marina and boatyard GFPE'],
  },
  {
    article: '590',
    group: 'Ch. 5 Special occupancies',
    title: 'Temporary installations',
    summary: 'Construction power and other short-term wiring, including GFCI requirements for job sites.',
    covers: ['Time limits for temporary wiring', 'GFCI for all temporary receptacles', 'Cord and cable protection'],
  },
  {
    article: '600–630',
    group: 'Ch. 6 Special equipment',
    title: 'Signs, elevators, EV charging and welders',
    summary: 'Electric signs, elevators and lifts, electric vehicle power transfer and welding equipment.',
    covers: ['Sign disconnects (600)', 'Elevators and escalators (620)', 'EV charging equipment (625)', 'Welder supply conductors (630)'],
  },
  {
    article: '680',
    group: 'Ch. 6 Special equipment',
    title: 'Swimming pools, spas and hot tubs',
    summary: 'Bonding, GFCI protection and clearances around pools and spas, where water greatly increases shock risk.',
    covers: ['Equipotential bonding grid', 'Receptacle distances from the water', 'Underwater luminaires', 'Hot tubs and hydromassage tubs'],
  },
  {
    article: '690–706',
    group: 'Ch. 6 Special equipment',
    title: 'Solar PV, fire pumps, interconnection and energy storage',
    summary: 'Photovoltaic systems, fire pumps, connecting power sources to the grid and battery energy storage.',
    covers: ['PV rapid shutdown (690.12)', 'Fire pump supply (695)', 'Interconnected sources and the 120 % rule (705)', 'Energy storage systems (706)'],
  },
  {
    article: '700–708',
    group: 'Ch. 7 Special conditions',
    title: 'Emergency, standby and critical systems',
    summary: 'Backup power for life safety and for loads that must stay on, with rules for transfer equipment and wiring separation.',
    covers: ['Emergency systems (700)', 'Legally required standby (701)', 'Optional standby generators (702)', 'Transfer switches'],
  },
  {
    article: '722–760',
    group: 'Ch. 7 Special conditions',
    title: 'Class 1, 2 and 3 circuits and fire alarms',
    summary: 'Power-limited control, signaling and fire alarm circuits and how to keep them separate from power wiring.',
    covers: ['Class 1, 2 and 3 circuit limits', 'Cable markings and substitutions', 'Fire alarm circuits (760)'],
  },
  {
    article: '800–840',
    group: 'Ch. 8 Communications',
    title: 'Communications systems',
    summary: 'Telephone, data, coaxial and broadband systems, including grounding at the building entrance.',
    covers: ['Communications cable types', 'Primary protectors', 'Intersystem bonding termination', 'Separation from power conductors'],
  },
  {
    article: 'Ch. 9',
    group: 'Ch. 9 Tables & annexes',
    title: 'Tables and informative annexes',
    summary: 'Conduit fill rules, conductor properties and AC resistance tables, plus informative annexes with examples and fill tables.',
    covers: ['Table 1: percent conduit fill', 'Tables 4 and 5: raceway and conductor areas', 'Tables 8 and 9: conductor resistance', 'Annex C: conduit fill by conductor count', 'Annex D: worked calculation examples'],
  },
]

const GROUPS = ['All', ...Array.from(new Set(ARTICLES.map((a) => a.group)))]

export function NecArticleGuide() {
  const [query, setQuery] = useState('')
  const [group, setGroup] = useState('All')
  const [open, setOpen] = useState<string | null>(null)
  const q = query.trim().toLowerCase()
  const results = ARTICLES.filter(
    (a) =>
      (group === 'All' || a.group === group) &&
      (!q || `article ${a.article} ${a.title} ${a.summary} ${a.covers.join(' ')}`.toLowerCase().includes(q)),
  )

  return (
    <Panel
      title="NEC Article Breakdown"
      description="The articles of NFPA 70, grouped by chapter and summarized in plain language for study. Code text is not reproduced. Numbering follows the 2023 edition, so confirm against the edition and amendments your state or city has adopted."
    >
      <div className="mb-4 flex flex-col gap-3">
        <div className="relative">
          <label htmlFor="nec-article-search" className="sr-only">
            Search articles
          </label>
          <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            id="nec-article-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search e.g. pools, GFCI, motors, 250"
            className="w-full rounded-lg border bg-background py-2.5 pl-9 pr-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>
        <div role="group" aria-label="Filter by chapter" className="flex flex-wrap gap-2">
          {GROUPS.map((g) => (
            <button
              key={g}
              type="button"
              aria-pressed={group === g}
              onClick={() => setGroup(g)}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                group === g ? 'border-primary bg-primary text-primary-foreground' : 'bg-background text-muted-foreground hover:text-foreground'
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>
      <ul className="divide-y rounded-lg border">
        {results.map((a) => {
          const isOpen = open === a.article
          const panelId = `nec-article-${a.article.replace(/[^a-z0-9]+/gi, '-')}`
          return (
            <li key={a.article}>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : a.article)}
                className="flex w-full items-start gap-4 px-4 py-3 text-left transition-colors hover:bg-muted/50"
              >
                <span className="w-24 shrink-0 font-mono text-sm font-semibold text-primary">
                  {a.article.startsWith('Ch.') ? a.article : `Art. ${a.article}`}
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="text-sm font-medium text-pretty">{a.title}</span>
                  <span className="text-xs text-muted-foreground">{a.group}</span>
                </span>
                <ChevronDown aria-hidden="true" className={`mt-0.5 size-4 shrink-0 text-muted-foreground transition-transform ${isOpen ? 'rotate-180' : ''}`} />
              </button>
              {isOpen && (
                <div id={panelId} className="flex flex-col gap-3 px-4 pb-4 sm:pl-32">
                  <p className="text-sm leading-relaxed text-muted-foreground">{a.summary}</p>
                  <div className="flex flex-col gap-1.5">
                    <p className="text-xs font-medium uppercase tracking-wide text-foreground">Key topics</p>
                    <ul className="flex flex-col gap-1 text-sm leading-relaxed text-muted-foreground">
                      {a.covers.map((c) => (
                        <li key={c} className="flex gap-2">
                          <span aria-hidden="true" className="text-primary">
                            {'-'}
                          </span>
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </li>
          )
        })}
        {results.length === 0 && <li className="px-4 py-6 text-center text-sm text-muted-foreground">No matching articles.</li>}
      </ul>
    </Panel>
  )
}
