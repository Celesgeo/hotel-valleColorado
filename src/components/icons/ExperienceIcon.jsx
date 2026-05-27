import {
  Mountain,
  BedDouble,
  Leaf,
  UtensilsCrossed,
  Waves,
  Camera,
  Car,
  Coffee,
  Shield,
  Wifi,
} from 'lucide-react'

const iconMap = {
  mountain: Mountain,
  bed: BedDouble,
  leaf: Leaf,
  utensils: UtensilsCrossed,
  waves: Waves,
  camera: Camera,
  car: Car,
  coffee: Coffee,
  shield: Shield,
  wifi: Wifi,
}

export default function ExperienceIcon({ name, className = 'w-8 h-8' }) {
  const Icon = iconMap[name] || Mountain
  return <Icon className={className} strokeWidth={1.25} />
}
