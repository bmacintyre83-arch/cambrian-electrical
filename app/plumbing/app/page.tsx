import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { plumbingKitLive } from '@/lib/kit-access'
import { kitPreviewGranted } from '@/lib/kit-preview'
import { PLUMBING_DESCRIPTION, PLUMBING_NAME } from '@/lib/plumbing/app'
import { PlumbingShell } from '@/components/plumbing/plumbing-shell'

// The installed app (PWA, Google Play and Microsoft Store) opens here. /plumbing is
// the public samples page, so store builds must never point at it.
export const metadata: Metadata = {
  title: PLUMBING_NAME,
  description: PLUMBING_DESCRIPTION,
  robots: { index: false, follow: false },
}

export default async function PlumbingAppPage() {
  if (!plumbingKitLive && !(await kitPreviewGranted())) notFound()
  return <PlumbingShell />
}
