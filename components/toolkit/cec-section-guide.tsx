'use client'

import { useState } from 'react'
import { ChevronDown, Search } from 'lucide-react'
import { Panel } from './primitives'

type SectionSummary = {
  section: string
  group: string
  title: string
  summary: string
  covers: string[]
}

const SECTIONS: SectionSummary[] = [
  {
    section: '0',
    group: 'General',
    title: 'Object, scope and definitions',
    summary: 'Explains what the Code is for and where it applies, then defines the terms used throughout. Many Code questions come down to the exact meaning of a defined word.',
    covers: ['Purpose and scope of the Code', 'Installations the Code does not cover', 'Defined terms such as dwelling unit, service, feeder, branch circuit and bonding'],
  },
  {
    section: '2',
    group: 'General',
    title: 'General rules',
    summary: 'Administrative and general installation requirements that apply to every other section, such as permits, approved equipment, workmanship and access.',
    covers: ['Permits, inspections and plan review', 'Use of approved (certified) equipment', 'Marking and identification of equipment', 'Working space and access around equipment', 'Enclosure types and environmental ratings'],
  },
  {
    section: '4',
    group: 'General',
    title: 'Conductors',
    summary: 'How to select conductors by size, material, insulation and ampacity, including correction for temperature and grouping. Works hand in hand with the ampacity tables.',
    covers: ['Minimum conductor sizes', 'Ampacity and temperature limits of insulation', 'Correction factors for ambient heat and grouping', 'Neutral sizing', 'Colour coding and identification of conductors'],
  },
  {
    section: '6',
    group: 'General',
    title: 'Services and service equipment',
    summary: 'Rules for the supply point where the utility connects to a building and the main disconnecting and protective equipment there.',
    covers: ['Number of services allowed per building', 'Service conductors, masts and entrance locations', 'Service equipment location and disconnecting means', 'Metering equipment'],
  },
  {
    section: '8',
    group: 'General',
    title: 'Circuit loading and demand factors',
    summary: 'How to calculate the load a service, feeder or branch circuit must carry, using demand factors for different occupancies. Also sets voltage drop limits.',
    covers: ['Voltage drop limits', 'Continuous load limits on overcurrent devices', 'Service and feeder calculations for single dwellings and apartments', 'Calculations for schools, hospitals and other occupancies', 'Branch circuit counts for dwelling units'],
  },
  {
    section: '10',
    group: 'General',
    title: 'Grounding and bonding',
    summary: 'How to connect the electrical system to earth and how to bond non-current-carrying metal together so a fault clears quickly and safely.',
    covers: ['System and circuit grounding', 'Grounding electrodes and conductors', 'Bonding of equipment, raceways and metal piping', 'Sizing of bonding conductors', 'Bonding jumpers'],
  },
  {
    section: '12',
    group: 'General',
    title: 'Wiring methods',
    summary: 'The largest section. Covers every method of running conductors: cables, raceways, boxes and fittings, and how each must be installed and supported.',
    covers: ['Open and exposed wiring', 'Non-metallic sheathed and armoured cable', 'Rigid and flexible conduit, EMT and tubing', 'Cable trays and busways', 'Boxes, fittings, box fill and support spacing'],
  },
  {
    section: '14',
    group: 'General',
    title: 'Protection and control',
    summary: 'Overcurrent protection and disconnecting means for circuits and equipment, including how fuses and breakers must be rated and placed.',
    covers: ['Overcurrent device ratings and locations', 'Fuses and circuit breakers', 'Ground fault protection', 'Control devices and switches', 'Panelboards'],
  },
  {
    section: '16',
    group: 'General',
    title: 'Class 1 and Class 2 circuits',
    summary: 'Requirements for remote control, signalling and power-limited circuits, which have relaxed wiring rules because their energy is limited.',
    covers: ['Class 1 extra-low-voltage power circuits', 'Class 2 power-limited circuits', 'Separation from higher-voltage conductors'],
  },
  {
    section: '18',
    group: 'Hazardous and special locations',
    title: 'Hazardous locations',
    summary: 'Wiring and equipment in places where flammable gases, vapours, dusts or fibres may be present. Uses the Zone and Class/Division classification systems.',
    covers: ['Area classification (Zones and Divisions)', 'Explosion-proof and other protection methods', 'Sealing of conduits and cables', 'Equipment marking for hazardous areas'],
  },
  {
    section: '20',
    group: 'Hazardous and special locations',
    title: 'Flammable liquid and gasoline dispensing, garages, bulk storage, finishing and aircraft hangars',
    summary: 'Applies the hazardous-location principles to specific occupancies such as gas stations, repair garages, spray booths and hangars.',
    covers: ['Dispensing and service stations', 'Commercial garages and repair facilities', 'Bulk storage plants', 'Spray painting and finishing processes', 'Aircraft hangars'],
  },
  {
    section: '22',
    group: 'Hazardous and special locations',
    title: 'Locations with corrosive liquids, vapours or excessive moisture',
    summary: 'Equipment and wiring choices for wet or corrosive places such as car washes, barns and chemical areas.',
    covers: ['Category 1 and Category 2 locations', 'Corrosion-resistant materials', 'Farm buildings housing livestock', 'Sewage and water treatment areas'],
  },
  {
    section: '24',
    group: 'Hazardous and special locations',
    title: 'Patient care areas',
    summary: 'Extra protection for hospitals and clinics where patients may be connected to medical equipment and are more vulnerable to shock.',
    covers: ['Patient care area classification', 'Isolated power systems', 'Bonding in patient care areas', 'Essential electrical systems'],
  },
  {
    section: '26',
    group: 'Equipment',
    title: 'Installation of electrical equipment',
    summary: 'General equipment rules, plus receptacles, transformers, capacitors, heating and many common building items. Contains most dwelling receptacle rules.',
    covers: ['Receptacle types, locations and GFCI/AFCI protection', 'Transformers and their protection', 'Capacitors and reactors', 'Panelboard locations in dwellings', 'Electric heating and appliances'],
  },
  {
    section: '28',
    group: 'Equipment',
    title: 'Motors and generators',
    summary: 'Conductor sizing, overcurrent protection, overload protection and disconnecting means for motors, plus requirements for generators.',
    covers: ['Motor branch circuit conductors', 'Motor overcurrent and overload protection', 'Motor disconnecting means and controllers', 'Refrigeration and hermetic motors', 'Generators'],
  },
  {
    section: '30',
    group: 'Equipment',
    title: 'Installation of lighting equipment',
    summary: 'Luminaires (fixtures), their supports, wiring and clearances, including recessed lighting, lighting tracks and outdoor lighting.',
    covers: ['Luminaire locations and supports', 'Recessed luminaires and insulation clearance', 'Lighting track', 'Luminaires in wet and damp locations', 'Discharge lighting'],
  },
  {
    section: '32',
    group: 'Equipment',
    title: 'Fire alarm systems, smoke and CO alarms, and fire pumps',
    summary: 'Supply and wiring for life safety alarm systems and for fire pumps, which must keep running during a fire.',
    covers: ['Fire alarm system wiring', 'Smoke and carbon monoxide alarm supply in dwellings', 'Fire pump supply and protection'],
  },
  {
    section: '34',
    group: 'Equipment',
    title: 'Signs and outline lighting',
    summary: 'Electric signs, neon and outline lighting, including disconnects and high-voltage sign transformers.',
    covers: ['Sign disconnecting means', 'Neon and sign transformers', 'Outline lighting'],
  },
  {
    section: '36',
    group: 'Equipment',
    title: 'High-voltage installations',
    summary: 'Rules for systems above 750 V, which need greater clearances, guarding and special protection.',
    covers: ['High-voltage conductors and cables', 'Clearances and guarding', 'High-voltage switching and protection', 'Grounding of high-voltage stations'],
  },
  {
    section: '38',
    group: 'Equipment',
    title: 'Elevators, escalators, lifts and similar equipment',
    summary: 'Wiring, disconnecting means and protection for vertical transportation equipment.',
    covers: ['Elevator and escalator wiring', 'Disconnecting means for machine rooms', 'Lifts for persons with disabilities'],
  },
  {
    section: '40',
    group: 'Equipment',
    title: 'Electric cranes and hoists',
    summary: 'Supply, conductors and protection for overhead cranes, monorails and hoists.',
    covers: ['Contact conductors and runway wiring', 'Crane disconnecting means', 'Overcurrent protection for crane motors'],
  },
  {
    section: '42',
    group: 'Equipment',
    title: 'Electric welders',
    summary: 'How to size supply conductors and protection for arc and resistance welders, which draw intermittent loads.',
    covers: ['Arc welders', 'Resistance welders', 'Supply conductor and overcurrent sizing'],
  },
  {
    section: '44',
    group: 'Equipment',
    title: 'Theatre installations',
    summary: 'Stage lighting, switchboards and portable equipment in theatres and similar places of assembly.',
    covers: ['Stage switchboards', 'Portable stage equipment', 'Dressing room wiring'],
  },
  {
    section: '46',
    group: 'Equipment',
    title: 'Emergency power supply, unit equipment, exit signs and life safety systems',
    summary: 'Standby and emergency power for egress lighting and life safety equipment so it works when normal power fails.',
    covers: ['Emergency power supplies', 'Unit equipment (battery packs)', 'Exit sign circuits', 'Wiring separation for life safety circuits'],
  },
  {
    section: '52',
    group: 'Specialty systems',
    title: 'Diagnostic imaging installations',
    summary: 'Supply and protection for X-ray and similar medical imaging equipment.',
    covers: ['Supply conductors for imaging equipment', 'Disconnecting means', 'Protection and guarding'],
  },
  {
    section: '54',
    group: 'Specialty systems',
    title: 'Community antenna distribution and radio and television installations',
    summary: 'Coaxial and antenna systems, including how they must be separated from power wiring and grounded.',
    covers: ['Antenna installation', 'Coaxial cable distribution', 'Grounding of antenna systems'],
  },
  {
    section: '56',
    group: 'Specialty systems',
    title: 'Optical fiber cables',
    summary: 'Installation of fibre optic cables, including conductive and non-conductive types and their separation from power circuits.',
    covers: ['Types of optical fiber cable', 'Raceways for optical fiber', 'Grounding of conductive members'],
  },
  {
    section: '58',
    group: 'Specialty systems',
    title: 'Passenger ropeways and similar equipment',
    summary: 'Electrical work on ski lifts, gondolas and similar rope-driven passenger systems.',
    covers: ['Ropeway drive and control wiring', 'Disconnecting means', 'Communication and signalling'],
  },
  {
    section: '60',
    group: 'Specialty systems',
    title: 'Electrical communication systems',
    summary: 'Telephone, data and similar communication circuits, including protectors and separation from power conductors.',
    covers: ['Communication cable types', 'Protectors at building entrances', 'Separation from power wiring', 'Grounding of communication systems'],
  },
  {
    section: '62',
    group: 'Specialty systems',
    title: 'Fixed electric heating systems',
    summary: 'Baseboard heaters, heating cables, duct heaters and similar fixed heating, including thermostats and branch circuits.',
    covers: ['Space heating branch circuits', 'Heating cables and panels', 'De-icing and snow melting', 'Pipe heating', 'Duct heaters'],
  },
  {
    section: '64',
    group: 'Specialty systems',
    title: 'Renewable energy systems, energy production and storage',
    summary: 'Solar photovoltaic, wind, micro-hydro, fuel cells and battery energy storage systems.',
    covers: ['Solar photovoltaic systems', 'Wind turbines', 'Energy storage systems', 'Rapid shutdown and disconnects', 'Inverters'],
  },
  {
    section: '66',
    group: 'Specialty systems',
    title: 'Amusement parks, midways, carnivals, film and TV sets',
    summary: 'Temporary and portable power for rides, shows and production sets.',
    covers: ['Amusement rides and attractions', 'Portable power distribution', 'Ground fault protection for portable equipment'],
  },
  {
    section: '68',
    group: 'Specialty systems',
    title: 'Pools, tubs and spas',
    summary: 'Bonding, GFCI protection and clearances for pools, hot tubs and hydromassage tubs, where water greatly increases shock risk.',
    covers: ['Equipotential bonding of pools', 'Underwater luminaires', 'Receptacle and luminaire clearances near water', 'GFCI requirements', 'Hot tubs and hydromassage bathtubs'],
  },
  {
    section: '70',
    group: 'Specialty systems',
    title: 'Factory-built relocatable and non-relocatable structures',
    summary: 'Electrical requirements built into mobile homes, modular buildings and similar factory-built units.',
    covers: ['Factory-built structure wiring', 'Supply connection to the structure', 'Bonding of the structure frame'],
  },
  {
    section: '72',
    group: 'Specialty systems',
    title: 'Mobile home and recreational vehicle parks',
    summary: 'Site supply and demand calculations for mobile home and RV park lots.',
    covers: ['Site supply equipment', 'Park service and feeder calculations', 'Receptacles for RV lots'],
  },
  {
    section: '76',
    group: 'Specialty systems',
    title: 'Temporary wiring',
    summary: 'Construction site power and other short-term installations, including how long temporary wiring may remain.',
    covers: ['Construction site power', 'GFCI protection for temporary receptacles', 'Time limits and removal'],
  },
  {
    section: '78',
    group: 'Specialty systems',
    title: 'Marinas, yacht clubs, marine wharves and fishing harbours',
    summary: 'Shore power and wiring near water for boats and docks.',
    covers: ['Shore power receptacles', 'Wiring on docks and wharves', 'Ground fault protection near water'],
  },
  {
    section: '80',
    group: 'Specialty systems',
    title: 'Cathodic protection',
    summary: 'Impressed-current systems that protect pipelines, tanks and structures from corrosion.',
    covers: ['Rectifier installation', 'Conductors for anodes', 'Disconnecting means'],
  },
  {
    section: '84',
    group: 'Specialty systems',
    title: 'Interconnection of electric power production sources',
    summary: 'Connecting generators, solar and other sources to the utility or to building wiring safely, including transfer and anti-islanding.',
    covers: ['Utility-interactive systems', 'Transfer switches', 'Disconnecting means and labelling', 'Back-feed through panelboards'],
  },
  {
    section: '86',
    group: 'Specialty systems',
    title: 'Electric vehicle charging systems',
    summary: 'Supply, protection and load management for EV charging equipment.',
    covers: ['EV supply equipment branch circuits', 'Load management systems', 'Ventilation for indoor charging', 'EV charging in dwelling units'],
  },
  {
    section: 'Appendices',
    group: 'Back matter',
    title: 'Appendices A to M',
    summary: 'Supporting material, not rules. Includes standards referenced by the Code, explanatory notes on rules, tabulated general information and diagrams.',
    covers: ['Appendix A: referenced CSA safety standards', 'Appendix B: notes explaining the intent of rules', 'Appendix D: tabulated general information such as voltage drop and box fill', 'Other appendices: diagrams and guidance for specific sections'],
  },
]

