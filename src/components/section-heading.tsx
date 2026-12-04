import { cn } from "./cn"

type Props = {
  eyebrow?: string
  title: React.ReactNode
  text?: React.ReactNode
  align?: "left" | "center"
  /** "light" is for dark bands. */
  tone?: "dark" | "light"
  className?: string
  as?: "h1" | "h2"
}

/** Small spaced label, a large serif heading, and an optional short introduction. */
export function SectionHeading({ eyebrow, title, text, align = "left", tone = "dark", className, as: H = "h2" }: Props) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <p className={cn("eyebrow", tone === "light" && "text-sky-soft")}>{eyebrow}</p>}
      <H className={cn("mt-4 text-[1.9rem] sm:text-4xl lg:text-[2.6rem]", tone === "light" && "text-white")}>{title}</H>
      {text && (
        <p className={cn("mt-6 text-lg", tone === "light" ? "text-white/75" : "text-muted", align === "center" && "mx-auto max-w-2xl")}>{text}</p>
      )}
    </div>
  )
}
