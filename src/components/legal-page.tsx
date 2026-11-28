import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { Reveal } from "./reveal"

type Props = {
  eyebrow: string
  title: string
  intro: React.ReactNode
  updated?: string
  sections: { id: string; title: string; body: React.ReactNode }[]
}

/** Long-form text page: header, sticky contents list, readable column. */
export function LegalPage({ eyebrow, title, intro, updated, sections }: Props) {
  return (
    <>
      <section className="container-page pt-28 sm:pt-32">
        <div className="rounded-[2rem] bg-white px-6 py-12 shadow-soft sm:px-12 sm:py-16">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-1 text-sm text-muted">
              <li><Link href="/" className="hover:text-indigo">Home</Link></li>
              <li className="flex items-center gap-1"><ChevronRight className="size-3.5" aria-hidden /><span aria-current="page" className="text-ink">{title}</span></li>
            </ol>
          </nav>
          <Reveal>
            <p className="eyebrow mt-8">{eyebrow}</p>
            <h1 className="display mt-4 text-[2.4rem] sm:text-5xl lg:text-6xl">{title}</h1>
            <div className="mt-6 max-w-3xl text-lg leading-relaxed">{intro}</div>
            {updated && <p className="mt-6 text-sm font-medium text-muted">Last updated: {updated}</p>}
          </Reveal>
        </div>
      </section>

      <section className="container-page mt-12">
        <div className="grid gap-10 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <nav aria-label="On this page" className="lg:sticky lg:top-28">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">On this page</p>
              <ol className="mt-4 space-y-1 border-l border-line">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-sm text-slate transition-colors hover:border-indigo hover:text-indigo">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>
          <div className="space-y-4 lg:col-span-9">
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} className="scroll-mt-28 rounded-[1.75rem] bg-white p-6 shadow-soft sm:p-9">
                <h2 className="flex items-baseline gap-3 text-2xl font-bold">
                  <span className="text-sm font-bold text-sky-600">{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </h2>
                <div className="prose-qc mt-4">{s.body}</div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
