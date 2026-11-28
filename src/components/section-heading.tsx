import { cn } from "./cn"

type Props = {
  eyebrow?: string
  title: React.ReactNode
  text?: React.ReactNode
  align?: "left" | "center"
  tone?: "dark" | "light"
  className?: string
  as?: "h1" | "h2"
}

export function SectionHeading({ eyebrow, title, text, align = "left", tone = "dark", className, as: H = "h2" }: Props) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <p className={cn("eyebrow", tone === "light" && "text-sky before:bg-white")}>{eyebrow}</p>
      )}
      <H
        className={cn(
          "display mt-4 text-[2rem] sm:text-[2.6rem] lg:text-5xl",
          tone === "light" && "text-white",
        )}
      >
        {title}
      </H>
      {text && (
        <p className={cn("mt-5 text-lg leading-relaxed", tone === "light" ? "text-white/75" : "text-slate")}>{text}</p>
      )}
    </div>
  )
}
