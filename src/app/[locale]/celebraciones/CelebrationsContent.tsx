import Image from 'next/image';
import type { Route } from 'next';
import { ContactSection } from '@/app/components/sections/ContactSection';
import CelebrationsSlider from '@/app/components/CelebrationsSlider';
import { getLocalizedData } from '@/app/lib/localization';
import { Container } from '@/app/components/ui/Container';
import { Section } from '@/app/components/ui/Section';
import { SectionHeading } from '@/app/components/ui/SectionHeading';
import { PageHero } from '@/app/components/ui/PageHero';
import { ButtonLink } from '@/app/components/ui/Button';
import { Icon } from '@/app/components/ui/Icon';

interface ImageSliderImage {
  image: {
    asset: {
      _id: string;
      url: string;
      metadata?: {
        dimensions?: {
          width: number;
          height: number;
        };
        lqip?: string;
      };
    };
    alt?: string;
  };
  caption?: {
    es?: string;
    en?: string;
    ca?: string;
    de?: string;
    nl?: string;
  };
}

interface ImageSlider {
  _id: string;
  title?: {
    es?: string;
    en?: string;
    ca?: string;
    de?: string;
    nl?: string;
  };
  isActive: boolean;
  autoplaySpeed?: number;
  showOnMobile?: boolean;
  images: ImageSliderImage[];
}

interface CelebrationType {
  icon: string;
  iconColor?: string;
  title: string;
  description?: string;
  capacity?: string;
  features?: string[];
}

interface Space {
  name: string;
  capacity?: string;
  description?: string;
  features?: string[];
  icon?: string;
}

interface Service {
  icon?: string;
  title: string;
  description?: string;
  included: boolean;
}

interface Feature {
  icon?: string;
  title: string;
  description?: string;
}

interface HighlightedCelebration {
  icon?: string;
  title: string;
  description?: string;
}

interface Button {
  text: string;
  href: string;
  variant?: 'primary' | 'secondary' | 'outline';
  icon?: string;
}

export interface CelebrationsContent {
  _id: string;
  locale: string;
  hero: {
    badge?: string;
    title: string;
    subtitle?: string;
    description?: string;
    heroSlider?: ImageSlider;
  };
  celebrationTypesSection: {
    title: string;
    subtitle?: string;
    description?: string;
    celebrationTypes: CelebrationType[];
  };
  capacitySection: {
    title: string;
    subtitle?: string;
    description?: string;
    spaces: Space[];
  };
  servicesSection?: {
    title: string;
    subtitle?: string;
    description?: string;
    services: Service[];
  };
  whyChooseSection: {
    title: string;
    subtitle?: string;
    description?: string;
    features: Feature[];
    highlightedCelebrations?: {
      title: string;
      celebrations: HighlightedCelebration[];
    };
  };
  contactCta?: {
    title?: string;
    description?: string;
    buttons?: Button[];
  };
}

interface CelebrationsContentProps {
  content: CelebrationsContent;
  locale: string;
}

const SLIDER_LABELS: Record<string, { prev: string; next: string; goTo: string }> = {
  es: { prev: 'Imagen anterior', next: 'Imagen siguiente', goTo: 'Ir a imagen' },
  en: { prev: 'Previous image', next: 'Next image', goTo: 'Go to image' },
  ca: { prev: 'Imatge anterior', next: 'Imatge següent', goTo: 'Anar a la imatge' },
  de: { prev: 'Vorheriges Bild', next: 'Nächstes Bild', goTo: 'Zu Bild' },
  nl: { prev: 'Vorige afbeelding', next: 'Volgende afbeelding', goTo: 'Naar afbeelding' },
};

const HERO_FALLBACK_ALT: Record<string, string> = {
  es: 'Terraza del Restaurant Banys La Gavina frente al mar',
  en: 'Seafront terrace of Restaurant Banys La Gavina',
  ca: 'Terrassa del Restaurant Banys La Gavina davant del mar',
  de: 'Meerblick-Terrasse des Restaurants Banys La Gavina',
  nl: 'Zeezichtterras van Restaurant Banys La Gavina',
};

function localizeHref(href: string, locale: string): string {
  if (!href.startsWith('/')) return href;
  if (href === `/${locale}` || href.startsWith(`/${locale}/`)) return href;
  return `/${locale}${href}`;
}

