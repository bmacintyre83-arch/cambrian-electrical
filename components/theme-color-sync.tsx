'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'
import { syncThemeColor } from '@/lib/theme'

/** Client-side navigation swaps the header without a reload, so the OS status/title bar is resynced per route. */
export function ThemeColorSync() {
  const pathname = usePathname()
  useEffect(() => {
    syncThemeColor()
  }, [pathname])
  return null
}
