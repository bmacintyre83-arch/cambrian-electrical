import type { SVGProps } from 'react'
import { cn } from '@/lib/utils'

// Brand colours are fixed so the mark matches the kit app icons on any theme.
// Keep in sync with public/studbud-mark.svg.
const TILE = '#0A0A0B'
const RING = '#2F7BFF'
const FRAME = '#FFFFFF'
const STUD = '#FFC814'

/**
 * A framed wall section: doubled top plate, sole plate and three studs, with the
 * centre stud highlighted. It sits in the same tile and dashed ring as every kit icon.
 */
export function StudbudMark({ title, ...props }: SVGProps<SVGSVGElement> & { title?: string }) {
  return (
    <svg viewBox="0 0 32 32" role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} {...props}>
      {title ? <title>{title}</title> : null}
      <rect width="32" height="32" rx="7" fill={TILE} />
      <circle cx="16" cy="16" r="13" fill="none" stroke={RING} strokeWidth="0.8" strokeDasharray="1.3 1.4" />
      <path d="M16 11.3V23.4" stroke={STUD} strokeWidth="2.6" strokeLinecap="round" />
      <path
        d="M8.6 8.6H23.4M8.6 11.3H23.4M8.6 23.4H23.4M8.6 11.3V23.4M23.4 11.3V23.4"
        fill="none"
        stroke={FRAME}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function StudbudLogo({ className, markClassName }: { className?: string; markClassName?: string }) {
  return (
    <span className={cn('flex items-center gap-3', className)}>
      <StudbudMark className={cn('size-10 shrink-0 rounded-xl', markClassName)} />
      <span className="flex flex-col leading-none">
        <span className="text-lg font-black tracking-tight">STUDBUD</span>
        <span className="mt-1 font-mono text-[11px] font-medium uppercase tracking-[0.42em] text-accent">Apps</span>
      </span>
    </span>
  )
}