const GROUPS = ['All', ...Array.from(new Set(SECTIONS.map((s) => s.group)))]

export function CecSectionGuide() {
  const [query, setQuery] = useState('')
  const [group, setGroup] = useState('All')
  const [open, setOpen] = useState<string | null>(null)
  const q = query.trim().toLowerCase()
  const results = SECTIONS.filter(
    (s) =>
      (group === 'All' || s.group === group) &&
      (!q || `section ${s.section} ${s.title} ${s.summary} ${s.covers.join(' ')}`.toLowerCase().includes(q)),
  )

  return (
    <Panel
      title="CEC Section Breakdown"
      description="Every section of CSA C22.1 Part I, summarized in plain language for study. Rule text is not reproduced. Section numbers follow recent editions, so confirm against your current Code and provincial amendments."
    >
      <div className="mb-4 flex flex-col gap-3">
        <div className="relative">
          <label htmlFor="cec-section-search" className="sr-only">
            Search sections
          </label>
          <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            id="cec-section-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search e.g. pools, GFCI, solar, 26"
            className="w-full rounded-lg border bg-background py-2.5 pl-9 pr-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>
        <div role="group" aria-label="Filter by group" className="flex flex-wrap gap-2">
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
        {results.map((s) => {
          const isOpen = open === s.section
          const panelId = `cec-section-${s.section}`
          return (
            <li key={s.section}>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : s.section)}
                className="flex w-full items-start gap-4 px-4 py-3 text-left transition-colors hover:bg-muted/50"
              >
                <span className="w-24 shrink-0 font-mono text-sm font-semibold text-primary">
                  {s.section === 'Appendices' ? 'App.' : `Sec. ${s.section}`}
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="text-sm font-medium text-pretty">{s.title}</span>
                  <span className="text-xs text-muted-foreground">{s.group}</span>
                </span>
                <ChevronDown aria-hidden="true" className={`mt-0.5 size-4 shrink-0 text-muted-foreground transition-transform ${isOpen ? 'rotate-180' : ''}`} />
              </button>
              {isOpen && (
                <div id={panelId} className="flex flex-col gap-3 px-4 pb-4 sm:pl-32">
                  <p className="text-sm leading-relaxed text-muted-foreground">{s.summary}</p>
                  <div className="flex flex-col gap-1.5">
                    <p className="text-xs font-medium uppercase tracking-wide text-foreground">Key topics</p>
                    <ul className="flex flex-col gap-1 text-sm leading-relaxed text-muted-foreground">
                      {s.covers.map((c) => (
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
        {results.length === 0 && <li className="px-4 py-6 text-center text-sm text-muted-foreground">No matching sections.</li>}
      </ul>
    </Panel>
  )
}
