import Image from 'next/image'
import { BatteryFull, Signal, Wifi } from 'lucide-react'
import { cn } from '@/lib/utils'

type DevicePhoneProps = {
  src: string
  alt: string
  /** Matches the top edge of the screenshot so the status bar blends into the app. */
  barColor: string
  priority?: boolean
  className?: string
}

export function DevicePhone({ src, alt, barColor, priority, className }: DevicePhoneProps) {
  return (
    <div className={cn('device-shell', className)}>
      <div className="device-phone">
      <div className="device-screen">
        <div
          aria-hidden="true"
          className="relative flex h-[11cqw] items-center justify-between px-[8cqw] text-[3.8cqw] font-semibold text-hero-foreground"
          style={{ background: barColor }}
        >
          <span className="font-sans tabular-nums">9:41</span>
          <span className="absolute left-1/2 top-[2.4cqw] h-[6.4cqw] w-[28cqw] -translate-x-1/2 rounded-full bg-device-island" />
          <span className="flex items-center gap-[1.4cqw]">
            <Signal className="size-[4cqw]" strokeWidth={2.5} />
            <Wifi className="size-[4cqw]" strokeWidth={2.5} />
            <BatteryFull className="size-[5.4cqw]" strokeWidth={2} />
          </span>
        </div>
        <Image
          src={src}
          alt={alt}
          width={1080}
          height={1920}
          priority={priority}
          sizes="(min-width: 1024px) 280px, 36vw"
          className="block h-auto w-full"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-[2cqw] left-1/2 z-10 h-[1.3cqw] w-[34cqw] -translate-x-1/2 rounded-full bg-hero-foreground/80"
        />
      </div>
      </div>
    </div>
  )
}
