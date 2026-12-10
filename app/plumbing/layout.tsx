import type { Metadata, Viewport } from 'next'
import { PlumbingOfflineSupport } from '@/components/plumbing/plumbing-offline'
import {
  PLUMBING_DESCRIPTION,
  PLUMBING_MANIFEST_PATH,
  PLUMBING_SHORT_NAME,
  PLUMBING_THEME_COLOR,
} from '@/lib/plumbing/app'

export const metadata: Metadata = {
  applicationName: 'Plumbing Kit',
  description: PLUMBING_DESCRIPTION,
  manifest: PLUMBING_MANIFEST_PATH,
  appleWebApp: { capable: true, title: PLUMBING_SHORT_NAME, statusBarStyle: 'default' },
  icons: {
    icon: [{ url: '/plumbing/icon-32.png', sizes: '32x32', type: 'image/png' }],
    apple: '/plumbing/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: PLUMBING_THEME_COLOR,
}

export default function PlumbingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <PlumbingOfflineSupport />
    </>
  )
}
