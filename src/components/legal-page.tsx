import { PageHero } from "./page-hero"

type Props = {
  eyebrow: string
  title: string
  intro: React.ReactNode
  updated?: string
  /** Banner photograph. */
  image?: string
  sections: { id: string; title: string; body: React.ReactNode }[]
}

/** Long-form text page: header, sticky contents list, readable column. */
export function LegalPage({ eyebrow, title, intro, updated, image, sections }: Props) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} image={image} crumbs={[{ label: "Home", href: "/" }, { label: title }]} />

      <section className="container-page py-20 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <nav aria-label="On this page" className="lg:sticky lg:top-28">
              <p className="eyebrow">On this page</p>
              <ol className="mt-4 space-y-1 border-l border-line">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-sm text-slate transition-colors hover:border-sky hover:text-ink">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>
          <div className="lg:col-span-8 lg:col-start-5">
            <div className="text-lg text-slate">{intro}</div>
            {updated && <p className="mt-4 text-sm text-muted">Last updated: {updated}</p>}
            <div className="mt-12 divide-y divide-line border-t border-line">
              {sections.map((s, i) => (
                <section key={s.id} id={s.id} className="scroll-mt-28 py-10">
                  <h2 className="flex items-baseline gap-4 text-2xl">
                    <span className="font-serif text-xl font-light text-sky-600">{String(i + 1).padStart(2, "0")}</span>
                    {s.title}
                  </h2>
                  <div className="prose-qc mt-5">{s.body}</div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
