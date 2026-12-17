import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { plumbingKitLive } from '@/lib/kit-access'
import { kitPreviewGranted } from '@/lib/kit-preview'
import { PLUMBING_DESCRIPTION, PLUMBING_URL } from '@/lib/plumbing/app'
import { PlumbingPreview } from '@/components/plumbing/plumbing-preview'

const launched = process.env.PLUMBING_KIT_LIVE?.trim().toLowerCase() === 'true'

export const metadata: Metadata = {
  title: 'Plumbing Kit · STUDBUD Apps',
  description: PLUMBING_DESCRIPTION,
  alternates: { canonical: PLUMBING_URL },
  robots: launched ? { index: true, follow: true } : { index: false, follow: false },
}

export default async function PlumbingPage() {
  if (!plumbingKitLive && !(await kitPreviewGranted())) notFound()
  return <PlumbingPreview />
}
