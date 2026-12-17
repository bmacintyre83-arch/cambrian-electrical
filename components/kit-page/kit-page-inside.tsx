import { KIT_PAGE_GROUPS, type KitPage } from '@/lib/kit-pages'

const FACTS = [
  { title: 'Works offline', body: 'Calculators, references and quizzes keep working with no signal on site.' },
  { title: 'No ads, no account', body: 'Nothing is tracked and you never have to sign up.' },
  { title: 'Every screen size', body: 'Phones, tablets and Windows PCs, in light or dark mode.' },
] as const

export function KitPageInside({ kit }: { kit: KitPage }) {
  const groups = KIT_PAGE_GROUPS.map((group) => ({
    ...group,
    tools: kit.tools.filter((tool) => tool.group === group.id),
  })).filter((group) => group.tools.length > 0)

  return (
    <section aria-labelledby="inside" className="border-t border-border bg-card/40">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5 py-16 md:px-8 md:py-24">
        <div className="flex max-w-2xl flex-col gap-3">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            {`${kit.tools.length} tools in one app`}
          </p>
          <h2 id="inside" className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            {"What's inside"}
          </h2>
        </div>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {groups.map((group) => (
            <div key={group.id} className="flex flex-col gap-4">
              <h3 className="border-b border-border pb-3 text-lg font-semibold">{group.label}</h3>
              <ul className="flex flex-col gap-4">
                {group.tools.map(({ id, label, blurb, Icon }) => (
                  <li key={id} className="flex items-start gap-3">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                      <Icon className="size-4" aria-hidden />
                    </span>
                    <span className="flex flex-col gap-0.5">
                      <span className="font-medium leading-snug">{label}</span>
                      <span className="text-sm leading-relaxed text-muted-foreground">{blurb}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <dl className="grid gap-6 border-t border-border pt-10 md:grid-cols-3 md:gap-8">
          {FACTS.map((fact) => (
            <div key={fact.title} className="flex flex-col gap-1">
              <dt className="font-semibold">{fact.title}</dt>
              <dd className="leading-relaxed text-muted-foreground">{fact.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
