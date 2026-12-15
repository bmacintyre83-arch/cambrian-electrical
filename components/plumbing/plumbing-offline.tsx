'use client'

import { useEffect } from 'react'

export function PlumbingOfflineSupport() {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production' || !('serviceWorker' in navigator)) return

    // On studbudapps.com the kit shares the origin with Electrical Kit, whose worker owns
    // "/". Registering on "/" there would replace it, so the kit keeps to "/plumbing".
    const scope = window.location.pathname.startsWith('/plumbing') ? '/plumbing' : '/'

    navigator.serviceWorker
      .register('/plumbing-sw.js', { scope })
      .then(() => navigator.serviceWorker.ready)
      .then((registration) => {
        const urls = performance.getEntriesByType('resource').map((entry) => entry.name)
        registration.active?.postMessage({ type: 'CACHE_URLS', urls })
      })
      .catch(() => {})
    navigator.storage?.persist?.().catch(() => {})
  }, [])

  return null
}
