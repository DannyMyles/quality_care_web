import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { cn } from "./cn"

type Variant = "primary" | "light" | "outline" | "outline-light" | "sky"

const styles: Record<Variant, { base: string; dot: string }> = {
  primary: { base: "bg-indigo text-white hover:bg-indigo-600 shadow-[0_10px_24px_-10px_rgb(46_48_148/0.7)]", dot: "bg-white text-indigo" },
  sky: { base: "bg-sky-600 text-white hover:bg-[#00688f] shadow-[0_10px_24px_-10px_rgb(0_163_224/0.7)]", dot: "bg-white text-sky-600" },
  light: { base: "bg-white text-ink hover:bg-ice", dot: "bg-indigo text-white" },
  outline: { base: "border border-ink/15 bg-white/60 text-ink hover:border-indigo hover:text-indigo", dot: "bg-lilac text-indigo" },
  "outline-light": { base: "border border-white/30 text-white hover:bg-white/10", dot: "bg-white/15 text-white" },
}

type Props = {
  href: string
  children: React.ReactNode
  variant?: Variant
  arrow?: boolean
  className?: string
  external?: boolean
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">

/** Pill button with an optional circular arrow that nudges on hover. */
export function ButtonLink({ href, children, variant = "primary", arrow = true, className, external, ...rest }: Props) {
  const s = styles[variant]
  const cls = cn(
    "group/btn inline-flex min-h-12 items-center gap-3 rounded-full py-1.5 text-[0.95rem] font-semibold transition-all duration-300 active:scale-[0.98]",
    arrow ? "pl-6 pr-1.5" : "px-6",
    s.base,
    className,
  )
  const inner = (
    <>
      <span>{children}</span>
      {arrow && (
        <span className={cn("grid size-9 place-items-center rounded-full transition-transform duration-300 group-hover/btn:rotate-45", s.dot)}>
          <ArrowUpRight className="size-4" aria-hidden />
        </span>
      )}
    </>
  )
  const isPlain = external || /^(tel:|mailto:|https?:)/.test(href)
  return isPlain ? (
    <a href={href} className={cls} {...rest}>{inner}</a>
  ) : (
    <Link href={href} className={cls} {...rest}>{inner}</Link>
  )
}

/** Small round arrow used at the corner of cards. */
export function ArrowDot({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "grid size-11 shrink-0 place-items-center rounded-full transition-all duration-300 group-hover:rotate-45",
        className ?? "bg-white text-ink group-hover:bg-indigo group-hover:text-white",
      )}
    >
      <ArrowUpRight className="size-[18px]" />
    </span>
  )
}
