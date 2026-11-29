import { Panel } from '@/components/toolkit/primitives'
import { formatNumber } from '@/lib/plumbing/format'
import { COPPER_TUBE, SCH40_PIPE, gallonsPerFoot } from '@/lib/plumbing/pipe-data'
import { DataTable, InfoCard, Note } from '../ui'

const MATERIALS = [
  {
    title: 'Copper Type K',
    tag: 'Green print',
    body: 'Thickest wall. Used underground, for water services and where the tube is buried or exposed to damage.',
  },
  {
    title: 'Copper Type L',
    tag: 'Blue print',
    body: 'The general-purpose wall thickness for water distribution inside buildings, and for many commercial jobs.',
  },
  {
    title: 'Copper Type M',
    tag: 'Red print',
    body: 'Thinnest pressure-rated wall. Common in residential distribution where the code allows it.',
  },
  {
    title: 'Copper DWV',
    tag: 'Yellow print',
    body: 'Drain, waste and vent only. Never use DWV copper for pressurised water.',
  },
  {
    title: 'PEX',
    tag: 'Red / blue / white',
    body: 'Flexible cross-linked polyethylene for water distribution. Colour is only a convention for hot and cold; the pipe is the same. Keep it out of direct sunlight.',
  },
  {
    title: 'ABS and PVC DWV',
    tag: 'Black / white',
    body: 'Solvent-welded plastic drain pipe. Use the cement made for the material, and a transition cement or approved coupling where ABS meets PVC.',
  },
]

export function PipeReference() {
  return (
    <div className="flex flex-col gap-6">
      <Panel title="Copper water tube" description="Outside diameter is the same for K, L and M; the wall gets thinner and the inside diameter grows. Sizes are in inches.">
        <DataTable
          caption="Copper water tube dimensions"
          head={['Nominal', 'OD', 'ID Type K', 'ID Type L', 'ID Type M', 'Gal/ft (L)']}
          rows={COPPER_TUBE.map((t) => [
            `${t.size}"`,
            t.od.toFixed(3),
            t.k.toFixed(3),
            t.l.toFixed(3),
            t.m.toFixed(3),
            formatNumber(gallonsPerFoot(t.l), 4),
          ])}
        />
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          {'Copper tube OD is always 1/8" larger than its nominal size. That is how you size an unmarked piece on the job.'}
        </p>
      </Panel>

      <Panel title="Schedule 40 PVC and ABS" description="Nominal sizes follow iron pipe size, so OD is larger than the nominal size. Sizes are in inches.">
        <DataTable
          caption="Schedule 40 plastic pipe dimensions"
          head={['Nominal', 'OD', 'Average ID', 'Gal/ft']}
          rows={SCH40_PIPE.map((p) => [`${p.size}"`, p.od.toFixed(3), p.id.toFixed(3), formatNumber(gallonsPerFoot(p.id), 3)])}
        />
      </Panel>

      <Panel title="Materials at a glance">
        <div className="grid gap-3 sm:grid-cols-2">
          {MATERIALS.map((m) => (
            <InfoCard key={m.title} title={m.title} tag={m.tag}>
              <p>{m.body}</p>
            </InfoCard>
          ))}
        </div>
        <div className="mt-4">
          <Note>{'Approved materials vary by code and by use. Check that a pipe is listed for potable water, DWV or underground use before you install it.'}</Note>
        </div>
      </Panel>
    </div>
  )
}
