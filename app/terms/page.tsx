import type { Metadata } from 'next'
import { LegalPage, type LegalSection } from '@/components/legal-page'
import { APP_INFO } from '@/lib/app-info'

export const metadata: Metadata = {
  title: `Terms of Use · ${APP_INFO.name}`,
  description: `End user licence agreement and terms of use for ${APP_INFO.name} by ${APP_INFO.developer}.`,
}

const link = 'font-medium text-primary underline underline-offset-4'

const sections: LegalSection[] = [
  {
    title: 'Licence',
    points: [
      `${APP_INFO.developer} grants you a personal, non-exclusive, non-transferable licence to use ${APP_INFO.name} on devices you own or control, as allowed by the store you got it from.`,
      'You may not copy, resell, redistribute, reverse engineer, or republish the app or its content, except where the law allows it.',
      `${APP_INFO.name} and its logo are trademarks of ${APP_INFO.developer}. Other product names, such as AutoCAD® Electrical, belong to their respective owners.`,
    ],
  },
  {
    title: 'Educational use only',
    points: [
      'The app is a study aid. It does not replace the Canadian Electrical Code, your course material, manufacturer instructions, or the judgement of a licensed electrician.',
      'Always verify calculations and code references before using them on real installations. Never work on energized equipment without proper training, PPE and authorization.',
      'Safety content is summarized from public sources, such as the IHSA Construction Health and Safety Manual, and may not reflect the latest edition.',
    ],
  },
  {
    title: 'Purchases and refunds',
    points: [
      'Prices are shown in the store before you buy. Payment, taxes and refunds are handled by that store under its own policies.',
      'Google Play, Microsoft Store and Apple App Store refund requests must be made through the store you purchased from.',
      'Updates are provided at our discretion. Features may change as the app improves.',
    ],
  },
  {
    title: 'No warranty',
    points: [
      'The app is provided “as is” and “as available”, without warranties of any kind, including accuracy, fitness for a particular purpose, or uninterrupted operation.',
      'Where the store you bought from requires it, its own minimum warranty or refund terms still apply.',
    ],
  },
  {
    title: 'Limitation of liability',
    points: [
      `To the fullest extent the law allows, ${APP_INFO.developer} is not liable for any injury, damage, loss, or failed exam or inspection arising from use of the app.`,
      'Our total liability for any claim is limited to the amount you paid for the app.',
    ],
  },
  {
    title: 'Apple App Store',
    points: [
      `If you got the app from the Apple App Store, these terms are between you and ${APP_INFO.developer}, not Apple. Apple is not responsible for the app, its maintenance, support, or any claims about it.`,
      <>
        {'Apple’s '}
        <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" className={link} rel="noopener noreferrer" target="_blank">
          Standard Licensed Application End User License Agreement
        </a>
        {' also applies. Apple and its subsidiaries are third-party beneficiaries of these terms and may enforce them.'}
      </>,
      'If the app fails to meet any applicable warranty, you may notify Apple for a refund of the purchase price. Apple has no other warranty obligation.',
    ],
  },
  {
    title: 'General',
    points: [
      `These terms are governed by the laws of ${APP_INFO.governingLaw}.`,
      'If any part of these terms is found unenforceable, the rest remains in effect.',
      'We may update these terms. The new date at the top of this page shows when they last changed, and continued use means you accept them.',
      <>
        {'Questions? Visit the '}
        <a href="/support" className={link}>
          Support page
        </a>
        {'. See also our '}
        <a href="/privacy" className={link}>
          Privacy Policy
        </a>
        {'.'}
      </>,
    ],
  },
]

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      intro={`By installing or using ${APP_INFO.name}, you agree to these terms. They act as the end user licence agreement (EULA) for every store the app is offered in.`}
      sections={sections}
    />
  )
}
