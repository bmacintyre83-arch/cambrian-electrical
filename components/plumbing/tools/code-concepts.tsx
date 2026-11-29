import { Panel } from '@/components/toolkit/primitives'
import { DataTable, InfoCard, Note } from '../ui'

const CONCEPTS = [
  {
    title: 'Traps and trap seals',
    body: [
      'A trap holds a water seal, usually 2 to 4 inches deep, that stops sewer gas from entering the room.',
      'The seal can be lost to siphoning, evaporation, wind or back-pressure. Venting and trap primers protect it.',
    ],
  },
  {
    title: 'Trap arms',
    body: [
      'The trap arm is the pipe from the trap weir to the vent. Its length is limited by its size so the vent opening never sits below the trap weir.',
      'A trap arm that drops too much acts like an S-trap and siphons.',
    ],
  },
  {
    title: 'Venting',
    body: [
      'Vents let air into the drainage system so flowing water cannot pull trap seals, and let sewer gas out above the roof.',
      'Common methods include individual, common, wet, circuit and stack venting. Air admittance valves are allowed in some places and for some uses.',
    ],
  },
  {
    title: 'Cleanouts',
    body: [
      'Required where blockages are likely: the base of stacks, changes of direction and set intervals on long horizontal runs.',
      'They must stay accessible and open in the direction of flow.',
    ],
  },
  {
    title: 'Cross-connections and backflow',
    body: [
      'A cross-connection is any link between drinking water and a non-potable source. Backflow can happen by backsiphonage or backpressure.',
      'Protection is matched to the hazard: air gap, vacuum breakers, double check or RP assemblies.',
    ],
  },
  {
    title: 'Water hammer and pressure',
    body: [
      'Quick-closing valves create pressure spikes. Arrestors, proper velocities and good pipe support control them.',
      'High street pressure needs a PRV, and a closed system needs thermal expansion control.',
    ],
  },
]

export function CodeConcepts() {
  return (
    <div className="flex flex-col gap-6">
      <Panel title="Which code applies?" description="Plumbing codes are adopted by each province, state or city, often with local amendments.">
        <DataTable
          caption="Model plumbing codes"
          head={['Code', 'Where', 'Published by']}
          rows={[
            ['National Plumbing Code of Canada (NPC)', 'Model code for Canada, adopted or adapted by provinces', 'National Research Council'],
            ['Ontario Building Code, Part 7', 'Ontario', 'Government of Ontario'],
            ['International Plumbing Code (IPC)', 'Most US states', 'International Code Council'],
            ['Uniform Plumbing Code (UPC)', 'Many western US states', 'IAPMO'],
          ]}
        />
        <div className="mt-4">
          <Note>{'Always work from the edition your authority having jurisdiction has adopted, and get permits and inspections where they are required.'}</Note>
        </div>
      </Panel>

      <Panel title="Core concepts">
        <div className="grid gap-3 lg:grid-cols-2">
          {CONCEPTS.map((c) => (
            <InfoCard key={c.title} title={c.title}>
              {c.body.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </InfoCard>
          ))}
        </div>
      </Panel>

      <Panel title="Typical tests" description="Common test methods. Test pressures and durations are set by your code and inspector.">
        <DataTable
          caption="Common plumbing tests"
          head={['System', 'Method', 'Typical requirement']}
          rows={[
            ['DWV', 'Water test', '10 ft head of water held for 15 minutes (IPC)'],
            ['DWV', 'Air test', '5 psi held for 15 minutes (IPC)'],
            ['Water supply', 'Water test', 'Working pressure or higher, with no leaks'],
            ['Finished system', 'Final test', 'Smoke or peppermint test where required'],
          ]}
        />
        <div className="mt-4">
          <Note tone="warn">{'Do not air test plastic pipe unless the pipe maker and your code allow it. A failed plastic fitting under air pressure can shatter.'}</Note>
        </div>
      </Panel>
    </div>
  )
}
