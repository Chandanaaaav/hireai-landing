import {
  BarChart3,
  BookOpen,
  Brain,
  Briefcase,
  Building2,
  CalendarCheck,
  CheckCircle2,
  ClipboardCheck,
  Cloud,
  Compass,
  Eye,
  FileText,
  Globe,
  GraduationCap,
  Layers,
  Link2,
  Lock,
  Mic,
  Rocket,
  Shield,
  Users,
  Video,
  type LucideIcon,
} from "lucide-react";
import type { FeatureIconName } from "@/data/features";

export type CircleAccent = "yellow" | "green" | "salmon" | "light" | "orange" | "navy";

const accentMap: Record<CircleAccent, string> = {
  yellow: "bg-[#F9D460] text-[#1A1C1E]",
  green: "bg-[#7DCA86] text-[#1A1C1E]",
  salmon: "bg-[#EB9288] text-[#1A1C1E]",
  light: "bg-[#F4F6FA] text-[#272B69]",
  orange: "bg-[#F49426] text-[#1A1C1E]",
  navy: "bg-[#272B69] text-white",
};

const icons: Record<string, LucideIcon> = {
  brain: Brain,
  video: Video,
  "shield-eye": Eye,
  mic: Mic,
  "bar-chart": BarChart3,
  link: Link2,
  "file-text": FileText,
  users: Users,
  "clipboard-check": ClipboardCheck,
  globe: Globe,
  "calendar-check": CalendarCheck,
  lock: Lock,
  building: Building2,
  "graduation-cap": GraduationCap,
  layers: Layers,
  briefcase: Briefcase,
  rocket: Rocket,
  shield: Shield,
  cloud: Cloud,
  "check-circle": CheckCircle2,
  compass: Compass,
  book: BookOpen,
};

/** Flat brand icon inside a coloured circle (Rooman Brand Kit: single-colour icon, no gradients). */
export function IconCircle({ icon, accent = "orange", size = "md" }: { icon: string; accent?: CircleAccent; size?: "sm" | "md" | "lg" }) {
  const Icon = icons[icon] ?? Brain;
  const dims = size === "lg" ? "h-14 w-14" : size === "sm" ? "h-9 w-9" : "h-12 w-12";
  const iconDims = size === "lg" ? "h-6 w-6" : size === "sm" ? "h-4 w-4" : "h-5 w-5";
  return (
    <span className={`inline-flex ${dims} shrink-0 items-center justify-center rounded-full ${accentMap[accent]}`} aria-hidden="true">
      <Icon className={iconDims} strokeWidth={2} />
    </span>
  );
}

export function FeatureIconCircle({ icon, accent, size }: { icon: FeatureIconName; accent: CircleAccent; size?: "sm" | "md" | "lg" }) {
  return <IconCircle icon={icon} accent={accent} size={size} />;
}
