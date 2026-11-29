import { Panel } from '@/components/toolkit/primitives'
import { InfoCard, Note } from '../ui'

const STAGES = [
  {
    stage: 'Student and pre-apprentice',
    summary: 'High school tech, a college pre-apprenticeship or a trade school program.',
    learn: ['Tools, materials and fittings by name', 'Shop math: fractions, offsets, pressure and slope', 'Reading drawings and isometrics', 'Basic safety and WHMIS'],
    next: 'Find a sponsoring employer and register as an apprentice.',
  },
  {
    stage: 'Apprentice',
    summary: 'Paid on-the-job training under a licensed plumber, with blocks of in-school training at each level.',
    learn: ['Roughing in DWV and water piping', 'Soldering, press, PEX and solvent joints', 'Venting, trap arms and fixture setting', 'Code sections for each install'],
    next: 'Log your hours, finish each school level and prepare for the certification exam.',
  },
  {
    stage: 'Journeyperson',
    summary: 'Certified and able to work on your own. In Canada, the Red Seal lets you work across provinces.',
    learn: ['Sizing water and drainage systems', 'Backflow, water heaters and boilers', 'Troubleshooting and service work', 'Leading crews and training apprentices'],
    next: 'Add specialties, or build toward a master or contractor licence.',
  },
  {
    stage: 'Master and contractor',
    summary: 'Pulls permits, designs systems, runs jobs and takes responsibility for the work.',
    learn: ['Full code and permit process', 'Estimating, bidding and contracts', 'Business, insurance and safety programs', 'Mentoring the next generation'],
    next: 'Keep current: codes change every edition cycle.',
  },
]

const SPECIALTIES = [
  { title: 'Gas fitter', body: 'Gas piping and appliances. Licensed separately in most provinces and states.' },
  { title: 'Backflow tester', body: 'Tests and certifies backflow assemblies. Usually a separate certificate with renewal.' },
  { title: 'Steamfitter and pipefitter', body: 'Industrial and commercial process, steam and hydronic piping.' },
  { title: 'Medical gas installer', body: 'Oxygen, vacuum and medical air piping in hospitals and clinics.' },
  { title: 'Service and drain technician', body: 'Diagnostics, camera inspection, jetting and repairs.' },
  { title: 'Plumbing inspector', body: 'Reviews permits and inspects work for the authority having jurisdiction.' },
]

export function CareerPath() {
  return (
    <div className="flex flex-col gap-6">
      <ol className="flex flex-col gap-4">
        {STAGES.map((s, i) => (
          <li key={s.stage} className="flex gap-4">
            <div className="flex flex-col items-center" aria-hidden="true">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary font-mono text-sm font-semibold text-primary-foreground">
                {i + 1}
              </span>
              {i < STAGES.length - 1 && <span className="w-0.5 flex-1 bg-primary/20" />}
            </div>
            <section className="mb-2 flex min-w-0 flex-1 flex-col gap-3 rounded-xl border bg-card p-5">
              <h3 className="text-base font-semibold tracking-tight">{s.stage}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{s.summary}</p>
              <ul className="grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2">
                {s.learn.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="text-sm">
                <span className="font-medium">{'Next step: '}</span>
                <span className="text-muted-foreground">{s.next}</span>
              </p>
            </section>
          </li>
        ))}
      </ol>

      <Panel title="Specialties" description="Ways to grow once you are certified.">
        <div className="grid gap-3 sm:grid-cols-2">
          {SPECIALTIES.map((s) => (
            <InfoCard key={s.title} title={s.title}>
              <p>{s.body}</p>
            </InfoCard>
          ))}
        </div>
      </Panel>

      <Note>
        {
          'Apprenticeship length, hours and licensing differ by province and state. In Ontario the plumber trade is 306A; in most of the US the path runs apprentice, journeyman, then master. Check with your provincial apprenticeship office or state licensing board.'
        }
      </Note>
    </div>
  )
}
