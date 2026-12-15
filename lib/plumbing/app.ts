import { ROOT_DOMAIN } from '@/lib/kits'
import { isValidAndroidPackage } from '@/lib/store-links'

export const PLUMBING_HOST = `plumbing.${ROOT_DOMAIN}`
export const PLUMBING_URL = `https://${PLUMBING_HOST}`

// Permanent app identity. Browsers, Google Play (TWA) and the Microsoft Store key
// existing installs to this value; changing it orphans every installed copy.
export const PLUMBING_APP_ID = '/PKIT'

export const PLUMBING_NAME = 'Plumbing Kit™'
export const PLUMBING_SHORT_NAME = 'Plumb Kit'
export const PLUMBING_THEME_COLOR = '#004964'
export const PLUMBING_DESCRIPTION =
  'Offline plumbing calculators, pipe and fitting reference, code concepts, study questions and safety for plumbing students, apprentices and licensed plumbers.'

export const PLUMBING_MANIFEST_PATH = '/plumbing/manifest.webmanifest'

export function isPlumbingHost(host: string | null) {
  return host?.split(':')[0].toLowerCase() === PLUMBING_HOST
}

export function getPlumbingAndroidPackage(): string | undefined {
  const value = process.env.PLUMBING_ANDROID_PACKAGE_NAME?.trim()
  return value && isValidAndroidPackage(value) ? value : undefined
}

const clean = (value?: string) => {
  const trimmed = value?.trim()
  return trimmed && /^https:\/\//.test(trimmed) ? trimmed : undefined
}

export function getPlumbingMicrosoftStoreUrl(): string | undefined {
  return clean(process.env.PLUMBING_MICROSOFT_STORE_URL)
}
