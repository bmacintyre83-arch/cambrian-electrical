import Image from 'next/image'

const PHONE_SHOTS = [
  { src: '/screenshots/phone/ohms.png', caption: "Ohm's Law", alt: "Ohm's Law solver on a phone, solving 12 V and 250 mA" },
  { src: '/screenshots/phone/math.png', caption: 'Electrical Math', alt: 'Scientific calculator with DEG and RAD modes on a phone' },
  { src: '/screenshots/phone/resistor.png', caption: 'Colour Code', alt: 'Resistor colour code decoder showing yellow, violet and red bands on a phone' },
  { src: '/screenshots/phone/symbols.png', caption: 'Schematic Symbols', alt: 'Searchable schematic symbol reference with category filters on a phone' },
  { src: '/screenshots/phone/questions.png', caption: 'Study Questions', alt: 'Electrical safety practice quiz on a phone' },
  { src: '/screenshots/phone/safety.png', caption: 'Electrical Safety', alt: 'Electrical hazards key points from the IHSA manual on a phone' },
] as const

const TABLET_SHOTS = [
  { src: '/screenshots/tablet/residential.png', caption: 'Residential Wiring', alt: 'Single dwelling service load calculator under CEC Rule 8-200 on a tablet' },
  { src: '/screenshots/tablet/symbols.png', caption: 'Schematic Symbols', alt: 'Schematic symbol grid with sidebar navigation on a tablet' },
  { src: '/screenshots/tablet/questions.png', caption: 'Study Questions', alt: 'Study question topics beside a multiple-choice quiz on a tablet' },
] as const

export function HomeGallery() {
  return (
    <section aria-labelledby="gallery" className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-5 py-16 md:px-8 md:py-24">
        <div className="flex flex-col gap-3">
          <h2 id="gallery" className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            Made for the screen in your pocket
          </h2>
          <p className="max-w-2xl text-pretty leading-relaxed text-muted-foreground">
            The same toolkit on Android phones, iPhone, iPad, Android tablets and Windows. Phones get a bottom tab bar
            and tablets get the full sidebar.
          </p>
        </div>

        <div className="flex flex-col gap-5">
          <h3 className="font-mono text-xs uppercase tracking-widest text-accent">Phone</h3>
          <ul className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 lg:grid-cols-6">
            {PHONE_SHOTS.map((shot) => (
              <li key={shot.src} className="flex w-44 shrink-0 snap-start flex-col gap-3 md:w-auto">
                <div className="overflow-hidden rounded-3xl border-4 border-secondary bg-card shadow-lg shadow-primary/10">
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    width={1080}
                    height={1920}
                    sizes="(min-width: 1024px) 170px, (min-width: 768px) 30vw, 176px"
                    className="h-auto w-full"
                  />
                </div>
                <p className="text-sm text-muted-foreground">{shot.caption}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-5">
          <h3 className="font-mono text-xs uppercase tracking-widest text-accent">Tablet</h3>
          <ul className="grid gap-8 md:grid-cols-3 md:gap-6">
            {TABLET_SHOTS.map((shot) => (
              <li key={shot.src} className="flex flex-col gap-3">
                <div className="overflow-hidden rounded-2xl border-[6px] border-secondary bg-card shadow-lg shadow-primary/10">
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    width={1920}
                    height={1200}
                    sizes="(min-width: 768px) 360px, 100vw"
                    className="h-auto w-full"
                  />
                </div>
                <p className="text-sm text-muted-foreground">{shot.caption}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
