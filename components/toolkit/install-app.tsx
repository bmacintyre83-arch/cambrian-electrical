'use client'

import { useEffect } from 'react'

export function OfflineSupport() {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production' || !('serviceWorker' in navigator)) return

    navigator.serviceWorker
      .register('/sw.js')
      .then(() => navigator.serviceWorker.ready)
      .then((registration) => {
        const urls = performance.getEntriesByType('resource').map((entry) => entry.name)
        registration.active?.postMessage({ type: 'CACHE_URLS', urls })
      })
      .catch(() => {})
    // Asks Safari not to clear the offline copy after a stretch without use.
    navigator.storage?.persist?.().catch(() => {})
  }, [])

  return null
}
