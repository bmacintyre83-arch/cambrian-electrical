'use client'

import { useState } from 'react'
import { Panel } from '@/components/toolkit/primitives'
import { DataTable, Note, Photo, Segmented, Steps } from '../ui'

const METHODS = {
  solder: {
    label: 'Soldered copper',
    src: '/plumbing/content/join-solder.webp',
    alt: 'A soldered copper tee with an even silver solder ring at each joint',
    caption: 'A good joint shows a thin, continuous ring of solder all the way round the fitting.',
    steps: [
      'Cut the pipe square and ream the inside burr.',
      'Clean the outside of the pipe and the inside of the fitting until both are bright.',
      'Brush a thin coat of flux on both surfaces and assemble.',
      'Heat the fitting evenly, moving the flame around it.',
      'Touch the solder to the joint on the side away from the flame. Let capillary action pull it in.',
      'Wipe off excess flux while warm. Do not move the joint until it has cooled.',
    ],
    faults: ['Overheating burns the flux, and the solder will not flow.', 'Water in the line keeps the joint from heating. Use a bread plug or a shutoff tool.'],
  },
  solvent: {
    label: 'Solvent weld',
    src: '/plumbing/content/join-solvent.webp',
    alt: 'A PVC pipe pushed into a wye fitting with purple primer and a bead of cement',
    caption: 'Purple primer is required on PVC in many areas so the inspector can see it was used.',
    steps: [
      'Cut square, then remove burrs and chamfer the pipe end.',
      'Dry-fit the joint and mark alignment.',
      'Apply primer to the fitting socket, then the pipe end (PVC and CPVC).',
      'While the primer is wet, apply an even coat of cement to both surfaces.',
      'Push the pipe fully home with a quarter turn and hold it for about 30 seconds.',
      'Respect the cure time on the can before you test.',
    ],
    faults: ['ABS uses its own cement and usually no primer. Never mix PVC and ABS cements.', 'Cold weather slows curing a great deal.'],
  },
  pex: {
    label: 'PEX crimp',
    src: '/plumbing/content/join-pex.webp',
    alt: 'Red PEX on a brass elbow with a copper crimp ring, and blue PEX with a cinch clamp',
    caption: 'Copper crimp rings are checked with a go/no-go gauge. Cinch clamps show a closed tab.',
    steps: [
      'Cut the tubing square with a PEX cutter.',
      'Slide the crimp ring or cinch clamp onto the tubing.',
      'Push the fitting in until the tubing reaches the shoulder.',
      'Position the ring 3 to 6 mm (1/8 to 1/4 in) from the end of the tubing.',
      'Crimp fully with the tool held square.',
      'Check every crimp with the gauge.',
    ],
    faults: ['A ring set too close to the end can slip off.', 'An angled crimp leaves a leak path.'],
  },
  press: {
    label: 'Press fitting',
    src: '/plumbing/content/join-press.webp',
    alt: 'A copper press coupling with crimped bead marks and an insertion depth line',
    caption: 'The depth mark proves the pipe went fully into the fitting before pressing.',
    steps: [
      'Cut square and deburr inside and out.',
      'Mark insertion depth with the manufacturer’s gauge.',
      'Check that the O-ring is in place and undamaged.',
      'Push the pipe in to the mark.',
      'Press with the correct jaw until the tool completes its cycle.',
    ],
    faults: ['Unpressed fittings are designed to leak during the test so they are found.', 'Debris on the O-ring causes slow leaks.'],
  },
  threaded: {
    label: 'Threaded steel',
    src: '/plumbing/content/join-threaded.webp',
    alt: 'A black steel gas pipe nipple with yellow gas tape, next to a malleable iron elbow',
    caption: 'Yellow PTFE tape is rated for gas. Wrap it clockwise as you look at the pipe end.',
    steps: [
      'Cut and ream the pipe, then thread it with a die. Keep it oiled.',
      'Clean the threads and check them for damage.',
      'Apply approved sealant or tape to the male threads only.',
      'Tighten hand-tight, then make the usual 2 to 3 turns with a wrench.',
      'Pressure test and leak check every gas joint.',
    ],
    faults: ['Sealant on the first thread can get inside the line.', 'Over-tightening can crack malleable fittings.'],
  },
} as const

type MethodId = keyof typeof METHODS

export function JoiningMethods() {
  const [id, setId] = useState<MethodId>('solder')
  const m = METHODS[id]

  return (
    <div className="flex flex-col gap-6">
      <Panel title="How to make the joint" description="Pick a method to see what a good joint looks like and how to make one.">
        <div className="flex flex-col gap-5">
          <Segmented
            label="Joining method"
            value={id}
            onChange={setId}
            options={(Object.keys(METHODS) as MethodId[]).map((k) => ({ value: k, label: METHODS[k].label }))}
          />
          <div className="grid gap-5 md:grid-cols-2">
            <Photo src={m.src} alt={m.alt} caption={m.caption} />
            <div className="flex flex-col gap-4">
              <h4 className="font-medium">{m.label}</h4>
              <Steps items={[...m.steps]} />
              <div className="flex flex-col gap-1.5 rounded-lg border border-accent/60 bg-accent/10 p-3 text-sm leading-relaxed">
                <span className="font-medium">Common faults</span>
                {m.faults.map((f) => (
                  <span key={f}>{f}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Panel>

      <Panel title="Which method where" description="Typical uses. The code adopted where you work has the final say.">
        <DataTable
          caption="Joining methods compared"
          head={['Method', 'Materials', 'Flame', 'Typical use']}
          rows={[
            ['Soldered', 'Copper', 'Yes', 'Water supply, hydronic heating'],
            ['Brazed', 'Copper', 'Yes', 'Refrigeration, medical gas, large copper'],
            ['Solvent weld', 'PVC, CPVC, ABS', 'No', 'DWV, CPVC supply'],
            ['PEX crimp or expansion', 'PEX', 'No', 'Residential water supply'],
            ['Press', 'Copper, stainless', 'No', 'Supply in occupied buildings'],
            ['Threaded', 'Steel, brass', 'No', 'Gas piping, steel water lines'],
            ['Mechanical coupling', 'Cast iron, PVC', 'No', 'No-hub DWV, repairs'],
          ]}
        />
      </Panel>

      <Note tone="warn">{'Hot work needs a fire extinguisher at hand and a fire watch after the torch is off. See Plumbing Safety.'}</Note>
    </div>
  )
}
