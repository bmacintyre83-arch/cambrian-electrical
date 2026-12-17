import { plumbingKitLive } from '@/lib/kit-access'
import {
  PLUMBING_APP_ID,
  PLUMBING_DESCRIPTION,
  PLUMBING_NAME,
  PLUMBING_SHORT_NAME,
  PLUMBING_THEME_COLOR,
  getPlumbingAndroidPackage,
  getPlumbingMicrosoftStoreUrl,
  isPlumbingHost,
} from '@/lib/plumbing/app'

export const dynamic = 'force-dynamic'

const ICON = { src: '/plumbing/icon-192.png', sizes: '192x192', type: 'image/png' }

const SHORTCUTS = [
  ['flow', 'Flow & Velocity', 'GPM, L/s and pipe velocity'],
  ['slope', 'Drain Slope', 'Grade, fall and run'],
  ['offsets', 'Offsets', 'Travel, setback and rolling offsets'],
  ['questions', 'Study Questions', 'Practice quiz by experience level'],
] as const

const WIDE_SCREENSHOTS = [
  ['flow', 'Flow and velocity calculator'],
  ['offsets', 'Offset travel and setback calculator'],
  ['pipe', 'Pipe and tubing reference'],
  ['questions', 'Practice quiz with explanations'],
  ['safety', 'Plumbing safety key points'],
] as const

const PHONE_SCREENSHOTS = [
  ['flow', 'Flow and velocity calculator on a phone'],
  ['slope', 'Drain slope and fall calculator on a phone'],
  ['offsets', 'Offset calculator on a phone'],
  ['dfu', 'Drainage fixture unit tally on a phone'],
  ['questions', 'Practice quiz on a phone'],
  ['safety', 'Plumbing safety on a phone'],
] as const

function relatedApplications() {
  const apps: { platform: string; url: string; id?: string }[] = []
  const androidPackage = getPlumbingAndroidPackage()
  if (androidPackage) {
    apps.push({
      platform: 'play',
      url: `https://play.google.com/store/apps/details?id=${encodeURIComponent(androidPackage)}`,
      id: androidPackage,
    })
  }
  const microsoftUrl = getPlumbingMicrosoftStoreUrl()
  if (microsoftUrl) {
    const productId = microsoftUrl.match(/\/detail\/(?:[^/]+\/)?([a-z0-9]{12})(?:[/?#]|$)/i)?.[1]
    apps.push({ platform: 'windows', url: microsoftUrl, ...(productId ? { id: productId } : {}) })
  }
  return apps
}

export function GET(request: Request) {
  if (!plumbingKitLive) return new Response('Not found', { status: 404 })

  // plumbing.studbudapps.com serves the kit at its root (see proxy.ts); every other
  // host serves it at /plumbing, next to Electrical Kit.
  const onKitHost = isPlumbingHost(request.headers.get('host'))
  // The installed app opens the full toolkit, not the /plumbing samples page.
  const start = '/plumbing/app'
  const scope = onKitHost ? '/' : '/plumbing'

  const manifest = {
    id: PLUMBING_APP_ID,
    name: PLUMBING_NAME,
    short_name: PLUMBING_SHORT_NAME,
    description: PLUMBING_DESCRIPTION,
    start_url: start,
    scope,
    display: 'standalone',
    display_override: ['standalone', 'minimal-ui', 'window-controls-overlay'],
    edge_side_panel: { preferred_width: 400 },
    orientation: 'any',
    dir: 'ltr',
    lang: 'en-CA',
    categories: ['education', 'utilities', 'productivity'],
    background_color: PLUMBING_THEME_COLOR,
    theme_color: PLUMBING_THEME_COLOR,
    prefer_related_applications: false,
    related_applications: relatedApplications(),
    icons: [
      { ...ICON, purpose: 'any' },
      { src: '/plumbing/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/plumbing/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      { src: '/plumbing/app-icon.png', sizes: '1024x1024', type: 'image/png', purpose: 'any' },
    ],
    shortcuts: SHORTCUTS.map(([id, name, description]) => ({
      name,
      short_name: name,
      description,
      url: `${start}#${id}`,
      icons: [ICON],
    })),
    screenshots: [
      ...WIDE_SCREENSHOTS.map(([name, label]) => ({
        src: `/plumbing/screenshots/wide/${name}.png`,
        sizes: '1280x800',
        type: 'image/png',
        form_factor: 'wide',
        label,
      })),
      ...PHONE_SCREENSHOTS.map(([name, label]) => ({
        src: `/plumbing/screenshots/phone/${name}.png`,
        sizes: '1080x1920',
        type: 'image/png',
        form_factor: 'narrow',
        label,
      })),
    ],
  }

  return new Response(JSON.stringify(manifest), {
    headers: {
      'Content-Type': 'application/manifest+json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
