import {
  Baby, Smile, Sparkles, FlaskConical, Leaf, Eye, Apple, Ear, Stethoscope, Brain, Bone,
  Heart, Syringe, MessageCircleHeart, Ambulance, type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  baby: Baby, smile: Smile, sparkles: Sparkles, flask: FlaskConical, leaf: Leaf, eye: Eye,
  apple: Apple, ear: Ear, stethoscope: Stethoscope, brain: Brain, bone: Bone, heart: Heart,
  syringe: Syringe, message: MessageCircleHeart, ambulance: Ambulance,
};

export function Icon({ name, className }: { name: string; className?: string }) {
  const C = icons[name] ?? Heart;
  return <C aria-hidden className={className} />;
}
