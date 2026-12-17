'use client'

import { useState } from 'react'
import { Panel } from '@/components/toolkit/primitives'
import { Note, Segmented } from '../ui'

type Area = 'drains' | 'toilets' | 'heater' | 'pressure' | 'noise'

type Problem = { symptom: string; causes: string[]; checks: string[] }

const GUIDE: Record<Area, Problem[]> = {
  drains: [
    {
      symptom: 'Slow drain at one fixture',
      causes: ['Hair or grease in the trap', 'Clogged pop-up or stopper', 'Blocked or missing vent'],
      checks: ['Pull and clean the trap and stopper', 'Snake the trap arm', 'Listen for gurgling, which points to a vent problem'],
    },
    {
      symptom: 'Several fixtures backing up',
      causes: ['Blockage in the main building drain', 'Root intrusion in the sewer', 'Municipal sewer backup'],
      checks: ['Find the lowest fixture that backs up', 'Open the main cleanout carefully, standing aside', 'Camera the line after clearing it'],
    },
    {
      symptom: 'Sewer smell in the room',
      causes: ['Dry trap or floor drain', 'Failed wax ring', 'Loose AAV or cracked vent'],
      checks: ['Pour water into every unused drain', 'Rock the toilet to check the seal', 'Smoke test the system if the source stays hidden'],
    },
  ],
  toilets: [
    {
      symptom: 'Runs constantly',
      causes: ['Worn flapper', 'Fill valve set too high, water going into the overflow', 'Flapper chain too short'],
      checks: ['Put food colouring in the tank; colour in the bowl means a flapper leak', 'Set water 1 in below the overflow', 'Leave a little slack in the chain'],
    },
    {
      symptom: 'Weak flush',
      causes: ['Low tank water level', 'Clogged rim jets', 'Partial blockage in the trapway'],
      checks: ['Check the water line mark', 'Clean the rim holes with vinegar and wire', 'Use a closet auger'],
    },
    {
      symptom: 'Water at the base',
      causes: ['Failed wax ring', 'Loose closet bolts', 'Sweating tank or a leaking supply line'],
      checks: ['Dry everything and find where the water starts', 'Reset the toilet on a new ring', 'Tighten the supply nut a quarter turn'],
    },
  ],
  heater: [
    {
      symptom: 'No hot water (gas)',
      causes: ['Pilot out', 'Faulty thermocouple or flame sensor', 'Gas supply off'],
      checks: ['Follow the lighting label on the tank', 'Check the status light code', 'Confirm the gas valve is open'],
    },
    {
      symptom: 'Runs out fast',
      causes: ['Sediment buildup', 'Broken dip tube', 'Lower element failed (electric)'],
      checks: ['Flush the tank', 'Look for plastic bits in the aerators', 'Test the elements with a meter, power off'],
    },
    {
      symptom: 'T&P valve dripping',
      causes: ['Excess temperature', 'Thermal expansion in a closed system', 'Worn valve seat'],
      checks: ['Check the thermostat setting', 'Install or recharge the expansion tank', 'Replace the T&P valve; never plug it'],
    },
  ],
  pressure: [
    {
      symptom: 'Low pressure everywhere',
      causes: ['Failed or misadjusted PRV', 'Partly closed main valve', 'Corroded galvanized pipe'],
      checks: ['Put a gauge on a hose bib; aim for 40 to 80 psi', 'Open the main fully', 'Compare pressure before and after the PRV'],
    },
    {
      symptom: 'Low pressure at one fixture',
      causes: ['Clogged aerator or shower head', 'Debris in the cartridge', 'Kinked supply line'],
      checks: ['Remove and clean the aerator', 'Pull and flush the cartridge', 'Replace the supply line'],
    },
    {
      symptom: 'Pressure over 80 psi',
      causes: ['No PRV installed', 'PRV failed open'],
      checks: ['Install or replace the PRV', 'Add an expansion tank downstream of it'],
    },
  ],
  noise: [
    {
      symptom: 'Bang when a valve closes',
      causes: ['Water hammer from fast-closing valves', 'Loose pipe straps'],
      checks: ['Install water hammer arrestors near the valves', 'Strap the pipe properly', 'Lower the pressure if it is high'],
    },
    {
      symptom: 'Rumbling water heater',
      causes: ['Sediment boiling under the water'],
      checks: ['Flush the tank', 'Consider a softener in hard water areas'],
    },
    {
      symptom: 'Whistling or squealing',
      causes: ['Worn washer or cartridge', 'Partly closed valve', 'Undersized pipe causing high velocity'],
      checks: ['Find the fixture by shutting valves one at a time', 'Replace the worn part'],
    },
  ],
}

export function Troubleshooting() {
  const [area, setArea] = useState<Area>('drains')
  return (
    <div className="flex flex-col gap-6">
      <Panel title="Symptom finder" description="Pick a system, find the symptom, then work through the likely causes from most to least common.">
        <div className="flex flex-col gap-4">
          <Segmented
            label="System"
            value={area}
            onChange={setArea}
            options={[
              { value: 'drains', label: 'Drains' },
              { value: 'toilets', label: 'Toilets' },
              { value: 'heater', label: 'Water heater' },
              { value: 'pressure', label: 'Pressure' },
              { value: 'noise', label: 'Noise' },
            ]}
          />
          <div className="flex flex-col gap-3">
            {GUIDE[area].map((p) => (
              <details key={p.symptom} className="group rounded-lg border bg-background open:shadow-sm">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  {p.symptom}
                  <span aria-hidden="true" className="font-mono text-muted-foreground transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <div className="grid gap-4 border-t px-4 py-4 md:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <h4 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Likely causes</h4>
                    <ol className="flex flex-col gap-1.5 text-sm leading-relaxed">
                      {p.causes.map((c, i) => (
                        <li key={c} className="flex gap-2">
                          <span className="font-mono text-xs text-muted-foreground">{i + 1}</span>
                          {c}
                        </li>
                      ))}
                    </ol>
                  </div>
                  <div className="flex flex-col gap-2">
                    <h4 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Checks and fixes</h4>
                    <ul className="flex flex-col gap-1.5 text-sm leading-relaxed">
                      {p.checks.map((c) => (
                        <li key={c} className="flex gap-2">
                          <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </details>
            ))}
          </div>
        </div>
      </Panel>
      <Note>{'Start with the simplest, cheapest check. Shut off water, power or gas before opening anything up.'}</Note>
    </div>
  )
}
