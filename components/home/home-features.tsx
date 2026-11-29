import Image from 'next/image'

const FEATURES = [
  {
    title: 'Electrical math',
    body: 'A scientific calculator with metric prefixes, phasors, decibels and ready-made electrical examples.',
    image: { src: '/screenshots/electrical-math.jpg', width: 1280, height: 991, alt: 'Scientific calculator with DEG and RAD modes, trig and log keys, and electrical example problems' },
  },
  {
    title: 'Schematic symbols',
    body: 'Search 28 ANSI/IEEE 315 symbols, with the IEC 60617 version wherever they differ.',
    image: { src: '/screenshots/schematic-symbols.jpg', width: 1275, height: 994, alt: 'Schematic symbol reference with filters for sources, passive parts, switching, meters, semiconductors, wiring and control' },
  },
  {
    title: 'Safety on site',
    body: 'Key points on PPE, arc flash and lockout from the IHSA Construction Health and Safety Manual.',
    image: { src: '/screenshots/electrical-safety.jpg', width: 1278, height: 985, alt: 'Electrical safety page listing electrical hazards and everyday PPE requirements' },
  },
] as const

const FACTS = [
  { title: 'Works offline', body: 'The calculators, quizzes and symbols keep working with no signal.' },
  { title: 'No ads, no account', body: 'Nothing is tracked and you never have to sign up.' },
  { title: 'Every screen size', body: 'Phones, tablets and Windows PCs, in light or dark mode.' },
] as const

export function HomeFeatures() {
  return (
    <section aria-labelledby="inside" className="border-t border-border bg-card/40">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5 py-16 md:px-8 md:py-24">
        <h2 id="inside" className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
          {"What's inside"}
        </h2>

        <ul className="grid gap-10 md:grid-cols-3 md:gap-8">
          {FEATURES.map((feature) => (
            <li key={feature.title} className="flex flex-col gap-4">
              <div className="overflow-hidden rounded-lg border border-border bg-card">
                <Image
                  src={feature.image.src}
                  alt={feature.image.alt}
                  width={feature.image.width}
                  height={feature.image.height}
                  sizes="(min-width: 768px) 360px, 100vw"
                  className="h-auto w-full"
                />
              </div>
              <h3 className="text-lg font-semibold">{feature.title}</h3>
              <p className="text-pretty leading-relaxed text-muted-foreground">{feature.body}</p>
            </li>
          ))}
        </ul>

        <dl className="grid gap-6 border-t border-border pt-10 md:grid-cols-3 md:gap-8">
          {FACTS.map((fact) => (
            <div key={fact.title} className="flex flex-col gap-1">
              <dt className="font-semibold">{fact.title}</dt>
              <dd className="leading-relaxed text-muted-foreground">{fact.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
