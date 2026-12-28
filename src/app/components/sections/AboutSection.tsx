import Image from 'next/image';
import { Container } from '../ui/Container';
import { ButtonLink } from '../ui/Button';
import { Icon } from '../ui/Icon';

interface AboutFeature {
  icon: string;
  title: string;
  description: string;
}

interface AboutSectionProps {
  titleSeo: string;
  title: string;
  subtitle?: string;
  description: string;
  backgroundImage?: string;
  backgroundAlt?: string;
  features?: AboutFeature[];
  defaultFeatures?: AboutFeature[];
  historyHref?: string;
  historyLabel?: string;
}

export function AboutSection({
  titleSeo,
  title,
  subtitle,
  description,
  backgroundImage,
  backgroundAlt,
  features,
  defaultFeatures,
  historyHref,
  historyLabel,
}: AboutSectionProps) {
  const displayFeatures = features && features.length > 0
    ? features
    : defaultFeatures && defaultFeatures.length > 0
      ? defaultFeatures
      : [];

  return (
    <section className="bg-cream-50 py-14 md:py-24">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative order-2 lg:order-1">
            <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-cream-200">
              {backgroundImage ? (
                <Image
                  src={backgroundImage}
                  alt={backgroundAlt || 'Historia del restaurante Banys La Gavina'}
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  quality={82}
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-sea-300">
                  <Icon name="restaurant" className="h-14 w-14" />
                </div>
              )}
            </div>
          </div>

          <div className="order-1 lg:order-2">
            {subtitle && (
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-terracotta-600">
                {subtitle}
              </p>
            )}
            <h2 className="font-display text-3xl leading-tight text-sea-900 sm:text-4xl md:text-5xl">
              {title}
            </h2>
            {titleSeo && <p className="mt-3 text-sm text-sea-500">{titleSeo}</p>}
            <p className="mt-4 text-base leading-relaxed text-sea-700 sm:text-lg">
              {description}
            </p>

            {displayFeatures.length > 0 && (
              <div className="mt-8 grid gap-5 border-t border-sea-900/10 pt-6 sm:grid-cols-2">
                {displayFeatures.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <Icon name={feature.icon} className="mt-0.5 h-5 w-5 text-terracotta-600" />
                    <div>
                      <h3 className="font-sans text-base font-semibold text-sea-900">
                        {feature.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-sea-700/80">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {historyHref && historyLabel && (
              <div className="mt-8">
                <ButtonLink href={historyHref} variant="secondary">
                  {historyLabel}
                  <Icon name="arrow_forward" className="h-4 w-4" />
                </ButtonLink>
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
