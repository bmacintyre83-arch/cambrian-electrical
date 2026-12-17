'use client'

import { useState } from 'react'
import { Panel } from '@/components/toolkit/primitives'
import { Note, Photo, Segmented, Steps } from '../ui'

type Emergency = 'gas' | 'burst' | 'sewage' | 'confined' | 'burn'

const PLAYBOOK: Record<
  Emergency,
  { title: string; photo: string; alt: string; doNow: string[]; never: string[] }
> = {
  gas: {
    title: 'Gas leak or rotten egg smell',
    photo: '/plumbing/content/hazard-gas-leak.webp',
    alt: 'A technician spraying leak detection solution on a gas pipe joint, with bubbles forming at the fitting',
    doNow: [
      'Stop work. Do not touch switches, phones or anything that can spark.',
      'Get everyone out of the building and leave the door open.',
      'From outside and well away, call 911 and the gas utility.',
      'Shut the gas off at the meter only if it is safe and you are trained.',
      'Do not go back in until the utility says it is safe.',
    ],
    never: ['Use an open flame to find a leak', 'Start a vehicle parked next to the building'],
  },
  burst: {
    title: 'Burst pipe or major leak',
    photo: '/plumbing/content/hazard-scald.webp',
    alt: 'Hot water steaming from an open valve in a mechanical room',
    doNow: [
      'Shut the main water valve, or the curb stop if the main fails.',
      'If water reaches outlets, panels or appliances, shut power at the panel only from a dry spot.',
      'Open the lowest faucet to drain the system.',
      'Shut off and drain the water heater if its supply is affected; turn off its gas or power first.',
      'Photograph the damage before clean-up for the insurer.',
    ],
    never: ['Walk into standing water when the power may be live'],
  },
  sewage: {
    title: 'Sewage backup',
    photo: '/plumbing/content/hazard-sewage.webp',
    alt: 'A plumber wearing gloves and a face shield clearing a floor drain',
    doNow: [
      'Stop all water use in the building.',
      'Put on gloves, eye protection and boots before entering.',
      'Open the main cleanout slowly and stand to the side.',
      'Clear the line, then disinfect every surface the sewage touched.',
      'Wash your hands before eating, drinking or smoking.',
    ],
    never: ['Use bare hands', 'Mix bleach with ammonia-based cleaners'],
  },
  confined: {
    title: 'Worker down in a confined space',
    photo: '/plumbing/content/hazard-confined-space.webp',
    alt: 'An open manhole with a rescue tripod and winch, surrounded by traffic cones',
    doNow: [
      'Do not enter. Most confined-space deaths are would-be rescuers.',
      'Call 911 and the site rescue team.',
      'Use the tripod and retrieval line to pull the worker out if they are attached.',
      'Ventilate the space with forced air if you can do it from outside.',
      'Give the gas readings and the space type to responders.',
    ],
    never: ['Enter without a gas monitor, breathing air and a trained attendant'],
  },
  burn: {
    title: 'Burn or scald',
    photo: '/plumbing/content/hazard-hot-work.webp',
    alt: 'A plumber brazing copper with a torch behind a fire blanket, with an extinguisher nearby',
    doNow: [
      'Remove the person from the heat source.',
      'Cool the burn under cool running water for 20 minutes.',
      'Remove rings and tight items before swelling starts.',
      'Cover loosely with a clean, non-fluffy dressing.',
      'Call 911 for large, deep, facial or electrical burns.',
    ],
    never: ['Put ice, butter or ointment on a fresh burn', 'Pop blisters'],
  },
}

export function EmergencyResponse() {
  const [type, setType] = useState<Emergency>('gas')
  const play = PLAYBOOK[type]
  return (
    <div className="flex flex-col gap-6">
      <Panel title="What to do right now" description="Step-by-step response for the emergencies plumbers meet most often.">
        <div className="flex flex-col gap-5">
          <Segmented
            label="Emergency"
            value={type}
            onChange={setType}
            options={[
              { value: 'gas', label: 'Gas leak' },
              { value: 'burst', label: 'Burst pipe' },
              { value: 'sewage', label: 'Sewage' },
              { value: 'confined', label: 'Worker down' },
              { value: 'burn', label: 'Burn' },
            ]}
          />
          <div className="grid gap-5 md:grid-cols-2">
            <Photo src={play.photo} alt={play.alt} />
            <div className="flex flex-col gap-4">
              <h4 className="text-lg font-semibold leading-snug text-balance">{play.title}</h4>
              <Steps items={play.doNow} />
              <div className="flex flex-col gap-2 rounded-lg border border-destructive/40 bg-destructive/5 p-4">
                <span className="font-mono text-[11px] font-medium uppercase tracking-widest text-destructive">Never</span>
                <ul className="flex flex-col gap-1.5 text-sm leading-relaxed">
                  {play.never.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Panel>

      <Panel title="Before every job" description="Know these before you start, so you are not looking for them in an emergency.">
        <ul className="grid gap-3 text-sm leading-relaxed sm:grid-cols-2">
          {[
            'Where the main water shutoff and curb stop are',
            'Where the gas meter valve is, and that you have the wrench',
            'Where the electrical panel is',
            'The site address to give 911',
            'Where the first aid kit, eyewash and fire extinguisher are',
            'Who on site has first aid training',
          ].map((p) => (
            <li key={p} className="flex gap-2 rounded-lg border bg-background p-3">
              <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
              {p}
            </li>
          ))}
        </ul>
      </Panel>

      <Note tone="warn">{'This is a quick reference, not training. Follow your employer’s emergency plan and take a recognised first aid course.'}</Note>
    </div>
  )
}
