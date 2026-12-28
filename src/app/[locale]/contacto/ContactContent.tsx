import HoursSection from "@/app/components/HoursSection";
import SocialMedia from '@/app/components/SocialMedia';
import { getLocalizedData } from '@/app/lib/localization';
import { PageHero } from '@/app/components/ui/PageHero';
import { Section } from '@/app/components/ui/Section';
import { SectionHeading } from '@/app/components/ui/SectionHeading';
import { Container } from '@/app/components/ui/Container';
import { ButtonLink } from '@/app/components/ui/Button';
import { Icon } from '@/app/components/ui/Icon';
import type { Route } from 'next';

// Interfaz para datos desde Sanity
export interface ContactContent {
  _id?: string;
  locale?: string;
  hero: {
    badge: string;
    title: string;
    subtitle: string;
  };
  reservationCta: {
    title: string;
    description: string;
    buttonText: string;
  };
  celebrationsSection: {
    title: string;
    subtitle?: string;
    description: string;
    celebrationTypes: Array<{
      icon: string;
      iconColor: string;
      title: string;
      features: string[];
    }>;
    ctaText: string;
  };
  contactInfo: {
    title: string;
    subtitle?: string;
    description?: string;
    contactMethods: Array<{
      type: 'phone' | 'whatsapp' | 'email' | 'address';
      icon: string;
      label: string;
      value: string;
      link?: string;
    }>;
  };
  scheduleSection: {
    title: string;
    subtitle?: string;
    description?: string;
    scheduleNote?: string;
    schedules: Array<{
      period: string;
      days: string;
      hours: string;
      note?: string;
    }>;
  };
  locationSection: {
    title: string;
    subtitle?: string;
    address: string;
    mapDescription?: string;
    transportInfo?: Array<{
      type: 'car' | 'public' | 'walking';
      icon: string;
      title: string;
      description: string;
    }>;
  };
  finalCta: {
    title: string;
    description: string;
    buttons: Array<{
      text: string;
      href: string;
      variant: 'primary' | 'secondary' | 'outline';
      icon?: string;
    }>;
  };
}

interface ContactContentProps {
  content: ContactContent;
  locale: string;
}

function localizeHref(href: string, locale: string): string {
  if (!href.startsWith('/')) return href;
  if (href === `/${locale}` || href.startsWith(`/${locale}/`)) return href;
  return `/${locale}${href}`;
}

export default function ContactContent({ content, locale }: ContactContentProps) {
  const { dict, href } = getLocalizedData(locale);
  const directMethods = content.contactInfo.contactMethods.filter(
    (method) =>
      method.type === 'phone' ||
      method.type === 'whatsapp' ||
      method.link?.startsWith('tel:') ||
      method.link?.includes('wa.me') ||
      method.link?.includes('whatsapp')
  );

  return (
    <div>
      <PageHero
        size="compact"
        eyebrow={content.hero.badge}
        title={content.hero.title}
        subtitle={content.hero.subtitle}
        imageSrc="/images/home/gavina_frontal.jpg"
        imageAlt="Restaurant Banys La Gavina en Calella"
      />

      <Section tone="cream">
        <Container>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6">
            {/* CTA de reservas */}
            <div className="flex flex-col justify-between rounded-card bg-sea-950 p-6 text-cream-50 sm:p-9">
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-terracotta-300">
                  {dict.nav.reservas}
                </p>
                <h2 className="font-display text-3xl leading-tight text-cream-50 sm:text-4xl">
                  {content.reservationCta.title}
                </h2>
                <p className="mt-4 max-w-lg text-base leading-relaxed text-cream-100/75">
                  {content.reservationCta.description}
                </p>
              </div>
              <div className="mt-7">
                <ButtonLink href={href('/reservas')} size="lg">
                  {content.reservationCta.buttonText}
                  <Icon name="arrow_forward" className="h-4 w-4" />
                </ButtonLink>
              </div>
            </div>

            {/* Información de contacto */}
            <div className="rounded-card border border-sea-900/10 bg-white p-6 sm:p-8">
              <h2 className="font-display text-2xl text-sea-900 sm:text-3xl">
                {content.contactInfo.title}
              </h2>
              {content.contactInfo.subtitle && (
                <p className="mt-2 text-sm text-sea-600">{content.contactInfo.subtitle}</p>
              )}
              {content.contactInfo.description && (
                <p className="mt-3 text-sm leading-relaxed text-sea-700/80">
                  {content.contactInfo.description}
                </p>
              )}

              <ul className="mt-6 space-y-4">
                {directMethods.map((method, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cream-50 text-terracotta-600">
                      <Icon name={method.icon} className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-sea-500">
                        {method.label}
                      </h3>
                      {method.link ? (
                        <a
                          href={method.link}
                          className="text-base font-medium text-sea-900 transition-colors hover:text-terracotta-600"
                          {...(method.link.startsWith('tel:')
                            ? {}
                            : { target: '_blank', rel: 'noopener noreferrer' })}
                        >
                          {method.value}
                        </a>
                      ) : (
                        <p className="whitespace-pre-line text-base text-sea-700">{method.value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-sea-900/10 pt-5">
                <HoursSection locale={locale} showTitle className="" />
              </div>

              <div className="mt-5 border-t border-sea-900/10 pt-5">
                <SocialMedia theme="light" iconSize="large" />
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Celebraciones */}
      <Section tone="sand">
        <Container>
          <SectionHeading
            align="center"
            eyebrow={content.celebrationsSection.subtitle}
            title={content.celebrationsSection.title}
            intro={content.celebrationsSection.description}
            className="mb-10 md:mb-14"
          />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
            {content.celebrationsSection.celebrationTypes.map((celebrationType, index) => (
              <article
                key={index}
                className="rounded-card border border-sea-900/10 bg-white p-6"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-terracotta-50 text-terracotta-600">
                  <Icon name={celebrationType.icon} className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl leading-tight text-sea-900 sm:text-2xl">
                  {celebrationType.title}
                </h3>
                <ul className="mt-4 space-y-2">
                  {celebrationType.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-2 text-sm text-sea-700">
                      <Icon name="check" className="mt-0.5 h-4 w-4 text-terracotta-500" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-9 text-center">
            <ButtonLink href={href('/celebraciones')} variant="secondary" size="lg">
              {content.celebrationsSection.ctaText}
              <Icon name="arrow_forward" className="h-4 w-4" />
            </ButtonLink>
          </div>
        </Container>
      </Section>

      {/* CTA final */}
      <Section tone="cream">
        <Container className="max-w-3xl text-center">
          <h2 className="font-display text-3xl leading-tight text-sea-900 sm:text-4xl md:text-5xl">
            {content.finalCta.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-sea-700/80 sm:text-lg">
            {content.finalCta.description}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
            {content.finalCta.buttons.map((button, index) => (
              <ButtonLink
                key={index}
                href={localizeHref(button.href, locale) as Route}
                variant={button.variant === 'primary' ? 'primary' : button.variant === 'secondary' ? 'secondary' : 'secondary'}
                size="lg"
                className="w-full sm:w-auto"
              >
                {button.icon && <Icon name={button.icon} className="h-4 w-4" />}
                {button.text}
              </ButtonLink>
            ))}
          </div>
        </Container>
      </Section>
    </div>
  );
}
