import type { ReactNode } from 'react';
import { cn } from '@/app/lib/cn';

type SectionTone = 'cream' | 'sand' | 'white' | 'sea' | 'none';

const TONES: Record<SectionTone, string> = {
  cream: 'bg-cream-50 text-sea-900',
  sand: 'bg-cream-100 text-sea-900',
  white: 'bg-white text-sea-900',
  sea: 'bg-sea-950 text-cream-50',
  none: '',
};

export function Section({
  children,
  tone = 'cream',
  className,
  id,
  compact = false,
}: {
  children: ReactNode;
  tone?: SectionTone;
  className?: string;
  id?: string;
  compact?: boolean;
}) {
  return (
    <section
      id={id}
      className={cn(TONES[tone], compact ? 'py-12 md:py-16' : 'py-14 md:py-24', className)}
    >
      {children}
    </section>
  );
}
