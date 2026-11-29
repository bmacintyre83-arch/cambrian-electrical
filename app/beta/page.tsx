import type { Metadata } from 'next'
import { LegalPage, type LegalSection } from '@/components/legal-page'
import { APP_INFO } from '@/lib/app-info'
import { getAndroidPackageName } from '@/lib/store-links'

export const metadata: Metadata = {
  title: `Join the beta · ${APP_INFO.name}`,
  description: `Download and test pre-release builds of ${APP_INFO.name}.`,
  robots: { index: false, follow: false },
}

const link = 'font-medium text-primary underline underline-offset-4'
const httpsOnly = (value?: string) => {
  const trimmed = value?.trim()
  return trimmed && /^https:\/\//.test(trimmed) ? trimmed : undefined
}

type BetaChannel = { id: string; store: string; devices: string; href?: string; action: string }

function getBetaChannels(): BetaChannel[] {
  const androidPackage = getAndroidPackageName()
  return [
    {
      id: 'android',
      store: 'Google Play closed test',
      devices: 'Android phones, tablets and Chromebooks',
      href:
        httpsOnly(process.env.GOOGLE_PLAY_TESTING_URL) ??
        (androidPackage ? `https://play.google.com/apps/testing/${encodeURIComponent(androidPackage)}` : undefined),
      action: 'Become a tester on Android',
    },
    {
      id: 'windows',
      store: 'Microsoft Store',
      devices: 'Windows 11 and Windows 10 PCs',
      href: httpsOnly(process.env.MICROSOFT_STORE_URL),
      action: 'Get the Windows build',
    },
    {
      id: 'ios',
      store: 'TestFlight',
      devices: 'iPhone and iPad',
      href: httpsOnly(process.env.TESTFLIGHT_URL),
      action: 'Join on TestFlight',
    },
  ]
}

const mailto = `mailto:${APP_INFO.supportEmail}?subject=${encodeURIComponent(`${APP_INFO.name} beta feedback`)}`

const sections: LegalSection[] = [
  {
    title: 'How to install on Android',
    points: [
      'Make sure the developer has added the Google account you use on your phone to the tester list.',
      'Open the Android link above while signed into that account and tap “Become a tester”.',
      'Tap “Download it on Google Play”, or search for the app in the Play Store. It can take a few minutes to appear.',
      'Install it like any other app. Updates arrive through the Play Store automatically.',
    ],
  },
  {
    title: 'How to install on Windows',
    points: [
      'Your Microsoft account email must be in the test flight group.',
      'Sign into the Microsoft Store with that account, then open the Windows link above and install.',
    ],
  },
  {
    title: 'Troubleshooting',
    points: [
      '“Item not found” on Google Play: you are signed into a different account, have not opted in yet, or the test release is still in review.',
      'Please stay opted in for at least 14 days so your testing counts toward our public launch.',
    ],
  },
]

export default function BetaPage() {
  const channels = getBetaChannels()

  return (
    <LegalPage
      title="Join the beta"
      intro={`Thanks for helping test ${APP_INFO.name}. Pick your device below to download the pre-release build.`}
      sections={sections}
    >
      <section aria-labelledby="downloads" className="flex flex-col gap-3">
        <h2 id="downloads" className="sr-only">
          Downloads
        </h2>
        <ul className="flex flex-col gap-3">
          {channels.map((channel) => (
            <li
              key={channel.id}
              className="flex flex-col gap-3 rounded-lg border bg-card p-5 text-card-foreground sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex flex-col gap-1">
                <p className="font-semibold">{channel.store}</p>
                <p className="text-sm text-muted-foreground">{channel.devices}</p>
              </div>
              {channel.href ? (
                <a
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {channel.action}
                </a>
              ) : (
                <span className="text-sm text-muted-foreground">Not available yet</span>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="feedback" className="flex flex-col gap-3 rounded-lg border bg-card p-5 text-card-foreground">
        <h2 id="feedback" className="text-lg font-semibold">
          Send feedback
        </h2>
        <p className="leading-relaxed">
          {'Email '}
          <a href={mailto} className={link}>
            {APP_INFO.supportEmail}
          </a>
          {' with your device, the tool you were using and what happened. Screenshots help.'}
        </p>
      </section>
    </LegalPage>
  )
}
