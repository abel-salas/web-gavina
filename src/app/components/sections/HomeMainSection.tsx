import Image from 'next/image';
import { LogoText } from '../LogoText';
import { Container } from '../ui/Container';
import { ButtonLink } from '../ui/Button';
import { Icon } from '../ui/Icon';

interface HomeMainSectionProps {
  subtitle: string;
  description: string;
  ctaText?: string;
  ctaHref?: string;
  ctaSecondaryText?: string;
  ctaSecondaryHref?: string;
  backgroundImage?: string;
  backgroundAlt?: string;
}

export function HomeMainSection({
  subtitle,
  description,
  ctaText,
  ctaHref,
  ctaSecondaryText,
  ctaSecondaryHref,
  backgroundImage,
  backgroundAlt,
}: HomeMainSectionProps) {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-4rem)] items-center overflow-hidden bg-sea-950 text-cream-50 md:min-h-[calc(100svh-5rem)]">
      {backgroundImage && (
        <Image
          src={backgroundImage}
          alt={backgroundAlt || 'Restaurant Banys La Gavina'}
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          quality={82}
          className="object-cover"
        />
      )}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-sea-950/55 via-sea-950/35 to-sea-950/85"
        aria-hidden="true"
      />

      <Container className="relative z-10 py-16 text-center sm:py-20">
        <h1 className="mx-auto w-full max-w-md text-cream-50 sm:max-w-lg">
          <span className="sr-only">Restaurant Banys La Gavina</span>
          <LogoText className="w-logo-home-section mx-auto" />
        </h1>

        <p className="mx-auto mt-6 max-w-2xl font-display text-2xl italic leading-snug text-cream-100 sm:mt-8 sm:text-3xl md:text-4xl">
          {subtitle}
        </p>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-cream-100/80 sm:text-lg">
          {description}
        </p>

        <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
          {ctaText && ctaHref && (
            <ButtonLink href={ctaHref} size="lg">
              {ctaText}
              <Icon name="arrow_forward" className="h-4 w-4" />
            </ButtonLink>
          )}
          {ctaSecondaryText && ctaSecondaryHref && (
            <ButtonLink href={ctaSecondaryHref} variant="light" size="lg">
              {ctaSecondaryText}
            </ButtonLink>
          )}
        </div>
      </Container>
    </section>
  );
}
