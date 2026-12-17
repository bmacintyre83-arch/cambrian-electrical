import { Panel } from '@/components/toolkit/primitives'
import { Note, Photo } from '../ui'

const TOOLS = [
  {
    title: 'Pipe wrenches',
    src: '/plumbing/content/tool-pipe-wrench.webp',
    alt: 'A red cast iron pipe wrench and a smaller aluminium pipe wrench on a workbench',
    use: 'Grip and turn threaded steel pipe and fittings. The jaw bites as you pull toward the open side.',
    tips: [
      'Use two wrenches: one to hold the fitting, one to turn the pipe.',
      'Aluminium wrenches weigh about 40% less, which matters overhead.',
      'Never use one on chrome or soft brass. The teeth will chew it up.',
    ],
  },
  {
    title: 'Cutters and reamers',
    src: '/plumbing/content/tool-tubing-cutter.webp',
    alt: 'A tubing cutter on copper pipe beside a mini cutter, a reamer and a ratcheting PVC cutter',
    use: 'Make square, clean cuts in copper, PEX and plastic pipe, then remove the burr.',
    tips: [
      'Tighten the copper cutter a quarter turn per revolution. Forcing it flattens the pipe.',
      'Always ream copper. A burr creates turbulence that erodes the pipe from inside.',
      'Chamfer plastic DWV pipe so the cement is not scraped off on insertion.',
    ],
  },
  {
    title: 'Soldering kit',
    src: '/plumbing/content/tool-torch.webp',
    alt: 'A propane torch, lead-free solder, flux, emery cloth and a fitting brush',
    use: 'Sweat copper joints with heat, flux and lead-free solder.',
    tips: [
      'Use lead-free solder on every potable water line. Lead solder has been banned for decades.',
      'Clean both the pipe and the inside of the fitting until they are bright.',
      'Heat the fitting, not the solder. Solder flows toward the heat.',
    ],
  },
  {
    title: 'PEX tools',
    src: '/plumbing/content/tool-pex.webp',
    alt: 'A PEX crimp tool, an expansion tool, red and blue PEX coils and brass fittings',
    use: 'Join cross-linked polyethylene tubing with crimp rings, cinch clamps or expansion fittings.',
    tips: [
      'Check every crimp with the go/no-go gauge.',
      'Expansion fittings only work with PEX-A tubing.',
      'Keep PEX out of sunlight. UV damages it in weeks.',
    ],
  },
  {
    title: 'Press tools',
    src: '/plumbing/content/tool-press.webp',
    alt: 'A battery press tool with jaws and several copper press fittings',
    use: 'Join copper or stainless steel without a flame using O-ring press fittings.',
    tips: [
      'Mark insertion depth on the pipe so you can see it is fully seated.',
      'Match the jaw profile to the fitting manufacturer.',
      'Ideal where hot work permits are hard to get, such as occupied buildings.',
    ],
  },
  {
    title: 'Drain cleaning',
    src: '/plumbing/content/tool-drain.webp',
    alt: 'A drum drain auger, a closet auger and a flange plunger',
    use: 'Clear blockages in traps, branches and toilets.',
    tips: [
      'Use a closet auger on toilets. A standard snake can scratch the porcelain.',
      'Wear gloves and eye protection. A cable under tension can whip back.',
      'Ask what has been poured down the drain before you start.',
    ],
  },
  {
    title: 'Test equipment',
    src: '/plumbing/content/tool-test.webp',
    alt: 'A pressure test gauge, an inflatable drain test plug and a digital manometer',
    use: 'Prove supply, drain and gas systems are tight before they are covered.',
    tips: [
      'Supply lines are usually tested with water at or above working pressure.',
      'Test balls seal the stack for a water or air test of DWV.',
      'A manometer reads low gas pressures in inches of water column.',
    ],
  },
  {
    title: 'Everyday hand tools',
    src: '/plumbing/content/tool-hand.webp',
    alt: 'A basin wrench, tongue-and-groove pliers, an adjustable wrench, a torpedo level and a tape measure',
    use: 'The tools in every plumber’s bag for fixtures, trim and layout.',
    tips: [
      'A basin wrench reaches faucet nuts behind the sink bowl.',
      'Check grade with a torpedo level marked for 1/4 inch per foot.',
      'Wrap chrome nuts with tape before you grab them with pliers.',
    ],
  },
]

export function TradeTools() {
  return (
    <div className="flex flex-col gap-6">
      <Panel title="Tools of the trade" description="What each tool is for, plus the habits that keep joints tight and hands safe.">
        <div className="grid gap-4 md:grid-cols-2">
          {TOOLS.map((t) => (
            <article key={t.title} className="flex flex-col gap-3 rounded-lg border bg-background p-3">
              <Photo src={t.src} alt={t.alt} />
              <div className="flex flex-col gap-2 px-1 pb-1">
                <h4 className="font-medium leading-snug">{t.title}</h4>
                <p className="text-sm leading-relaxed text-muted-foreground text-pretty">{t.use}</p>
                <ul className="flex flex-col gap-1.5 text-sm leading-relaxed">
                  {t.tips.map((tip) => (
                    <li key={tip} className="flex gap-2">
                      <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </Panel>
      <Note>{'Inspect tools before each use. Replace worn wrench jaws, cracked torch hoses and frayed drain cables instead of working around them.'}</Note>
    </div>
  )
}
