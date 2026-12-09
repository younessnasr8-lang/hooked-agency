import {
  BarChart3,
  Bed,
  Briefcase,
  Building2,
  Car,
  ChartNoAxesColumnIncreasing,
  Cpu,
  Flower2,
  Globe,
  GraduationCap,
  HardHat,
  HeartPulse,
  Laptop,
  Layers,
  Megaphone,
  Palette,
  Search,
  ShoppingBag,
  Sparkles,
  Target,
  Utensils,
  Video,
  type LucideProps,
} from 'lucide-react'
import type { IconName } from '@/fields/common'

const map: Record<IconName, React.ComponentType<LucideProps>> = {
  chart: ChartNoAxesColumnIncreasing,
  megaphone: Megaphone,
  search: Search,
  layers: Layers,
  laptop: Laptop,
  video: Video,
  'bar-chart': BarChart3,
  cpu: Cpu,
  target: Target,
  sparkles: Sparkles,
  palette: Palette,
  globe: Globe,
  bed: Bed,
  utensils: Utensils,
  building: Building2,
  'shopping-bag': ShoppingBag,
  flower: Flower2,
  briefcase: Briefcase,
  car: Car,
  'heart-pulse': HeartPulse,
  'hard-hat': HardHat,
  'graduation-cap': GraduationCap,
}

export function Icon({ name, ...props }: { name?: string | null } & Omit<LucideProps, 'name'>) {
  const Cmp = map[(name as IconName) || 'sparkles'] ?? Sparkles
  return <Cmp aria-hidden="true" strokeWidth={1.75} {...props} />
}
