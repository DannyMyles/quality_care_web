"use client"

import { animate, useInView, useReducedMotion } from "motion/react"
import { useEffect, useRef, useState } from "react"

export function StatCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" })
  const reduce = useReducedMotion()
  const [n, setN] = useState(value)
  const [armed, setArmed] = useState(false)

  // Server render shows the real number; animate from zero only once visible.
  useEffect(() => {
    if (reduce) return
    setArmed(true)
    setN(0)
  }, [reduce])

  useEffect(() => {
    if (!inView || !armed) return
    const c = animate(0, value, { duration: 1.6, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setN(Math.round(v)) })
    return () => c.stop()
  }, [inView, armed, value])

  return (
    <span ref={ref} className="tabular-nums">
      {n.toLocaleString("en-KE")}
      {suffix}
    </span>
  )
}
