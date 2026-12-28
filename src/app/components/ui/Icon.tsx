import type { CSSProperties } from 'react';
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Circle,
  Clock,
  Egg,
  Eye,
  Fish,
  FlaskConical,
  Flower2,
  Info,
  Landmark,
  Leaf,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Milk,
  Music2,
  Nut,
  PartyPopper,
  Phone,
  Smartphone,
  Sofa,
  SquareParking,
  Sun,
  TrainFront,
  TriangleAlert,
  Umbrella,
  Users,
  UsersRound,
  UtensilsCrossed,
  Waves,
  Wheat,
  Wind,
  X,
  type LucideIcon,
} from 'lucide-react';
import { cn } from '@/app/lib/cn';

const ICONS: Record<string, LucideIcon> = {
  restaurant: UtensilsCrossed,
  place: MapPin,
  phone: Phone,
  smartphone: Smartphone,
  access_time: Clock,
  schedule: Clock,
  call: Phone,
  chat: MessageCircle,
  check_circle: CheckCircle2,
  music_note: Music2,
  wb_sunny: Sun,
  weekend: Sofa,
  info: Info,
  celebration: PartyPopper,
  groups: Users,
  check: Check,
  photo_camera: Camera,
  arrow_forward: ArrowRight,
  close: X,
  keyboard_arrow_down: ChevronDown,
  edit_calendar: CalendarDays,
  warning: TriangleAlert,
  grass: Wheat,
  grain: Wheat,
  set_meal: Fish,
  phishing: Fish,
  fish: Fish,
  local_drink: Milk,
  egg: Egg,
  nature: Nut,
  eco: Leaf,
  leaf: Leaf,
  local_florist: Flower2,
  spa: Flower2,
  science: FlaskConical,
  account_balance: Landmark,
  menu_book: BookOpen,
  family_restroom: UsersRound,
  menu: Menu,
  chevron_left: ChevronLeft,
  chevron_right: ChevronRight,
  mail: Mail,
  waves: Waves,
  visibility: Eye,
  air: Wind,
  '🚂': TrainFront,
  '🏖️': Umbrella,
  '🅿️': SquareParking,
};

interface IconProps {
  name?: string | null;
  className?: string;
  style?: CSSProperties;
  strokeWidth?: number;
  'aria-hidden'?: boolean;
  'aria-label'?: string;
}

export function Icon({
  name,
  className,
  style,
  strokeWidth = 1.75,
  'aria-hidden': ariaHidden = true,
  'aria-label': ariaLabel,
}: IconProps) {
  const Component = (name && ICONS[name]) || Circle;
  return (
    <Component
      role={ariaLabel ? 'img' : undefined}
      aria-hidden={ariaLabel ? undefined : ariaHidden}
      aria-label={ariaLabel}
      className={cn('shrink-0', className)}
      style={style}
      strokeWidth={strokeWidth}
    />
  );
}
