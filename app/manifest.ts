import type { MetadataRoute } from 'next'
import { SITE_DESCRIPTION } from '@/lib/site'
import { getAndroidPackageName, getMicrosoftStoreUrl, isStoreLive } from '@/lib/store-links'

type RelatedApplication = { platform: string; url: string; id?: string }

type ManifestWithEdge = Omit<MetadataRoute.Manifest, 'related_applications'> & {
  edge_side_panel?: { preferred_width?: number }
  related_applications: RelatedApplication[]
  widgets?: WindowsWidget[]
}

type WindowsWidget = {
  name: string
  short_name?: string
  description: string
  tag: string
  template?: string
  ms_ac_template: string
  data?: string
  type?: string
  auth?: boolean
  update?: number
  multiple?: boolean
  icons?: { src: string; sizes: string; type?: string }[]
  screenshots: { src: string; sizes: string; type?: string; label?: string }[]
}

// Windows 11 widget board card (Win+W). Its tag must match the one the service worker updates.
const QUICK_TOOLS_WIDGET: WindowsWidget = {
  name: 'Electrical Kit™ quick tools',
  short_name: 'Elec Kit',
  description: 'Jump straight into Ohm’s Law, residential wiring, the formula sheet or study questions.',
  tag: 'quick-tools',
  ms_ac_template: '/widgets/quick-tools.json',
  data: '/widgets/quick-tools-data.json',
  type: 'application/json',
  auth: false,
  update: 86400,
  multiple: false,
  icons: [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png' }],
  screenshots: [
    {
      src: '/screenshots/ohms-law.jpg',
      sizes: '1280x991',
      type: 'image/jpeg',
      label: 'Electrical Kit™ quick tools widget',
    },
  ],
}

function relatedApplications(): RelatedApplication[] {
  const apps: RelatedApplication[] = []

  const androidPackage = getAndroidPackageName()
  if (androidPackage) {
    apps.push({
      platform: 'play',
      url: `https://play.google.com/store/apps/details?id=${encodeURIComponent(androidPackage)}`,
      id: androidPackage,
    })
  }

  if (isStoreLive('microsoft-store')) {
    const microsoftUrl = getMicrosoftStoreUrl()
    const productId = microsoftUrl.match(/\/detail\/(?:[^/]+\/)?([a-z0-9]{12})(?:[/?#]|$)/i)?.[1]
    apps.push({ platform: 'windows', url: microsoftUrl, ...(productId ? { id: productId } : {}) })
  }

  return apps
}

// Permanent app identity. Browsers, Google Play (TWA) and the Microsoft Store
// key existing installs to this value; changing it orphans every installed copy.
const APP_ID = '/EKIT' as const

const PHONE_SCREENSHOTS = [
  ['ohms', "Ohm's Law solver on a phone"],
  ['math', 'Scientific calculator on a phone'],
  ['resistor', 'Resistor colour code decoder on a phone'],
  ['symbols', 'Schematic symbol reference on a phone'],
  ['questions', 'Practice quiz on a phone'],
  ['safety', 'Electrical safety key points on a phone'],
] as const

const TABLET_SCREENSHOTS = [
  ['residential', 'Residential service load calculator on a tablet'],
  ['symbols', 'Schematic symbols with sidebar on a tablet'],
  ['questions', 'Study questions on a tablet'],
] as const

// Long-press the icon on Android, or right-click it on the Windows taskbar, to open these tools directly.
const SHORTCUTS = [
  ['ohms', "Ohm's Law", 'Solve voltage, current, resistance and power'],
  ['resistor', 'Colour Code', 'Decode resistor bands'],
  ['questions', 'Study Questions', 'Practice quiz for each course'],
  ['formulas', 'Formula Sheet', 'Searchable formula reference'],
].map(([id, name, description]) => ({
  name,
  short_name: name,
  description,
  url: `/app#${id}`,
  icons: [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png' }],
}))

export default function manifest(): ManifestWithEdge {
  return {
    edge_side_panel: { preferred_width: 400 },
    name: 'Electrical Kit™',
    short_name: 'Elec Kit',
    description: SITE_DESCRIPTION,
    shortcuts: SHORTCUTS,
    id: APP_ID,
    start_url: '/app',
    scope: '/',
    display: 'standalone',
    display_override: ['standalone', 'minimal-ui', 'window-controls-overlay'],
    prefer_related_applications: false,
    related_applications: relatedApplications(),
    widgets: [QUICK_TOOLS_WIDGET],
    dir: 'ltr',
    orientation: 'any',
    categories: ['education', 'utilities', 'productivity'],
    lang: 'en-CA',
    background_color: '#1e2a44',
    theme_color: '#1e2a44',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      { src: '/app-icon.png', sizes: '1024x1024', type: 'image/png', purpose: 'any' },
    ],
    screenshots: [
      {
        src: '/screenshots/ohms-law.jpg',
        sizes: '1280x991',
        type: 'image/jpeg',
        form_factor: 'wide',
        label: "Ohm's Law solver with all 12 formulas, dark mode",
      },
      {
        src: '/screenshots/electrical-math.jpg',
        sizes: '1280x991',
        type: 'image/jpeg',
        form_factor: 'wide',
        label: 'Scientific calculator with electrical examples',
      },
      {
        src: '/screenshots/schematic-symbols.jpg',
        sizes: '1275x994',
        type: 'image/jpeg',
        form_factor: 'wide',
        label: 'Searchable schematic symbol reference',
      },
      {
        src: '/screenshots/electrical-safety.jpg',
        sizes: '1278x985',
        type: 'image/jpeg',
        form_factor: 'wide',
        label: 'Electrical safety key points from the IHSA manual',
      },
      {
        src: '/screenshots/settings.jpg',
        sizes: '1278x989',
        type: 'image/jpeg',
        form_factor: 'wide',
        label: 'Settings for appearance and header colour',
      },
      ...PHONE_SCREENSHOTS.map(([name, label]) => ({
        src: `/screenshots/phone/dark/${name}.png`,
        sizes: '1080x1920',
        type: 'image/png',
        form_factor: 'narrow' as const,
        label,
      })),
      ...TABLET_SCREENSHOTS.map(([name, label]) => ({
        src: `/screenshots/tablet/${name}.png`,
        sizes: '1920x1200',
        type: 'image/png',
        form_factor: 'wide' as const,
        label,
      })),
    ],
  }
}
