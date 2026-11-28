import {
  Activity, Ambulance, Award, BadgeCheck, Baby, BedDouble, ScanLine, ClipboardCheck, Cross, Flame, HardHat,
  Headset, HeartPulse, Scale, Siren, Target, Users, type LucideIcon, Waves,
} from "lucide-react"
import type { IconKey } from "@/content/services"

const map: Record<IconKey, LucideIcon> = {
  siren: Siren,
  target: Target,
  award: Award,
  heart: HeartPulse,
  activity: Activity,
  baby: Baby,
  users: Users,
  pulse: Waves,
  cross: Cross,
  flame: Flame,
  clipboard: ClipboardCheck,
  badge: BadgeCheck,
  headset: Headset,
  hardhat: HardHat,
  scale: Scale,
  scan: ScanLine,
  bed: BedDouble,
  ambulance: Ambulance,
}

export function ServiceIcon({ name, className }: { name: IconKey; className?: string }) {
  const Icon = map[name]
  return <Icon className={className} aria-hidden strokeWidth={1.75} />
}
