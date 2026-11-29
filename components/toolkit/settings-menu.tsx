'use client'

import { useRef } from 'react'
import { Check, Monitor, Moon, Settings, Sun, X } from 'lucide-react'
import { OhmBoltLogo } from './brand-logo'
import {
  setHeaderColor,
  setThemePreference,
  useHeaderColor,
  useThemePreference,
  type HeaderColor,
  type ThemePreference,
} from '@/lib/theme'
import { closeDialog, openDialog } from '@/lib/dialog'

const HEADER_OPTIONS: { value: HeaderColor; label: string }[] = [
  { value: 'navy', label: 'Navy' },
  { value: 'charcoal', label: 'Charcoal' },
  { value: 'copper', label: 'Copper' },
  { value: 'forest', label: 'Forest' },
  { value: 'crimson', label: 'Crimson' },
  { value: 'surface', label: 'Match page' },
]

const OPTIONS: { value: ThemePreference; label: string; hint: string; Icon: typeof Sun }[] = [
  { value: 'system', label: 'System', hint: 'Match this device', Icon: Monitor },
  { value: 'light', label: 'Light', hint: 'Bright surfaces', Icon: Sun },
  { value: 'dark', label: 'Dark', hint: 'Easier at night', Icon: Moon },
]

export function SettingsMenu() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const preference = useThemePreference()
  const headerColor = useHeaderColor()

  return (
    <>
      <button
        type="button"
        onClick={() => openDialog(dialogRef.current)}
        className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground transition-colors hover:bg-primary-foreground/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <Settings aria-hidden="true" className="size-5" />
        <span className="sr-only">Settings</span>
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="settings-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) closeDialog(e.currentTarget)
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border bg-card p-0 text-card-foreground shadow-xl backdrop:bg-foreground/40 backdrop:backdrop-blur-sm"
      >
        <div className="flex flex-col gap-5 p-5">
          <div className="flex items-center justify-between gap-3">
            <h2 id="settings-title" className="text-lg font-semibold tracking-tight">
              Settings
            </h2>
            <button
              type="button"
              onClick={() => closeDialog(dialogRef.current)}
              className="flex size-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X aria-hidden="true" className="size-5" />
              <span className="sr-only">Close settings</span>
            </button>
          </div>

          <fieldset className="flex flex-col gap-3">
            <legend className="mb-3 text-sm font-medium">Appearance</legend>
            <div className="grid grid-cols-3 gap-2">
              {OPTIONS.map(({ value, label, hint, Icon }) => {
                const selected = preference === value
                return (
                  <label
                    key={value}
                    className={`flex cursor-pointer flex-col items-center gap-2 rounded-xl border p-3 text-center transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring ${
                      selected ? 'border-primary bg-primary/10 text-foreground' : 'bg-background hover:border-primary/50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="theme"
                      value={value}
                      checked={selected}
                      onChange={() => setThemePreference(value)}
                      className="sr-only"
                    />
                    <Icon aria-hidden="true" className={`size-6 ${selected ? 'text-primary' : 'text-muted-foreground'}`} />
                    <span className="text-sm font-medium">{label}</span>
                    <span className="text-xs leading-snug text-muted-foreground">{hint}</span>
                  </label>
                )
              })}
            </div>
          </fieldset>

          <fieldset className="flex flex-col gap-3">
            <legend className="mb-3 text-sm font-medium">Header colour</legend>
            <div className="grid grid-cols-3 gap-2">
              {HEADER_OPTIONS.map(({ value, label }) => {
                const selected = headerColor === value
                return (
                  <label
                    key={value}
                    className={`flex cursor-pointer flex-col items-center gap-2 rounded-xl border p-2.5 text-center transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring ${
                      selected ? 'border-primary bg-primary/10' : 'bg-background hover:border-primary/50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="header-color"
                      value={value}
                      checked={selected}
                      onChange={() => setHeaderColor(value)}
                      className="sr-only"
                    />
                    <span
                      data-header={value === 'navy' ? undefined : value}
                      aria-hidden="true"
                      className="flex h-8 w-full items-center gap-1.5 rounded-md border border-border bg-[var(--header)] px-2 text-[var(--header-foreground)]"
                    >
                      <OhmBoltLogo className="size-4" strokeWidth={3} />
                      <span className="h-1 flex-1 rounded-full bg-current opacity-60" />
                      {selected ? <Check className="size-3.5" /> : null}
                    </span>
                    <span className="text-xs font-medium">{label}</span>
                  </label>
                )
              })}
            </div>
          </fieldset>

          <p className="text-xs leading-relaxed text-muted-foreground">
            {'Your choices are saved on this device.'}
          </p>
        </div>
      </dialog>
    </>
  )
}
