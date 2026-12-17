import Image from 'next/image'
import { cn } from '@/lib/utils'

type Phone = { src: string; alt: string; glow?: 'accent' | 'primary'; featured?: boolean }

const PHONES: Phone[] = [
  { src: '/studbuddapps/math.png', alt: 'Electrical Kit scientific calculator screen', glow: 'accent' },
  { src: '/studbuddapps/ohms.png', alt: "Electrical Kit Ohm's law and power solver screen", featured: true },
  { src: '/studbuddapps/safety.png', alt: 'Electrical Kit electrical safety reference screen', glow: 'primary' },
]

function PhoneFrame({ src, alt, glow, featured }: Phone) {
  return (
    <figure
      className={cn(
        'relative shrink-0 rounded-4xl border border-border bg-card p-1.5 shadow-2xl',
        featured ? 'z-10 w-36 sm:w-56 md:w-64' : 'w-24 sm:w-44 md:w-52',
        glow === 'accent' && 'shadow-accent/30',
        glow === 'primary' && 'shadow-primary/30',
      )}
    >
      <Image
        src={src}
        alt={alt}
        width={1080}
        height={1920}
        sizes="(min-width: 768px) 256px, 160px"
        className="aspect-9/16 h-auto w-full rounded-3xl object-cover"
        priority={featured}
      />
    </figure>
  )
}

export function PhoneShowcase() {
  return (
    <div className="relative flex w-full items-end justify-center gap-3 sm:gap-6 md:gap-10">
      {PHONES.map((phone) => (
        <PhoneFrame key={phone.src} {...phone} />
      ))}
    </div>
  )
}
