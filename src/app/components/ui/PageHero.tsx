import type { ReactNode } from 'react';
import Image from 'next/image';
import { cn } from '@/app/lib/cn';
import { Container } from './Container';

export function PageHero({
  eyebrow,
  title,
  subtitle,
  description,
  imageSrc,
  imageAlt = '',
  background,
  priority = true,
  align = 'center',
  size = 'default',
  children,
  className,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  background?: ReactNode;
  priority?: boolean;
  align?: 'left' | 'center';
  size?: 'compact' | 'default' | 'tall';
  children?: ReactNode;
  className?: string;
}) {
  const heights = {
    compact: 'min-h-[46svh] md:min-h-[54vh]',
    default: 'min-h-[58svh] md:min-h-[68vh]',
    tall: 'min-h-[72svh] md:min-h-[80vh]',
  };

  return (
    <section className={cn('relative isolate overflow-hidden bg-sea-950 text-cream-50', heights[size], className)}>
      <div className="absolute inset-0">
        {background ?? (
          imageSrc && (
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              priority={priority}
              fetchPriority={priority ? 'high' : undefined}
              sizes="100vw"
              quality={82}
              className="object-cover"
            />
          )
        )}
      </div>
      <div
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-sea-950/60 via-sea-950/35 to-sea-950/80"
        aria-hidden="true"
      />

      <Container
        className={cn(
          'relative z-20 flex min-h-[inherit] flex-col justify-end pb-20 pt-14 sm:pb-16 sm:pt-16 md:pb-24 md:pt-24',
          align === 'center' ? 'items-center text-center' : 'items-start text-left'
        )}
      >
        <div className={cn('max-w-3xl', align === 'left' && 'max-w-2xl')}>
          {eyebrow && (
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-cream-100/85">
              {eyebrow}
            </p>
          )}
          <h1 className="font-display text-4xl leading-[1.05] text-cream-50 sm:text-5xl md:text-6xl lg:text-7xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-4 font-display text-xl italic text-cream-100 sm:text-2xl md:text-3xl">
              {subtitle}
            </p>
          )}
          {description && (
            <p
              className={cn(
                'mt-5 text-base leading-relaxed text-cream-100/85 sm:text-lg',
                align === 'center' && 'mx-auto max-w-2xl'
              )}
            >
              {description}
            </p>
          )}
          {children && <div className="mt-8 flex flex-wrap gap-3 sm:gap-4" style={{ justifyContent: align === 'center' ? 'center' : 'flex-start' }}>{children}</div>}
        </div>
      </Container>
    </section>
  );
}
