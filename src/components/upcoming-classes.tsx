import { ButtonLink } from "./button"
import { ClassCard } from "./class-calendar"
import { courseColour } from "@/lib/course-colours"
import { Reveal } from "./reveal"
import { SectionHeading } from "./section-heading"
import { getClasses } from "@/lib/qc"


/** The next open classes, live from the Quality Care system. Renders nothing if there are none. */
export async function UpcomingClasses({ course, limit = 6, title = "Upcoming classes", eyebrow = "Training Calendar" }: { course?: string; limit?: number; title?: string; eyebrow?: string }) {
  const all = await getClasses(course)
  const next = (all ?? []).filter((c) => c.open).slice(0, limit)
  if (!next.length) return null
  return (
    <section className="container-page mt-24 sm:mt-32" aria-labelledby="upcoming-title">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <Reveal>
          <SectionHeading eyebrow={eyebrow} title={<span id="upcoming-title">{title}</span>} text="Dates, fees and CPD points straight from our timetable. Enrol yourself or your whole team online." />
        </Reveal>
        <Reveal delay={0.1}>
          <ButtonLink href={course ? `/calendar/?course=${course}` : "/calendar/"} variant="outline">Full training calendar</ButtonLink>
        </Reveal>
      </div>
      <ul className="mt-10 grid gap-3 lg:grid-cols-2">
        {next.map((c, i) => (
          <li key={c.id}>
            <Reveal delay={Math.min(i, 5) * 0.05} className="h-full">
              <ClassCard c={c} colour={courseColour(c.course)} />
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}
