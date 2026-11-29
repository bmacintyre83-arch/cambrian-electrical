'use client'

import Image from 'next/image'
import { Moon, Sun } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'

type Theme = 'dark' | 'light'

const PHONE_SHOTS = [
  { id: 'ohms', caption: "Ohm's Law", alt: "Ohm's Law solver with 12 V and 250 mA entered" },
  { id: 'resistor', caption: 'Colour Code', alt: 'Resistor colour code decoder showing yellow, violet and red bands' },
  { id: 'symbols', caption: 'Schematic Symbols', alt: 'Searchable schematic symbol reference with category filters' },
  { id: 'questions', caption: 'Study Questions', alt: 'Electrical safety practice quiz' },
  { id: 'math', caption: 'Electrical Math', alt: 'Scientific calculator with engineering prefixes' },
  { id: 'safety', caption: 'Electrical Safety', alt: 'Electrical hazard key points from the IHSA manual' },
] as const

const THEMES = [
  { value: 'dark', label: 'Dark', Icon: Moon },
  { value: 'light', label: 'Light', Icon: Sun },
] as const

export function PhoneThemeGallery() {
  const [theme, setTheme] = useState<Theme>('dark')

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-2">
          <h3 className="font-mono text-xs uppercase tracking-widest text-accent">Phone</h3>
          <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">
            Dark for the site at night, light for the classroom. It follows your device or you pick in Settings.
          </p>
        </div>
        <div role="group" aria-label="Screenshot theme" className="flex w-fit gap-1 rounded-lg border border-border bg-secondary p-1">
          {THEMES.map(({ value, label, Icon }) => (
            <button
              key={value}
              type="button"
              aria-pressed={theme === value}
              onClick={() => setTheme(value)}
              className={cn(
                'flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
                theme === value ? 'bg-hero text-hero-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground',
              )}
            >
              <Icon className="size-4" aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>
      </div>

      <ul className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 lg:grid-cols-6">
        {PHONE_SHOTS.map((shot) => (
          <li key={shot.id} className="flex w-44 shrink-0 snap-start flex-col gap-3 md:w-auto">
            <div
              className={cn(
                'overflow-hidden rounded-[1.75rem] border-[5px] shadow-xl transition-colors',
                theme === 'dark' ? 'border-hero bg-hero shadow-hero/30' : 'border-secondary bg-card shadow-primary/10',
              )}
            >
              <Image
                key={`${theme}-${shot.id}`}
                src={`/screenshots/phone/${theme}/${shot.id}.png`}
                alt={`${shot.alt}, ${theme} theme`}
                width={1080}
                height={1920}
                sizes="(min-width: 1024px) 170px, (min-width: 768px) 30vw, 176px"
                className="h-auto w-full animate-in fade-in duration-300"
              />
            </div>
            <p className="text-sm font-medium">{shot.caption}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
