'use client'

import { useRef } from 'react'
import { Check, Monitor, Moon, Settings, Sun, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { closeDialog, openDialog } from '@/lib/dialog'
import { setThemePreference, useThemePreference, type ThemePreference } from '@/lib/theme'

const OPTIONS: { value: ThemePreference; label: string; hint: string; Icon: typeof Sun }[] = [
  { value: 'light', label: 'Light', hint: 'Default', Icon: Sun },
  { value: 'dark', label: 'Dark', hint: 'Crawl spaces and night calls', Icon: Moon },
  { value: 'system', label: 'System', hint: 'Follow Windows / device', Icon: Monitor },
]

export function PlumbingSettings() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const preference = useThemePreference()

  return (
    <>
      <button
        type="button"
        onClick={() => openDialog(dialogRef.current)}
        className="flex size-10 items-center justify-center rounded-full border border-primary-foreground/15 bg-primary-foreground/10 text-primary-foreground transition-colors hover:bg-primary-foreground/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <Settings aria-hidden="true" className="size-5" />
        <span className="sr-only">Settings</span>
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="plumbing-settings-title"
        onClick={(e) => {
          if (e.target === dialogRef.current) closeDialog(dialogRef.current)
        }}
        className="m-auto w-[min(24rem,calc(100vw-1.5rem))] rounded-2xl border bg-card p-0 text-card-foreground shadow-2xl backdrop:bg-primary/50 backdrop:backdrop-blur-sm"
      >
        <div className="flex flex-col gap-4 p-5">
          <div className="flex items-center justify-between gap-3">
            <h2 id="plumbing-settings-title" className="text-base font-semibold">
              Appearance
            </h2>
            <button
              type="button"
              onClick={() => closeDialog(dialogRef.current)}
              className="flex size-10 items-center justify-center rounded-full text-muted-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X aria-hidden="true" className="size-5" />
              <span className="sr-only">Close</span>
            </button>
          </div>
          <div role="radiogroup" aria-label="Theme" className="flex flex-col gap-2">
            {OPTIONS.map(({ value, label, hint, Icon }) => {
              const selected = preference === value
              return (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setThemePreference(value)}
                  className={cn(
                    'flex items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                    selected ? 'border-primary bg-primary/5' : 'hover:bg-muted',
                  )}
                >
                  <Icon aria-hidden="true" className="size-5 shrink-0 text-primary" />
                  <span className="flex flex-1 flex-col">
                    <span className="text-sm font-medium">{label}</span>
                    <span className="text-xs text-muted-foreground">{hint}</span>
                  </span>
                  {selected && <Check aria-hidden="true" className="size-4 text-primary" />}
                </button>
              )
            })}
          </div>
        </div>
      </dialog>
    </>
  )
}
