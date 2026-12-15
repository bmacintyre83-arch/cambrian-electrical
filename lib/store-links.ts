export type StoreLink = {
  id: 'google-play' | 'microsoft-store'
  store: string
  devices: string
  href?: string
  badge: { src: string; width: number; height: number; alt: string }
}

const clean = (value?: string) => {
  const trimmed = value?.trim()
  return trimmed && /^https:\/\//.test(trimmed) ? trimmed : undefined
}

const DEFAULT_MICROSOFT_STORE_URL = 'https://apps.microsoft.com/detail/9PC8HDVQL5QB'

// The public listing URL is the fallback so a blank or mistyped env value never
// hides the Windows download.
export function getMicrosoftStoreUrl(): string {
  return clean(process.env.MICROSOFT_STORE_URL) ?? DEFAULT_MICROSOFT_STORE_URL
}

const ANDROID_PACKAGE_PATTERN = /^[a-zA-Z][a-zA-Z0-9_]*(\.[a-zA-Z][a-zA-Z0-9_]*)+$/

// Returns the Play package ID only when it has a valid Android format, so a
// mistyped value (or a pasted secret) is never published in public files.
export function isValidAndroidPackage(value: string) {
  return ANDROID_PACKAGE_PATTERN.test(value)
}

export function getAndroidPackageName(): string | undefined {
  const value = process.env.ANDROID_PACKAGE_NAME?.trim()
  return value && isValidAndroidPackage(value) ? value : undefined
}

// Stores that have launched are always shown as live download links.
const LAUNCHED_STORES: StoreLink['id'][] = ['microsoft-store']

// Stores that have not launched stay "Coming soon" until STORES_LIVE=true is set in
// the project's environment variables.
export const STORES_LIVE = process.env.STORES_LIVE?.trim().toLowerCase() === 'true'

// A badge is a live download link when its store has launched (or STORES_LIVE is
// on) and its listing URL is set. Otherwise it shows as "Coming soon".
export function getStoreLinks(): StoreLink[] {
  return listStoreLinks().map((link) =>
    STORES_LIVE || LAUNCHED_STORES.includes(link.id) ? link : { ...link, href: undefined },
  )
}

function listStoreLinks(): StoreLink[] {
  const androidPackage = getAndroidPackageName()
  const playFromPackage = androidPackage
    ? `https://play.google.com/store/apps/details?id=${encodeURIComponent(androidPackage)}`
    : undefined

  return [
    {
      id: 'microsoft-store',
      store: 'Microsoft Store',
      devices: 'Windows 11 and Windows 10 PCs',
      href: getMicrosoftStoreUrl(),
      badge: { src: '/badges/microsoft-store.svg', width: 161, height: 44, alt: 'Get it from Microsoft' },
    },
    {
      id: 'google-play',
      store: 'Google Play',
      devices: 'Android phones, tablets and Chromebooks',
      href: clean(process.env.GOOGLE_PLAY_URL) ?? playFromPackage,
      badge: { src: '/badges/google-play.png', width: 646, height: 250, alt: 'Get it on Google Play' },
    },
  ]
}
