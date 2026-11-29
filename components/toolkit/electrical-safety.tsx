import { ExternalLink } from 'lucide-react'
import { Panel } from './primitives'

type Topic = { title: string; chapter: string; points: string[] }

const TOPICS: Topic[] = [
  {
    title: 'Electrical hazards',
    chapter: 'Ch. 26',
    points: [
      'An electrical hazard is any condition where you could contact an energized conductor or be exposed to an arc flash, thermal burn, or blast.',
      'The two ways electricity injures workers are electric shock and arc flash.',
      'A shock can make you jump or fall, lock your grip on a conductor, tear muscles, cause internal burns, or stop your heart.',
      'As little as 30 mA can stop breathing. A 15 A household circuit carries many times a lethal current.',
      'The hazard is only removed at the source (de-energize) or along the path (insulation or barrier). PPE alone leaves the hazard in place for everyone nearby.',
      'Only a licensed electrician (309A or 309C, within scope) may connect, maintain, or modify electrical equipment. Anyone may plug in or unplug a cord.',
    ],
  },
  {
    title: 'Everyday PPE',
    chapter: 'Ch. 26',
    points: [
      'CSA Class E hard hat, rated for 20,000 V phase-to-ground.',
      'CSA Grade 1 boots with the white label and orange omega, which means dielectric (shock) protection in dry conditions.',
      'Inner and outer clothing of flame-resistant fabric such as cotton or wool. Synthetics like nylon and polyester melt into skin.',
      'Remove watches, rings, neck chains, and anything else that can conduct.',
      'CSA Class 1 safety glasses with side shields or a wrap-around style.',
    ],
  },
  {
    title: 'Rubber gloves & insulating gear',
    chapter: 'Ch. 26',
    points: [
      'Wear insulating rubber gloves with leather protectors over them. Never wear rubber gloves inside out.',
      'Air-test (inflate) and visually inspect gloves and protectors for holes, tears, and wear before every use.',
      'Class 00: 500 V · Class 0: 1,000 V · Class 1: 7,500 V · Class 2: 17,000 V · Class 3: 26,500 V · Class 4: 36,000 V (max AC use).',
      'The leather protector cuff must be shorter than the rubber cuff: 13 mm for Class 00 and 0, rising to 102 mm for Class 4.',
      'Class 1 to 4 gloves need a dielectric test every 3 months in service, or every 6 months if not in service.',
      'Clean gloves with mild soap and warm water. Store them away from heat, sunlight, oil, moisture, and sharp tools.',
      'Rubber mats and blankets must be rated for the voltage. Store mats dry and inspect them for punctures.',
      'Insulated hand tools are rated for under 1,000 V. Do not use them in rain, fog, or snow, and still wear rubber gloves.',
    ],
  },
  {
    title: 'Arc flash',
    chapter: 'Ch. 26',
    points: [
      'An arc flash is an explosive release of heat and light when current jumps between conductors or to ground.',
      'It produces heat that vapourizes metal, blinding light, a blast over 140 dB, flying shrapnel, and molten copper droplets.',
      'Causes include accidental contact, wiring errors, poor maintenance, failed insulation, dust or moisture, dropped objects, and wrong tools.',
      'You can be exposed just by being close to energized equipment, even if you are not working on it. Low voltage can still kill.',
      'The arc flash boundary is where incident energy equals 1.2 cal/cm², the threshold for a survivable second-degree burn.',
      'Read the Arc Flash & Shock Hazard label on the equipment for the boundaries and required PPE category.',
      'Example: a 240 V panel has a 19 in. boundary, so testing it at 18 in. needs Category 1 PPE: 4 cal/cm² AR shirt and pants, AR balaclava, arc-rated face shield, safety glasses, Class 00 or 0 gloves, and ear inserts.',
      'Arc flash face shields must be arc-rated. Regular plastic shields melt. Always wear safety glasses underneath.',
      'Stand as far back as possible, and stand to the side when opening an electrical enclosure door.',
    ],
  },
  {
    title: 'Working on energized equipment',
    chapter: 'Ch. 26',
    points: [
      'The rule is to disconnect the power and discharge stored energy first (O. Reg. 213/91, s. 190).',
      'Live work is allowed only if disconnecting is not reasonably possible, if disconnecting a 600 V or less system would create a greater hazard, or if the work is diagnostic testing only.',
      'Testing with a meter counts as working on energized equipment and needs full PPE.',
      'For equipment over 400 A and over 200 V, or over 200 A and over 300 V, the owner must also provide maintenance records that are kept on site.',
      'Written procedures for live work must be in place and explained to you before you start.',
      'A competent worker trained in rescue and CPR must be watching live work (except diagnostic testing or under 300 V).',
      'Complete a risk assessment first. The best protection is always to eliminate the hazard.',
      'Repair or permanently disconnect defective equipment (OESC 2-300).',
    ],
  },
  {
    title: 'Lockout & tagging',
    chapter: 'Ch. 27',
    points: [
      'Identify every energy source, not just electrical: mechanical, stored (capacitors, springs), hydraulic, pneumatic, thermal, and chemical.',
      'Check drawings for backup, emergency, remote, interlocked, and timer-activated sources.',
      'Notify everyone affected (other trades, operators, incoming shifts) before you shut down.',
      'The disconnect is not protecting you until your own personal lock is on it. Keep your key. Only you hold it.',
      'Use a multi-lock adapter when several workers lock out the same device.',
      'Pulling a fuse is not lockout. Remove the fuse and lock the box.',
      'Attach a non-conductive tag with your name, employer, date, and reason. A tag is information, not protection.',
      'Verify zero energy: make sure everyone is clear, try to start the equipment, then test that all circuits are de-energized.',
      'When finished, confirm all personnel are clear, remove only your own lock and tag, notify others, and record the time power was restored.',
      'Steps: locate, identify sources, determine parts, choose methods, notify, shut down, lock, tag, verify, work, communicate, restore, return control, record.',
    ],
  },
  {
    title: 'Testing with a multimeter',
    chapter: 'Ch. 26',
    points: [
      'Meters fail from leads in the wrong jacks, the wrong function setting, voltage spikes, low ratings, contamination, or uncertified meters.',
      'Use only meters with a CSA (or equivalent) mark and a CAT III or CAT IV rating, with leads rated the same or higher.',
      'Use fused leads rated for the available fault current: 200 kA preferred, 30 kA minimum. Never use automotive fuses.',
      'Watch for meters rated for other countries, such as 550 V.',
      'Wipe the meter and leads clean before use. Connect to ground first and disconnect from ground last.',
      'Live-dead-live: test a known live source, test the locked-out circuit, then re-test the known source. A blown internal fuse reads zero.',
      'When the value is unknown, start on the highest range and work down. Moisture and cold affect accuracy.',
    ],
  },
  {
    title: 'Overhead powerlines',
    chapter: 'Ch. 26',
    points: [
      'Minimum distance: 3 m (10 ft) for 750 V to 150 kV, 4.5 m (15 ft) up to 250 kV, and 6 m (20 ft) over 250 kV.',
      'Wind can swing lines, hoist lines, and loads into the limit of approach.',
      'Many contacts involve lower-voltage service drops close to the ground. Ladders, scaffolds, and lifts hit lines too.',
      'If equipment could encroach, there must be written procedures, warning devices, DANGER signs, written notice to the operator, and a dedicated signaller.',
      'Check the voltage on the pole and call the utility. Have lines moved, de-energized, or covered (rubberized) where possible.',
      'If equipment contacts a line, stay on it. Do not touch the machine and the ground at the same time.',
      'If you must leave because of fire, jump clear with feet together and shuffle or hop away. Do not take big steps.',
      'Keep everyone away from the machine and load. Reclosers may re-energize the line two or three times.',
      'Call the utility and stay put until they confirm the line is dead. Report every contact.',
    ],
  },
  {
    title: 'Buried & embedded cables',
    chapter: 'Ch. 26',
    points: [
      'Most underground contacts happen when digging starts before locates, locates are wrong, or machines are used instead of hand digging.',
      'Call Ontario One Call (1-800-400-2255) and get all services located and marked before excavating.',
      'Mark lines on the drawings used for digging and post signs along the route.',
      'If power cannot be shut off, the owner of the service must supervise uncovering the line.',
      'For concrete, provide sleeves before the pour, mark lines on drilling drawings, and x-ray slabs before coring.',
    ],
  },
  {
    title: 'Temporary power, GFCIs & generators',
    chapter: 'Ch. 26',
    points: [
      'Temporary wiring follows OESC Section 76. It must be inspected when installed and checked regularly.',
      'Keep temporary installations separate from permanent circuits. Protect feeders from damage, with overcurrent protection and a disconnect.',
      'Mount panels on a solid vertical surface, out of standing water, within easy reach, with nothing blocking the front.',
      'Temporary power switches must never be locked ON, and must be in a lockable enclosure.',
      'Cords and receptacles for tools used outdoors or in wet locations need a Class A GFCI. Use an in-line GFCI if none is built in.',
      'A GFCI trips when it detects a difference between the line and neutral current, which means current is leaking to ground.',
      'Ground portable generators per the manufacturer, run them outdoors only (carbon monoxide), and test the GFCI after grounding.',
      'Use only generators labelled NEUTRAL FLOATING or NEUTRAL BONDED TO FRAME. Rentals for tool use should be neutral-bonded.',
    ],
  },
  {
    title: 'Grounding & induction',
    chapter: 'Ch. 26',
    points: [
      'Grounding gives fault current a path to earth during shorts, surges, and lightning.',
      'Attach temporary grounds to the de-energized circuit on all phases and leave them in place until the work is done.',
      'A nearby circuit can induce voltage in a dead conductor. Temporary grounds prevent this.',
      'Temporary ground cables must be the same size as the circuit conductors.',
      'Equipotential bonding ties exposed metal together so there is no voltage difference between parts you can touch.',
    ],
  },
  {
    title: 'Ladders near electricity',
    chapter: 'Ch. 20',
    points: [
      'Use non-conductive ladders (fibreglass or wood) for electrical work.',
      'Never use aluminum or other metal ladders near live equipment or powerlines.',
      'Look up for overhead lines before raising any straight or extension ladder.',
      'Do not let a ladder, scaffold, or platform lean or drift toward a powerline.',
    ],
  },
  {
    title: 'Reporting incidents',
    chapter: 'Ch. 26',
    points: [
      'Report every incident, however minor, to your supervisor right away and keep a record on site.',
      'Do not disturb the scene or remove tools and equipment involved in a reportable incident.',
      'Contact with a powerline of 750 V or more must be reported to the ESA, with written notice to the MLITSD, JHSC or HSR, and the union.',
      'A death or critical injury requires a written report under OHSA s. 51.',
      'Critical injury includes being unconscious, substantial blood loss, a broken arm or leg, an amputation, major burns, or loss of sight in an eye.',
    ],
  },
]

const SOURCE_URL = 'https://www.ihsa.ca/resources/health_safety_manual.aspx'

export function ElectricalSafety() {
  return (
    <div className="flex flex-col gap-6">
      {TOPICS.map((topic) => (
        <Panel key={topic.title} title={topic.title} description={`IHSA Construction Health and Safety Manual, ${topic.chapter}`}>
          <ul className="flex flex-col gap-2.5">
            {topic.points.map((point) => (
              <li key={point} className="flex gap-3 text-sm leading-relaxed">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                <span className="text-pretty">{point}</span>
              </li>
            ))}
          </ul>
        </Panel>
      ))}

      <p className="text-sm leading-relaxed text-muted-foreground">
        Summarized from the{' '}
        <a
          href={SOURCE_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 font-medium text-foreground underline underline-offset-4 hover:text-primary"
        >
          IHSA Construction Health and Safety Manual
          <ExternalLink aria-hidden="true" className="size-3.5" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>{' '}
        (2024 ed.). Ontario regulations apply. Always follow your site&apos;s written procedures.
      </p>
    </div>
  )
}
