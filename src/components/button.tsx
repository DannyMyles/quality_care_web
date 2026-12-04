import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { cn } from "./cn"

type Variant = "primary" | "light" | "outline" | "outline-light" | "sky" | "text"

const styles: Record<Variant, string> = {
  primary: "bg-sky-100 text-sky-800 hover:bg-sky-200",
  sky: "bg-sky-100 text-sky-800 hover:bg-sky-200",
  light: "bg-white text-ink hover:bg-paper",
  outline: "border border-ink/25 text-ink hover:border-sky-800/40 hover:bg-sky-100 hover:text-sky-800",
  "outline-light": "border border-white/50 text-white hover:border-white hover:bg-white hover:text-ink",
  text: "px-0! min-h-0! text-ink underline decoration-sky/60 underline-offset-[6px] hover:decoration-ink",
}

type Props = {
  href: string
  children: React.ReactNode
  variant?: Variant
  /** A small arrow after the label (default on). */
  arrow?: boolean
  className?: string
  external?: boolean
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">

/** Square, letter-spaced button. Links to other sites, phones and email open as plain links. */
export function ButtonLink({ href, children, variant = "primary", arrow = true, className, external, ...rest }: Props) {
  const cls = cn(
    "group/btn inline-flex min-h-12 items-center justify-center gap-2.5 px-7 text-[0.78rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-300",
    styles[variant],
    className,
  )
  const Icon = /^https?:/.test(href) || external ? ArrowUpRight : ArrowRight
  const inner = (
    <>
      <span>{children}</span>
      {arrow && <Icon className="size-4 shrink-0 transition-transform duration-300 group-hover/btn:translate-x-0.5" aria-hidden />}
    </>
  )
  const isPlain = external || /^(tel:|mailto:|https?:)/.test(href)
  return isPlain ? (
    <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls} {...rest}>
      {inner}
    </Link>
  )
}

/** Small arrow at the corner of linked cards. */
export function ArrowDot({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("grid size-10 shrink-0 place-items-center transition-transform duration-500 group-hover:translate-x-1", className ?? "text-sky-600")}>
      <ArrowRight className="size-5" strokeWidth={1.5} />
    </span>
  )
}
