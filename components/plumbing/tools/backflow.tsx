import { Panel } from '@/components/toolkit/primitives'
import { DataTable, InfoCard, Note, Photo } from '../ui'

function AirGapDiagram() {
  return (
    <figure className="flex flex-col gap-2">
      <svg viewBox="0 0 240 180" role="img" aria-labelledby="airgap-title" className="w-full rounded-lg border bg-background text-foreground">
        <title id="airgap-title">Air gap: the faucet outlet sits above the flood rim by at least twice the outlet diameter</title>
        <path d="M60 30h50v20h-10v30h-30V50H60z" fill="var(--muted)" stroke="currentColor" strokeWidth="2" />
        <path d="M40 110h160v50H40z" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M42 130h156v28H42z" fill="var(--primary)" opacity="0.2" />
        <path d="M85 80v10" stroke="var(--primary)" strokeWidth="6" strokeDasharray="4 4" />
        <path d="M30 110h180" stroke="currentColor" strokeDasharray="4 3" />
        <path d="M140 80v30M136 84l4-4 4 4M136 106l4 4 4-4" stroke="var(--accent)" strokeWidth="2.5" fill="none" />
        <text x="150" y="98" fontSize="11" fill="currentColor">Air gap</text>
        <text x="150" y="122" fontSize="10" fill="currentColor">Flood rim</text>
        <text x="20" y="24" fontSize="10" fill="currentColor">Outlet</text>
      </svg>
      <figcaption className="text-xs leading-relaxed text-muted-foreground">
        {'The gap must be at least twice the outlet diameter, and never less than 25 mm (1 in).'}
      </figcaption>
    </figure>
  )
}

export function Backflow() {
  return (
    <div className="flex flex-col gap-6">
      <Panel title="Why backflow matters" description="Backflow is water flowing the wrong way, from a contaminated source back into drinking water.">
        <div className="grid gap-4 md:grid-cols-2">
          <InfoCard title="Back-siphonage" tag="Vacuum">
            <p>{'Supply pressure drops, for example during a main break or fire flow, and pulls water backward from a hose or fixture.'}</p>
          </InfoCard>
          <InfoCard title="Back-pressure" tag="Pressure">
            <p>{'Downstream pressure rises above supply pressure, from a boiler, pump or elevated tank, and pushes water back.'}</p>
          </InfoCard>
          <InfoCard title="Cross-connection" tag="Source">
            <p>{'Any link between drinking water and a non-potable source. Common ones are hoses in buckets, irrigation and boiler fill lines.'}</p>
          </InfoCard>
          <InfoCard title="Hazard level" tag="Rating">
            <p>{'Low hazard (pollutant) affects taste or colour. High hazard (contaminant) can cause illness or death and needs the strongest protection.'}</p>
          </InfoCard>
        </div>
      </Panel>

      <Panel title="Reduced pressure principle assembly" description="The highest level of mechanical protection, used for high-hazard connections.">
        <div className="grid gap-5 md:grid-cols-2">
          <Photo
            src="/plumbing/content/backflow-rp.webp"
            alt="A bronze reduced pressure backflow assembly with two shutoff valves, four test cocks and a drain funnel below the relief port"
            caption="Two check valves with a relief valve between them. If either check fails, the relief valve dumps water to the drain."
          />
          <ul className="flex flex-col gap-2 text-sm leading-relaxed">
            {[
              'Install it where it can be reached for testing, never in a pit that can flood.',
              'Mount it horizontally unless it is approved for vertical use.',
              'Provide an air gap drain sized for full relief valve discharge.',
              'Test it when installed and at least once a year, by a certified tester.',
              'Constant dripping from the relief port means the first check is fouled.',
            ].map((p) => (
              <li key={p} className="flex gap-2">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </Panel>

      <Panel title="Air gap" description="The simplest and most reliable protection. Nothing mechanical can fail.">
        <div className="grid gap-5 md:grid-cols-2">
          <AirGapDiagram />
          <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
            {
              'An air gap is open, vertical space between the water outlet and the flood level rim of the receptor. Indirect waste from dishwashers, ice makers and RP relief ports uses an air gap so dirty water can never reach the supply.'
            }
          </p>
        </div>
      </Panel>

      <Panel title="Choosing a device">
        <DataTable
          caption="Backflow preventers compared"
          head={['Device', 'Hazard', 'Back-pressure', 'Typical use']}
          rows={[
            ['Air gap', 'High', 'Yes', 'Indirect waste, tanks'],
            ['RP assembly', 'High', 'Yes', 'Boilers with chemicals, labs, irrigation with injectors'],
            ['Double check valve assembly', 'Low', 'Yes', 'Fire sprinklers, low-hazard services'],
            ['Pressure vacuum breaker', 'High', 'No', 'Lawn irrigation'],
            ['Atmospheric vacuum breaker', 'High', 'No', 'Flush valves, laundry tubs'],
            ['Hose bib vacuum breaker', 'Low to high', 'No', 'Outdoor faucets, service sinks'],
            ['Dual check', 'Low', 'Yes', 'Residential water service'],
          ]}
        />
      </Panel>

      <Note tone="warn">
        {'Your water purveyor and local code decide the hazard level and device. Testable assemblies must be tested by a certified backflow tester.'}
      </Note>
    </div>
  )
}
