import { Panel } from '@/components/toolkit/primitives'
import { Note, Photo, Steps } from '../ui'

const HAZARDS = [
  {
    title: 'Confined spaces and sewer gas',
    src: '/plumbing/content/hazard-confined-space.webp',
    alt: 'A worker in a harness at a manhole with a gas monitor, tripod and attendant',
    tag: 'Fatal',
    points: [
      'Manholes, tanks, pits and vaults can hold hydrogen sulphide, methane or too little oxygen.',
      'Test the air before entry, ventilate, follow the entry permit and keep an attendant outside.',
      'Never go in after a downed worker without rescue gear. Most confined space deaths are would-be rescuers.',
    ],
  },
  {
    title: 'Trenches and excavations',
    src: '/plumbing/content/hazard-trench.webp',
    alt: 'A shored trench with a trench box and a ladder for access',
    tag: 'Fatal',
    points: [
      'Trench walls collapse without warning, and one cubic metre of soil weighs over a tonne.',
      'Ontario requires support for trenches deeper than 1.2 m; US OSHA requires protection from 5 ft.',
      'Keep spoil piles back from the edge, and call for locates before digging.',
    ],
  },
  {
    title: 'Torches and hot work',
    src: '/plumbing/content/hazard-hot-work.webp',
    alt: 'A plumber soldering copper with a heat shield and fire extinguisher nearby',
    tag: 'Fire',
    points: [
      'Use a heat shield and keep a fire extinguisher within reach while soldering.',
      'Check behind walls and under floors for things that can burn.',
      'Keep a fire watch after you finish. Smouldering fires can start long after the torch is off.',
    ],
  },
  {
    title: 'Sewage and biological hazards',
    src: '/plumbing/content/hazard-sewage.webp',
    alt: 'A gloved plumber working on an open sewer line',
    tag: 'Health',
    points: [
      'Sewage carries bacteria and viruses. Wear gloves and eye protection, and wash before eating.',
      'Keep tetanus and hepatitis vaccines up to date.',
    ],
  },
  {
    title: 'Lead, asbestos and old buildings',
    src: '/plumbing/content/hazard-lead-asbestos.webp',
    alt: 'Old lead pipe and asbestos-wrapped pipe in a basement',
    tag: 'Health',
    points: [
      'Older homes may have lead pipe, lead solder and asbestos insulation on pipes and boilers.',
      'Stop and get the material tested before you cut, sand or remove it.',
    ],
  },
  {
    title: 'Scalds and Legionella',
    src: '/plumbing/content/hazard-scald.webp',
    alt: 'A water heater with a thermostatic mixing valve',
    tag: 'Health',
    points: [
      'Water at 60 °C (140 °F) can cause serious burns in seconds.',
      'Store hot to control Legionella, and use mixing valves to deliver 49 °C (120 °F) or less.',
    ],
  },
  {
    title: 'Chemicals and solvents',
    src: '/plumbing/content/hazard-chemicals.webp',
    alt: 'Primer, cement and drain cleaner containers with gloves and goggles',
    tag: 'Health',
    points: [
      'Primers, cements and drain cleaners give off fumes and can burn skin. Ventilate and read the SDS.',
      'Never mix drain cleaners, and warn others before you open a line that may hold them.',
    ],
  },
  {
    title: 'Gas leaks',
    src: '/plumbing/content/hazard-gas-leak.webp',
    alt: 'Leak detection solution bubbling on a gas pipe fitting',
    tag: 'Fire',
    points: [
      'If you smell gas, do not operate switches or open flames. Get people out and call the gas utility from outside.',
      'Leak test every gas joint with an approved solution or detector before lighting appliances.',
    ],
  },
]

const PPE = ['Safety glasses or goggles', 'Gloves suited to the task', 'Safety boots', 'Hard hat on construction sites', 'Hearing protection when cutting or drilling', 'Respirator where dust, mould or fumes are present', 'Knee pads for floor and crawl space work']

const EMERGENCIES = [
  {
    title: 'Gas smell',
    steps: ['Do not use switches, phones or flames inside.', 'Shut the gas off at the meter if it is safe.', 'Get everyone out and keep them away.', 'Call the gas utility or 911 from outside.'],
  },
  {
    title: 'Worker down in a confined space',
    steps: ['Do not enter without rescue gear and training.', 'Call 911 and your rescue team.', 'Ventilate the space if you can do so from outside.', 'Use the retrieval line from outside.'],
  },
  {
    title: 'Trench collapse',
    steps: ['Do not jump in. Secondary collapses are common.', 'Call 911 and stop all equipment nearby.', 'Keep people and weight away from the edge.', 'Wait for trained rescuers to shore the trench.'],
  },
  {
    title: 'Scald or burn',
    steps: ['Cool the burn under cool running water for 20 minutes.', 'Remove rings and tight clothing near the burn.', 'Cover it loosely with a clean, non-stick dressing.', 'Get medical help for large, deep or facial burns.'],
  },
]

export function PlumbingSafety() {
  return (
    <div className="flex flex-col gap-6">
      <Panel title="Main hazards" description="The hazards that injure and kill plumbers most often, with the controls that prevent them.">
        <div className="grid gap-3 lg:grid-cols-2">
          {HAZARDS.map((h) => (
            <article key={h.title} className="flex flex-col gap-3 rounded-lg border bg-background p-3">
              <Photo src={h.src} alt={h.alt} />
              <div className="flex flex-col gap-2 px-1 pb-1">
                <div className="flex items-start justify-between gap-3">
                  <h4 className="font-medium leading-snug">{h.title}</h4>
                  <span
                    className={`shrink-0 rounded px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider ${h.tag === 'Fatal' ? 'bg-destructive text-destructive-foreground' : h.tag === 'Fire' ? 'bg-accent text-accent-foreground' : 'border text-muted-foreground'}`}
                  >
                    {h.tag}
                  </span>
                </div>
                <ul className="flex flex-col gap-1.5 text-sm leading-relaxed text-muted-foreground">
                  {h.points.map((p) => (
                    <li key={p} className="flex gap-2">
                      <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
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

      <Panel title="Emergency response" description="What to do in the first minutes.">
        <div className="grid gap-4 md:grid-cols-2">
          {EMERGENCIES.map((e) => (
            <div key={e.title} className="flex flex-col gap-3 rounded-lg border bg-background p-4">
              <h4 className="font-medium">{e.title}</h4>
              <Steps items={e.steps} />
            </div>
          ))}
        </div>
      </Panel>

      <Note tone="warn">
        {'This is a summary, not training. Follow your provincial or state health and safety regulations, your employer’s procedures and the training required for confined spaces, trenching and hot work.'}
      </Note>
    </div>
  )
}
