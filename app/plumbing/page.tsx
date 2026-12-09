import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { inDevelopmentKitsVisible } from '@/lib/kit-access'
import { PlumbingShell } from '@/components/plumbing/plumbing-shell'

export const metadata: Metadata = {
  title: 'Plumbing Kit · STUDBUD Apps',
  description:
    'Offline plumbing calculators, pipe and fitting reference, code concepts, study questions and safety for plumbing students, apprentices and licensed plumbers.',
  robots: { index: false, follow: false },
}

export default function PlumbingPage() {
  if (!inDevelopmentKitsVisible) notFound()
  return <PlumbingShell />
}
