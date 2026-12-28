import Image from 'next/image';
import { CONTACT_INFO } from '@/app/lib/contact-info';
import { Container } from '../ui/Container';
import { ButtonLink } from '../ui/Button';
import { Icon } from '../ui/Icon';

interface LocationSectionProps {
  locale?: string;
  title: string;
  backgroundImage?: string;
  backgroundAlt?: string;
  subtitle?: string;
  description?: string;
  descript_seo_1?: string;
  descript_seo?: string;
}

const DIRECTIONS_LABELS: Record<string, string> = {
  es: 'Cómo llegar',
  en: 'Get directions',
  ca: 'Com arribar',
  de: 'Wegbeschreibung',
  nl: 'Routebeschrijving',
};

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Restaurant+Banys+La+Gavina+Calella';

export function LocationSection({
  locale = 'es',
  title,
  backgroundImage,
  backgroundAlt,
  subtitle,
  description,
  descript_seo_1,
  descript_seo,
}: LocationSectionProps) {
  return (
    <section className="bg-cream-100 py-14 md:py-24">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            {subtitle && (
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-terracotta-600">
                {subtitle}
              </p>
            )}
            <h2 className="font-display text-3xl leading-tight text-sea-900 sm:text-4xl md:text-5xl">
              {title}
            </h2>
            {description && (
              <p className="mt-4 text-base leading-relaxed text-sea-700 sm:text-lg">
                {description}
              </p>
            )}
            {descript_seo && (
              <p className="mt-4 text-sm leading-relaxed text-sea-700/80 sm:text-base">
                {descript_seo}
              </p>
            )}
            {descript_seo_1 && (
              <p className="mt-3 text-sm leading-relaxed text-sea-700/80 sm:text-base">
                {descript_seo_1}
              </p>
            )}

            <div className="mt-6 space-y-2 text-sm text-sea-700">
              <p className="flex items-start gap-2.5">
                <Icon name="place" className="mt-0.5 h-4 w-4 text-terracotta-600" />
                <span>{CONTACT_INFO.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Icon name="phone" className="h-4 w-4 text-terracotta-600" />
                <a href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`} className="hover:text-terracotta-600">
                  {CONTACT_INFO.phone}
                </a>
              </p>
            </div>

            <div className="mt-7">
              <ButtonLink href={MAPS_URL} variant="secondary" target="_blank" rel="noopener noreferrer">
                {DIRECTIONS_LABELS[locale] || DIRECTIONS_LABELS.es}
                <Icon name="arrow_forward" className="h-4 w-4" />
              </ButtonLink>
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-cream-200">
            {backgroundImage ? (
              <Image
                src={backgroundImage}
                alt={backgroundAlt || 'Ubicación del restaurante Banys La Gavina'}
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                quality={82}
                className="object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-sea-300">
                <Icon name="place" className="h-14 w-14" />
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
