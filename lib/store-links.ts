export type StoreLink = {
  id: 'google-play' | 'app-store' | 'microsoft-store'
  store: string
  devices: string
  href?: string
  badge: { src: string; width: number; height: number; alt: string }
}

const clean = (value?: string) => {
  const trimmed = value?.trim()
  return trimmed && /^https:\/\//.test(trimmed) ? trimmed : undefined
}

const ANDROID_PACKAGE_PATTERN = /^[a-zA-Z][a-zA-Z0-9_]*(\.[a-zA-Z][a-zA-Z0-9_]*)+$/

// Returns the Play package ID only when it has a valid Android format, so a
// mistyped value (or a pasted secret) is never published in public files.
export function getAndroidPackageName(): string | undefined {
  const value = process.env.ANDROID_PACKAGE_NAME?.trim()
  return value && ANDROID_PACKAGE_PATTERN.test(value) ? value : undefined
}

// Each badge becomes a live download link as soon as its listing URL is set in the
// project's environment variables. Until then it shows as "Coming soon".
export function getStoreLinks(): StoreLink[] {
  const androidPackage = getAndroidPackageName()
  const playFromPackage = androidPackage
    ? `https://play.google.com/store/apps/details?id=${encodeURIComponent(androidPackage)}`
    : undefined

  return [
    {
      id: 'google-play',
      store: 'Google Play',
      devices: 'Android phones, tablets and Chromebooks',
      href: clean(process.env.GOOGLE_PLAY_URL) ?? playFromPackage,
      badge: { src: '/badges/google-play.png', width: 646, height: 250, alt: 'Get it on Google Play' },
    },
    {
      id: 'app-store',
      store: 'App Store',
      devices: 'iPhone and iPad',
      href: clean(process.env.APP_STORE_URL),
      badge: { src: '/badges/app-store.svg', width: 135, height: 40, alt: 'Download on the App Store' },
    },
    {
      id: 'microsoft-store',
      store: 'Microsoft Store',
      devices: 'Windows 11 and Windows 10 PCs',
      href: clean(process.env.MICROSOFT_STORE_URL),
      badge: { src: '/badges/microsoft-store.svg', width: 161, height: 44, alt: 'Get it from Microsoft' },
    },
  ]
}
