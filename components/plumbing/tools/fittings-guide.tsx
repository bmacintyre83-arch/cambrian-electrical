'use client'

import { useState } from 'react'
import { Panel } from '@/components/toolkit/primitives'
import { InfoCard, Segmented } from '../ui'

type Category = 'dwv' | 'supply' | 'protection'

type Item = { name: string; use: string; watch?: string }

const ITEMS: Record<Category, Item[]> = {
  dwv: [
    {
      name: 'Sanitary tee',
      use: 'Brings a horizontal branch into a vertical stack. The curved inlet turns flow downward.',
      watch: 'Do not lay it on its back to join flat drains, and do not use it to turn vertical flow horizontal.',
    },
    {
      name: 'Wye',
      use: 'Joins a branch at 45°. Works for horizontal-to-horizontal and vertical-to-horizontal changes.',
    },
    {
      name: 'Combination wye and 1/8 bend (combo)',
      use: 'A wye with a built-in 45° turn. A smooth way to bring a branch into a horizontal drain at 90°.',
    },
    {
      name: 'Long-sweep 1/4 bend',
      use: 'A 90° turn with a large radius. Use it where flow changes from vertical to horizontal, such as the base of a stack.',
      watch: 'Short 1/4 bends (vent 90s) are generally for vents and for horizontal-to-vertical changes only.',
    },
    { name: '1/8 and 1/16 bends', use: '45° and 22½° turns. Two 1/8 bends make an offset or a gentler 90°.' },
    {
      name: 'Cleanout',
      use: 'A removable plug for clearing a blockage. Codes call for them at the base of stacks, at changes of direction and at set intervals on long runs.',
      watch: 'Keep cleanouts accessible and leave room to work a snake in.',
    },
    {
      name: 'P-trap',
      use: 'Holds a water seal that keeps sewer gas out of the building. Every fixture needs one unless it has an integral trap, like a toilet.',
      watch: 'S-traps and drum traps are not allowed under modern codes because they siphon easily.',
    },
    { name: 'Closet flange', use: 'Connects a water closet to the drain and anchors it to the floor.' },
    { name: 'Test tee', use: 'A tee with a removable cap, used to plug and test a section of DWV and to give cleanout access.' },
  ],
  supply: [
    { name: 'Tee, elbow and coupling', use: 'The basic pressure fittings for branching, turning and joining water lines.' },
    { name: 'Reducing coupling and bushing', use: 'Changes pipe size in a run. Reduce in the direction of flow.' },
    {
      name: 'Dielectric union',
      use: 'Joins copper to steel with an insulating gasket to slow galvanic corrosion.',
      watch: 'A brass fitting or nipple is often used instead where the code allows it.',
    },
    { name: 'Adapter (male or female)', use: 'Changes from a sweat, press or PEX joint to threads.' },
    {
      name: 'Water hammer arrestor',
      use: 'A sealed air chamber with a piston that absorbs the shock from quick-closing valves on washers and dishwashers.',
    },
  ],
  protection: [
    { name: 'Ball valve', use: 'Quarter-turn shut-off. Full port types give little flow restriction. The usual choice for isolation.' },
    { name: 'Gate valve', use: 'Full open or full closed isolation. Not for throttling: a partly open gate wears and chatters.' },
    { name: 'Globe valve', use: 'Built for throttling flow. Expect more pressure loss than a ball or gate valve.' },
    { name: 'Check valve', use: 'Lets water flow in one direction only. Swing and spring types are both common.' },
    {
      name: 'Pressure-reducing valve (PRV)',
      use: 'Drops street pressure to a safe building pressure, commonly set between 50 and 70 psi.',
      watch: 'A PRV makes a closed system. Plan for thermal expansion with an expansion tank.',
    },
    {
      name: 'Temperature and pressure relief valve',
      use: 'Opens on a water heater at 150 psi or 210 °F so the tank cannot explode.',
      watch: 'Pipe the discharge full size to a safe spot near the floor. Never cap or reduce it.',
    },
    { name: 'Thermal expansion tank', use: 'Takes up the water that expands as it heats in a closed system, so the T&P valve does not drip.' },
    { name: 'Atmospheric vacuum breaker (AVB)', use: 'Backsiphonage protection only. It cannot have a shut-off downstream or stay under constant pressure.' },
    { name: 'Pressure vacuum breaker (PVB)', use: 'Backsiphonage protection that can stay under continuous pressure. Common on irrigation.' },
    { name: 'Double check valve assembly (DCVA)', use: 'Two checks in series for low-hazard backpressure and backsiphonage.' },
    {
      name: 'Reduced pressure principle assembly (RP)',
      use: 'The highest level of mechanical backflow protection, for high-hazard connections such as boilers with chemicals.',
      watch: 'It discharges water when it trips. Install it where it can drain and where a tester can reach it.',
    },
  ],
}

export function FittingsGuide() {
  const [category, setCategory] = useState<Category>('dwv')

  return (
    <div className="flex flex-col gap-6">
      <Segmented
        label="Category"
        value={category}
        onChange={setCategory}
        options={[
          { value: 'dwv', label: 'Drain, waste & vent' },
          { value: 'supply', label: 'Water supply' },
          { value: 'protection', label: 'Valves & backflow' },
        ]}
      />
      <Panel title={category === 'dwv' ? 'DWV fittings' : category === 'supply' ? 'Supply fittings' : 'Valves and protection devices'}>
        <div className="grid gap-3 lg:grid-cols-2">
          {ITEMS[category].map((item) => (
            <InfoCard key={item.name} title={item.name}>
              <p>{item.use}</p>
              {item.watch && (
                <p className="border-l-2 border-accent pl-3 text-foreground">
                  <span className="font-medium">{'Watch for: '}</span>
                  {item.watch}
                </p>
              )}
            </InfoCard>
          ))}
        </div>
      </Panel>
    </div>
  )
}
