import { Panel } from '@/components/toolkit/primitives'
import { DataTable, InfoCard, Note } from '../ui'

function TrapDiagram() {
  return (
    <figure className="flex flex-col gap-2">
      <svg viewBox="-40 0 340 180" role="img" aria-labelledby="trap-title" className="w-full rounded-lg border bg-background text-foreground">
        <title id="trap-title">P-trap with the weir, trap seal depth, trap arm and vent connection labelled</title>
        <path d="M40 20v90a40 40 0 0 0 80 0V90h150" fill="none" stroke="currentColor" strokeWidth="14" strokeLinejoin="round" opacity="0.15" />
        <path d="M40 20v90a40 40 0 0 0 80 0V90h150" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M40 110a40 40 0 0 0 80 0" fill="none" stroke="var(--primary)" strokeWidth="12" opacity="0.55" />
        <path d="M236 90V20" stroke="currentColor" strokeWidth="2" />
        <path d="M150 60v30M146 64l4-4 4 4M146 86l4 4 4-4" stroke="var(--accent)" strokeWidth="2" fill="none" />
        <path d="M120 90H40" stroke="currentColor" strokeDasharray="3 3" />
        <path d="M120 120H40" stroke="currentColor" strokeDasharray="3 3" />
        <path d="M24 90v30M20 94l4-4 4 4M20 116l4 4 4-4" stroke="var(--accent)" strokeWidth="2" fill="none" />
  <text x="16" y="103" fontSize="10" textAnchor="end" fill="currentColor">Trap seal</text>
  <text x="16" y="115" fontSize="10" textAnchor="end" fill="currentColor">2 to 4 in</text>
        <text x="126" y="84" fontSize="10" fill="currentColor">Weir</text>
        <text x="156" y="80" fontSize="10" fill="currentColor">Drop</text>
        <text x="150" y="110" fontSize="10" fill="currentColor">Trap arm, sloped to vent</text>
        <text x="244" y="30" fontSize="10" fill="currentColor">Vent</text>
        <text x="48" y="30" fontSize="10" fill="currentColor">Fixture tailpiece</text>
      </svg>
      <figcaption className="text-xs leading-relaxed text-muted-foreground">
        {'The vent must connect within the trap arm limit, and the arm may never fall more than one pipe diameter.'}
      </figcaption>
    </figure>
  )
}

const SEAL_LOSS = [
  ['Self-siphonage', 'A full-bore slug of water from the fixture pulls the seal out behind it.', 'Correct trap arm length and slope; vent close to the trap.'],
  ['Induced siphonage', 'Water rushing down a stack lowers pressure in a connected branch.', 'Vent the branch; do not connect fixtures in the stack offset zone.'],
  ['Back-pressure', 'Air pushed ahead of a falling slug blows the seal into the room.', 'Relief vents at stack bases and offsets.'],
  ['Evaporation', 'Rarely used fixtures and floor drains dry out.', 'Trap primer, deep-seal trap or a seal device.'],
  ['Capillary action', 'Hair or string hangs over the weir and wicks water out.', 'Clean the trap.'],
  ['Wind effect', 'Gusts across the roof terminal pulse the stack.', 'Proper vent height and location.'],
]

export function TrapsVenting() {
  return (
    <div className="flex flex-col gap-6">
      <Panel title="How a trap works" description="Water held in the trap blocks sewer gas. The vent keeps that water from being pulled or pushed out.">
        <div className="grid gap-5 md:grid-cols-2">
          <TrapDiagram />
          <ul className="flex flex-col gap-2 text-sm leading-relaxed">
            {[
              'Every fixture needs a trap, except those with an integral trap like a water closet.',
              'Install only one trap per fixture. Double trapping air-locks the drain.',
              'S-traps, bell traps, drum traps and traps with moving parts are prohibited in new work.',
              'Keep the trap within 24 in (610 mm) vertically of the fixture outlet.',
              'Traps must be accessible or have a cleanout where the code requires one.',
            ].map((p) => (
              <li key={p} className="flex gap-2">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </Panel>

      <Panel title="Trap arm length" description="Maximum distance from the trap weir to the vent, at 1/4 in per foot (2%) slope.">
        <DataTable
          caption="Maximum trap arm length by trap size"
          head={['Trap size', 'Max distance', 'Metric', 'Typical fixture']}
          rows={[
            ['1 1/4 in', '5 ft', '1.5 m', 'Lavatory'],
            ['1 1/2 in', '6 ft', '1.8 m', 'Kitchen sink, tub, shower'],
            ['2 in', '8 ft', '2.4 m', 'Shower, laundry standpipe'],
            ['3 in', '12 ft', '3.6 m', 'Water closet, floor drain'],
            ['4 in', '16 ft', '4.9 m', 'Commercial floor drain'],
          ]}
        />
        <Note>{'Values follow IPC Table 909.1. NPC and UPC limits differ, so check the table your jurisdiction adopts.'}</Note>
      </Panel>

      <Panel title="Ways a trap loses its seal">
        <DataTable caption="Causes of trap seal loss and their fixes" head={['Cause', 'What happens', 'Prevention']} rows={SEAL_LOSS} />
      </Panel>

      <Panel title="Vent types" description="Each type protects trap seals in a different layout.">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <InfoCard title="Individual vent" tag="Single">
            <p>{'A vent pipe from one fixture trap arm up to a vent stack or through the roof.'}</p>
          </InfoCard>
          <InfoCard title="Common vent" tag="Shared">
            <p>{'One vent serves two fixtures that connect at the same level, like back-to-back lavatories.'}</p>
          </InfoCard>
          <InfoCard title="Wet vent" tag="Dual use">
            <p>{'A pipe that drains one fixture while venting another. Common in bathroom groups, with size limits.'}</p>
          </InfoCard>
          <InfoCard title="Circuit vent" tag="Battery">
            <p>{'Vents a horizontal branch serving a row of floor-outlet fixtures from upstream of the last one.'}</p>
          </InfoCard>
          <InfoCard title="Relief vent" tag="Stack">
            <p>{'Relieves pressure in tall stacks and at offsets so air can move freely.'}</p>
          </InfoCard>
          <InfoCard title="Air admittance valve" tag="AAV">
            <p>{'A one-way valve that lets air in but not out. Must stay accessible, above the trap arm, and be allowed locally.'}</p>
          </InfoCard>
        </div>
      </Panel>

      <Note tone="warn">
        {'Vents must rise off the drain above its centreline, at 45° or steeper, so they cannot fill with waste. Flat vents are allowed only above the flood rim of the fixture.'}
      </Note>
    </div>
  )
}
