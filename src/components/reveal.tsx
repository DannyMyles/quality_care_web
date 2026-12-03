"use client"

import { motion, type HTMLMotionProps } from "motion/react"

type Props = HTMLMotionProps<"div"> & { delay?: number; y?: number; as?: "div" | "li" }

/** Fades content up once as it scrolls into view. Use as="li" inside lists. MotionConfig honours reduced motion. */
export function Reveal({ delay = 0, y = 28, as = "div", children, ...rest }: Props) {
  const Tag = as === "li" ? motion.li : motion.div
  return (
    <Tag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      {...(rest as HTMLMotionProps<"div"> & HTMLMotionProps<"li">)}
    >
      {children}
    </Tag>
  )
}
