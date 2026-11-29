import type { Metadata } from 'next'
import { LegalPage, type LegalSection } from '@/components/legal-page'
import { APP_INFO } from '@/lib/app-info'

export const metadata: Metadata = {
  title: `Support · ${APP_INFO.name}`,
  description: `Get help with ${APP_INFO.name} by ${APP_INFO.developer}: contact, refunds, and common questions.`,
}

const link = 'font-medium text-primary underline underline-offset-4'
const mailto = `mailto:${APP_INFO.supportEmail}?subject=${encodeURIComponent(`${APP_INFO.name} support`)}`

const sections: LegalSection[] = [
  {
    title: 'Purchases and refunds',
    points: [
      APP_INFO.pricing,
      'Buying once unlocks every tool on that store account, including future updates.',
      'Refunds are handled by the store you bought from: Google Play or the Microsoft Store. Request them through that store.',
      'To install on a new device, sign in with the same store account and download it again at no extra cost.',
    ],
  },
  {
    title: 'Common questions',
    points: [
      'Does it work offline? Yes. After the first launch, every calculator, reference and study tool works without a connection.',
      'Where are my settings saved? Theme and header colour are stored only on your device. Nothing is sent to us.',
      'A calculation looks wrong. Check the units and prefixes you entered, then email us the inputs and the result you expected.',
      'The app looks out of date. Close it fully and reopen it to load the latest version.',
    ],
  },
  {
    title: 'Reporting a problem',
    points: [
      'Include your device (for example Pixel 8, Chromebook, Windows 11 PC), the tool you were using, and what happened.',
      'A screenshot helps. We aim to reply within 3 business days.',
    ],
  },
]

export default function SupportPage() {
  return (
    <LegalPage
      eyebrow="Help centre"
      title="Support"
      intro={`Need help with ${APP_INFO.name}? Contact us directly and a real person will reply.`}
      sections={sections}
    >
      <section aria-labelledby="contact" className="flex flex-col gap-3 rounded-lg border bg-card p-5 text-card-foreground">
        <h2 id="contact" className="text-lg font-semibold">
          Contact
        </h2>
        <p className="leading-relaxed">
          {'Email '}
          <a href={mailto} className={link}>
            {APP_INFO.supportEmail}
          </a>
        </p>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {`Developer: ${APP_INFO.developer}. See also our `}
          <a href="/privacy" className={link}>
            Privacy Policy
          </a>
          {' and '}
          <a href="/terms" className={link}>
            Terms of Use
          </a>
          {'.'}
        </p>
      </section>
    </LegalPage>
  )
}
