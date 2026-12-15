import { headers } from 'next/headers'
import { KIT_PREVIEW_HEADER } from '@/lib/kit-access'

// The proxy sets this header only after checking the beta login on a kit subdomain,
// and strips any copy sent by the browser, so pages can trust it.
export async function kitPreviewGranted() {
  return (await headers()).get(KIT_PREVIEW_HEADER) === '1'
}
