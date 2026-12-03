import Image from "next/image"
import Link from "next/link"
import { cn } from "./cn"

/** Q mark plus the Quality Care wordmark, both from the original logo files. */
export function Logo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2.5", className)} aria-label="Quality Care home">
      <Image
        src="/images/brand/quality-care-mark.png"
        alt=""
        width={512}
        height={512}
        className={cn("size-10 shrink-0 sm:size-11", tone === "light" && "rounded-sm bg-white p-1")}
        priority
      />
      <Image
        src={tone === "light" ? "/images/brand/quality-care-logo-white.png" : "/images/brand/quality-care-logo.png"}
        alt="Quality Care – Excellence in Affordable Training"
        width={640}
        height={152}
        className="h-8 w-auto sm:h-9"
        priority
      />
    </Link>
  )
}
