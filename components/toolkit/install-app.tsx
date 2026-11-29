'use client'

import { useEffect, useState } from 'react'
import { Download } from 'lucide-react'

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

export function InstallApp() {
  const [promptEvent, setPromptEvent] = useState<InstallPromptEvent | null>(null)

  useEffect(() => {
    if (process.env.NODE_ENV === 'production' && 'serviceWorker' in navigator) {
      navigator.serviceWorker
        .register('/sw.js')
        .then(() => navigator.serviceWorker.ready)
        .then((registration) => {
          const urls = performance.getEntriesByType('resource').map((entry) => entry.name)
          registration.active?.postMessage({ type: 'CACHE_URLS', urls })
          const syncable = registration as ServiceWorkerRegistration & {
            periodicSync?: { register: (tag: string, options: { minInterval: number }) => Promise<void> }
            sync?: { register: (tag: string) => Promise<void> }
          }
          syncable.periodicSync?.register('refresh-content', { minInterval: 24 * 60 * 60 * 1000 }).catch(() => {})
          syncable.sync?.register('refresh-content').catch(() => {})
        })
        .catch(() => {})
      // Asks Safari not to clear the offline copy after a stretch without use.
      navigator.storage?.persist?.().catch(() => {})
    }

    const onPrompt = (e: Event) => {
      e.preventDefault()
      setPromptEvent(e as InstallPromptEvent)
    }
    const onInstalled = () => setPromptEvent(null)
    window.addEventListener('beforeinstallprompt', onPrompt)
    window.addEventListener('appinstalled', onInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  if (!promptEvent) return null

  const install = async () => {
    await promptEvent.prompt()
    await promptEvent.userChoice
    setPromptEvent(null)
  }

  return (
    <button
      type="button"
      onClick={install}
  className="flex size-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-accent text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90 sm:size-auto sm:px-3 sm:py-2"
  >
  <Download aria-hidden="true" className="size-4" />
  <span className="sr-only sm:not-sr-only">Install app</span>
    </button>
  )
}
