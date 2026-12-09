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
      'Google Play and Microsoft Store refund requests must be made through the store you purchased from.',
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
    title: 'Assumption of risk',
    points: [
      'Electrical, plumbing, construction, automotive and other trade work involves serious risks, including electric shock, arc flash, burns, falls, fire, explosion, flooding, exposure to hazardous substances, property damage, serious personal injury and death.',
      'You alone decide whether and how to use any information in the app. You are responsible for following the code adopted in your area, permit and inspection requirements, manufacturer instructions and safe work practices, and for using qualified, licensed people where the law requires them.',
      <strong key="risk" className="font-semibold text-foreground">
        YOU EXPRESSLY ACKNOWLEDGE AND VOLUNTARILY ASSUME ALL RISKS, KNOWN AND UNKNOWN, ARISING FROM YOUR USE OF, OR RELIANCE ON, THE APP.
      </strong>,
    ],
  },
  {
    title: 'Release and waiver of liability',
    points: [
      <strong key="release" className="font-semibold text-foreground">
        {`TO THE FULLEST EXTENT PERMITTED BY LAW, YOU RELEASE, WAIVE AND DISCHARGE ${APP_INFO.developer.toUpperCase()}, ITS OWNERS, EMPLOYEES, CONTRACTORS AND CONTRIBUTORS FROM ANY AND ALL CLAIMS, DEMANDS AND CAUSES OF ACTION FOR PERSONAL INJURY, ILLNESS, DEATH, PROPERTY DAMAGE OR OTHER LOSS ARISING FROM YOUR USE OF THE APP, INCLUDING CLAIMS CAUSED BY THEIR NEGLIGENCE, BREACH OF CONTRACT, OR ERRORS OR OMISSIONS IN THE CONTENT.`}
      </strong>,
      'This release binds you and, to the extent the law allows, your heirs, executors, administrators, personal representatives and anyone claiming on your behalf.',
    ],
  },
  {
    title: 'Limitation of liability',
    points: [
      `To the fullest extent the law allows, ${APP_INFO.developer} is not liable for any personal injury, death, property damage, fire, loss of income or business, data loss, code violation, failed exam or inspection, or any indirect, incidental, special, consequential or punitive damages arising from use of, or inability to use, the app, even if we were told such damages were possible.`,
      'Our total liability for any claim, of any kind, is limited to the amount you paid for the app.',
    ],
  },
  {
    title: 'Indemnity',
    points: [
      `You agree to indemnify and hold harmless ${APP_INFO.developer}, its owners and contributors from any claim, loss or expense, including reasonable legal fees, brought by a third party and arising from work you perform, your use of the app, or your breach of these terms.`,
    ],
  },
  {
    title: 'Your statutory rights',
    points: [
      'Some jurisdictions, including under consumer protection laws such as the Ontario Consumer Protection Act, 2002, do not allow certain warranties or liabilities to be excluded or limited. Where that is the case, those exclusions and limits apply only to the extent the law permits, and nothing in these terms removes rights you have that cannot be waived.',
    ],
  },
  {
    title: 'Acceptance',
    points: [
      'The app asks you to accept these terms before first use, and again when they change materially. By checking the box and selecting “I agree”, or by continuing to use the app, you confirm that you have read and understood these terms, including the assumption of risk and release, and agree to be bound by them.',
      'If you do not agree, do not use the app.',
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
