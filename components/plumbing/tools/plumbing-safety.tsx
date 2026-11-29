import { Panel } from '@/components/toolkit/primitives'
import { InfoCard, Note } from '../ui'

const HAZARDS = [
  {
    title: 'Confined spaces and sewer gas',
    tag: 'Fatal',
    points: [
      'Manholes, tanks, pits and vaults can hold hydrogen sulphide, methane or too little oxygen.',
      'Test the air before entry, ventilate, follow the entry permit and keep an attendant outside.',
      'Never go in after a downed worker without rescue gear. Most confined space deaths are would-be rescuers.',
    ],
  },
  {
    title: 'Trenches and excavations',
    tag: 'Fatal',
    points: [
      'Trench walls collapse without warning, and one cubic metre of soil weighs over a tonne.',
      'Ontario requires support for trenches deeper than 1.2 m; US OSHA requires protection from 5 ft.',
      'Keep spoil piles back from the edge, and call for locates before digging.',
    ],
  },
  {
    title: 'Torches and hot work',
    tag: 'Fire',
    points: [
      'Use a heat shield and keep a fire extinguisher within reach while soldering.',
      'Check behind walls and under floors for things that can burn.',
      'Keep a fire watch after you finish. Smouldering fires can start long after the torch is off.',
    ],
  },
  {
    title: 'Sewage and biological hazards',
    tag: 'Health',
    points: [
      'Sewage carries bacteria and viruses. Wear gloves and eye protection, and wash before eating.',
      'Keep tetanus and hepatitis vaccines up to date.',
    ],
  },
  {
    title: 'Lead, asbestos and old buildings',
    tag: 'Health',
    points: [
      'Older homes may have lead pipe, lead solder and asbestos insulation on pipes and boilers.',
      'Stop and get the material tested before you cut, sand or remove it.',
    ],
  },
  {
    title: 'Scalds and Legionella',
    tag: 'Health',
    points: [
      'Water at 60 °C (140 °F) can cause serious burns in seconds.',
      'Store hot to control Legionella, and use mixing valves to deliver 49 °C (120 °F) or less.',
    ],
  },
  {
    title: 'Chemicals and solvents',
    tag: 'Health',
    points: [
      'Primers, cements and drain cleaners give off fumes and can burn skin. Ventilate and read the SDS.',
      'Never mix drain cleaners, and warn others before you open a line that may hold them.',
    ],
  },
  {
    title: 'Gas leaks',
    tag: 'Fire',
    points: [
      'If you smell gas, do not operate switches or open flames. Get people out and call the gas utility from outside.',
      'Leak test every gas joint with an approved solution or detector before lighting appliances.',
    ],
  },
]

const PPE = ['Safety glasses or goggles', 'Gloves suited to the task', 'Safety boots', 'Hard hat on construction sites', 'Hearing protection when cutting or drilling', 'Respirator where dust, mould or fumes are present', 'Knee pads for floor and crawl space work']

export function PlumbingSafety() {
  return (
    <div className="flex flex-col gap-6">
      <Panel title="Main hazards">
        <div className="grid gap-3 lg:grid-cols-2">
          {HAZARDS.map((h) => (
            <InfoCard key={h.title} title={h.title} tag={h.tag}>
              <ul className="flex flex-col gap-1.5">
                {h.points.map((p) => (
                  <li key={p} className="flex gap-2">
                    <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                    {p}
                  </li>
                ))}
              </ul>
            </InfoCard>
          ))}
        </div>
      </Panel>

      <Panel title="Personal protective equipment" description="PPE is the last line of defence. Remove or control the hazard first.">
        <ul className="grid gap-2 text-sm sm:grid-cols-2">
          {PPE.map((item) => (
            <li key={item} className="flex items-center gap-2 rounded-lg border bg-background px-3 py-2">
              <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-primary" />
              {item}
            </li>
          ))}
        </ul>
      </Panel>

      <Note tone="warn">
        {'This is a summary, not training. Follow your provincial or state health and safety regulations, your employer’s procedures and the training required for confined spaces, trenching and hot work.'}
      </Note>
    </div>
  )
}
