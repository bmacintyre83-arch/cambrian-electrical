import type { SVGProps } from 'react'

export function OhmBoltLogo({ strokeWidth = 2.4, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" {...props}>
      <path
        d="M5 26h6v-1.6A10 10 0 1 1 21 24.4V26h6"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M17.6 8.5 11.8 17.2h3.9l-1.4 6.3 5.9-8.8h-3.9l1.3-6.2Z" fill="currentColor" />
    </svg>
  )
}