export default function CelebrationsContent({ content, locale }: CelebrationsContentProps) {
  const { dict } = getLocalizedData(locale);
  const slider = content.hero.heroSlider;
  const hasSlider = Boolean(slider?.isActive && slider.images?.length);
  const sliderShowOnMobile = slider?.showOnMobile !== false;
  const sliderLabels = SLIDER_LABELS[locale] || SLIDER_LABELS.es;

  if (!content) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-sea-700">{dict.common?.unavailable || 'Contenido no disponible en este momento.'}</p>
      </div>
    );
  }

  const heroBackground = (
    <>
      {(!hasSlider || !sliderShowOnMobile) && (
        <Image
          src="/images/gavina/terraza.jpg"
          alt={HERO_FALLBACK_ALT[locale] || HERO_FALLBACK_ALT.es}
          fill
          priority={!hasSlider}
          sizes="100vw"
          quality={82}
          className={hasSlider ? 'object-cover md:hidden' : 'object-cover'}
        />
      )}
      {hasSlider && slider && (
        <div
          className={
            sliderShowOnMobile
              ? 'absolute inset-0'
              : 'absolute inset-0 hidden md:block'
          }
        >
          <CelebrationsSlider
            images={slider.images.map((img) => ({
              caption: img.caption || undefined,
              alt: img.image.alt || '',
              image: img.image,
            }))}
            showOnMobile={sliderShowOnMobile}
            autoplaySpeed={slider.autoplaySpeed}
            labels={sliderLabels}
            ariaLabel={dict.nav.celebrations}
          />
        </div>
      )}
    </>
  );

  return (
    <div>
      {/* Hero */}
      <PageHero
        size="tall"
        eyebrow={content.hero.badge}
        title={content.hero.title}
        subtitle={content.hero.subtitle}
        description={content.hero.description}
        background={heroBackground}
      />

      {/* Tipos de Celebraciones */}
      <Section tone="cream">
        <Container>
          <SectionHeading
            eyebrow={content.celebrationTypesSection.subtitle}
            title={content.celebrationTypesSection.title}
            intro={content.celebrationTypesSection.description}
            className="mb-10 md:mb-14"
          />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {content.celebrationTypesSection.celebrationTypes.map((type, index) => (
              <article
                key={index}
                className="flex h-full flex-col rounded-card border border-sea-900/10 bg-white p-6 transition-colors hover:border-terracotta-500/50 sm:p-7"
              >
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-full bg-terracotta-50 text-terracotta-600">
                  <Icon name={type.icon || 'celebration'} className="h-6 w-6" />
                </div>
                <h3 className="font-display text-2xl leading-tight text-sea-900">{type.title}</h3>
                {type.description && (
                  <p className="mt-3 text-sm leading-relaxed text-sea-700/80">{type.description}</p>
                )}
                {type.capacity && (
                  <p className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-cream-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-sea-700">
                    <Icon name="groups" className="h-3.5 w-3.5" />
                    {type.capacity}
                  </p>
                )}
                {type.features && type.features.length > 0 && (
                  <ul className="mt-5 space-y-2 border-t border-sea-900/10 pt-4 text-sm text-sea-700">
                    {type.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <Icon name="check" className="mt-0.5 h-4 w-4 text-terracotta-500" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </Container>
      </Section>

      {/* Capacidad y Espacios */}
      <Section tone="sand">
        <Container>
          <SectionHeading
            eyebrow={content.capacitySection.subtitle}
            title={content.capacitySection.title}
            intro={content.capacitySection.description}
            className="mb-10 md:mb-14"
          />
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
            {content.capacitySection.spaces.map((space, index) => (
              <article
                key={index}
                className="rounded-card border border-sea-900/10 bg-white p-6 sm:p-8"
              >
                <div className="flex items-start gap-4">
                  <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sea-50 text-sea-700">
                    <Icon name={space.icon || 'place'} className="h-6 w-6" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-2xl leading-tight text-sea-900">{space.name}</h3>
                    {space.capacity && (
                      <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta-600">
                        <Icon name="groups" className="h-4 w-4" />
                        {space.capacity}
                      </p>
                    )}
                  </div>
                </div>
                {space.description && (
                  <p className="mt-4 text-sm leading-relaxed text-sea-700/80 sm:text-base">
                    {space.description}
                  </p>
                )}
                {space.features && space.features.length > 0 && (
                  <ul className="mt-5 grid gap-2 border-t border-sea-900/10 pt-4 text-sm text-sea-700 sm:grid-cols-2">
                    {space.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Icon name="check_circle" className="mt-0.5 h-4 w-4 text-olive-500" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </Container>
      </Section>

      {/* Servicios incluidos */}
      {content.servicesSection?.services && content.servicesSection.services.length > 0 && (
        <Section tone="white">
          <Container>
            <SectionHeading
              eyebrow={content.servicesSection.subtitle}
              title={content.servicesSection.title}
              intro={content.servicesSection.description}
              className="mb-10 md:mb-14"
            />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {content.servicesSection.services.map((service, index) => (
                <div
                  key={index}
                  className={`flex items-start gap-3 rounded-card border border-sea-900/10 p-5 ${
                    service.included ? 'bg-cream-50' : 'bg-white opacity-70'
                  }`}
                >
                  <Icon
                    name={service.included ? service.icon || 'check_circle' : 'info'}
                    className={`mt-0.5 h-5 w-5 ${service.included ? 'text-terracotta-500' : 'text-sea-400'}`}
                  />
                  <div>
                    <h3 className="font-sans text-base font-semibold text-sea-900">{service.title}</h3>
                    {service.description && (
                      <p className="mt-1 text-sm leading-relaxed text-sea-700/80">{service.description}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </Section>
      )}

      {/* Por Qué Elegirnos */}
      <Section tone="sea">
        <Container>
          <SectionHeading
            tone="light"
            eyebrow={content.whyChooseSection.subtitle}
            title={content.whyChooseSection.title}
            intro={content.whyChooseSection.description}
            className="mb-10 md:mb-14"
          />
          <div className="grid grid-cols-1 gap-7 md:grid-cols-3 md:gap-8">
            {content.whyChooseSection.features.map((feature, index) => (
              <div key={index} className="border-t border-cream-50/15 pt-5">
                {feature.icon && (
                  <Icon name={feature.icon} className="mb-4 h-6 w-6 text-terracotta-300" />
                )}
                <h3 className="font-display text-xl text-cream-50 sm:text-2xl">{feature.title}</h3>
                {feature.description && (
                  <p className="mt-2 text-sm leading-relaxed text-cream-100/70">{feature.description}</p>
                )}
              </div>
            ))}
          </div>

          {content.whyChooseSection.highlightedCelebrations && (
            <div className="mt-12 rounded-card border border-cream-50/10 bg-cream-50/[0.04] p-6 sm:p-8 md:mt-16">
              <h3 className="text-center font-display text-2xl text-cream-50 sm:text-3xl">
                {content.whyChooseSection.highlightedCelebrations.title}
              </h3>
              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {content.whyChooseSection.highlightedCelebrations.celebrations.map((celebration, index) => (
                  <div key={index} className="flex items-start gap-3 sm:flex-col sm:gap-2">
                    {celebration.icon && (
                      <Icon name={celebration.icon} className="mt-0.5 h-6 w-6 text-terracotta-300 sm:mt-0" />
                    )}
                    <div>
                      <h4 className="font-sans text-base font-semibold text-cream-50">
                        {celebration.title}
                      </h4>
                      {celebration.description && (
                        <p className="mt-1 text-sm leading-relaxed text-cream-100/65">
                          {celebration.description}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </Container>
      </Section>

      {/* CTA final único */}
      {content.contactCta ? (
        <Section tone="cream">
          <Container className="max-w-3xl text-center">
            {content.contactCta.title && (
              <h2 className="font-display text-3xl leading-tight text-sea-900 sm:text-4xl md:text-5xl">
                {content.contactCta.title}
              </h2>
            )}
            {content.contactCta.description && (
              <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-sea-700/80 sm:text-lg">
                {content.contactCta.description}
              </p>
            )}
            {content.contactCta.buttons && content.contactCta.buttons.length > 0 && (
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
                {content.contactCta.buttons.map((button, index) => (
                  <ButtonLink
                    key={index}
                    href={localizeHref(button.href, locale) as Route}
                    variant={button.variant === 'outline' || button.variant === 'secondary' ? 'secondary' : 'primary'}
                    size="lg"
                    className="w-full sm:w-auto"
                  >
                    {button.icon && <Icon name={button.icon} className="h-4 w-4" />}
                    {button.text}
                  </ButtonLink>
                ))}
              </div>
            )}
          </Container>
        </Section>
      ) : (
        <ContactSection locale={locale} contactHref={`/${locale}/reservas`} />
      )}
    </div>
  );
}
