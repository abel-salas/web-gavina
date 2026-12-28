import { cn } from '@/app/lib/cn';

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'left',
  tone = 'dark',
  className,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: 'left' | 'center';
  tone?: 'dark' | 'light';
  className?: string;
}) {
  const isLight = tone === 'light';
  return (
    <div
      className={cn(
        'max-w-2xl',
        align === 'center' && 'mx-auto text-center',
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            'mb-3 text-xs font-semibold uppercase tracking-[0.22em]',
            isLight ? 'text-terracotta-300' : 'text-terracotta-600'
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          'font-display text-3xl leading-[1.08] sm:text-4xl md:text-5xl',
          isLight ? 'text-cream-50' : 'text-sea-900'
        )}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={cn(
            'mt-4 text-base leading-relaxed sm:text-lg',
            isLight ? 'text-cream-100/80' : 'text-sea-700/80'
          )}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
