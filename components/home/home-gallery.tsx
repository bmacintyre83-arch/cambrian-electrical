import Image from 'next/image'
import { PhoneThemeGallery } from '@/components/home/phone-theme-gallery'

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
            The same toolkit on Android phones, Android tablets, Chromebooks and Windows. Phones get a bottom tab bar
            and tablets get the full sidebar.
          </p>
        </div>

        <PhoneThemeGallery />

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
