'use client'

import { useSyncExternalStore, type ReactNode } from 'react'
import { ROOT_DOMAIN } from '@/lib/kits'
import { cn } from '@/lib/utils'

const noopSubscribe = () => () => {}

// On a kit subdomain "/" opens that kit, so the brand link has to point at the apex site.
function brandHomeHref() {
  const host = window.location.hostname.toLowerCase()
  return host.endsWith(`.${ROOT_DOMAIN}`) ? `https://${ROOT_DOMAIN}/` : '/'
}

export function StudbudHomeLink({ children, className }: { children: ReactNode; className?: string }) {
  const href = useSyncExternalStore(noopSubscribe, brandHomeHref, () => '/')
  return (
    <a href={href} aria-label="STUDBUD Apps home" className={cn('shrink-0', className)}>
      {children}
    </a>
  )
}
