import {
  Package,
  ShieldAlert,
  Navigation,
  Building2,
  Info,
  Zap,
  AlertTriangle,
  Hammer,
  MapPin,
  TreePine,
  Users,
  Briefcase,
  type LucideIcon,
} from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  Package,
  ShieldAlert,
  Navigation,
  Building2,
  Info,
  Zap,
  AlertTriangle,
  Hammer,
  MapPin,
  TreePine,
  Users,
  Briefcase,
};

export function getIcon(name: string): LucideIcon {
  return iconMap[name] || Package;
}
