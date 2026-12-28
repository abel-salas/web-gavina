import type { Metadata } from 'next';
import Image from 'next/image';
import { getLocalizedData } from "@/app/lib/localization";
import { generatePageMetadata, getValidLocale } from '@/seo';
import { sanityFetch } from '../../../../sanity/client';
import { siteImagesQuery } from '../../../../sanity/queries';
import { PageHero } from '@/app/components/ui/PageHero';
import { Section } from '@/app/components/ui/Section';
import { SectionHeading } from '@/app/components/ui/SectionHeading';
import { Container } from '@/app/components/ui/Container';
import { ButtonLink } from '@/app/components/ui/Button';
import { Icon } from '@/app/components/ui/Icon';

interface SiteImages {
  historyBackgroundImage?: {
    asset?: { url?: string };
    alt?: string;
  };
  historyImageUrl?: string;
}

const HISTORY_SECTIONS = [
  { key: 'origin', image: '/images/gavina/gavina_1964.jpg', alt: 'La Gavina en 1964' },
  { key: 'calella_context', image: '/images/gavina/gavina_1964_1.jpg', alt: 'Construcción de La Gavina en 1964' },
  { key: 'golden_era', image: '/images/gavina/calella_1970.jpg', alt: 'Calella en los años 70' },
  { key: 'tradition', image: '/images/gavina/barques.jpg', alt: 'Barques a la platja de Calella' },
  { key: 'calella_cinema', image: null, alt: '' },
  { key: 'present', image: '/images/gavina/calella.jpg', alt: 'Restaurant Banys La Gavina en la actualidad' },
] as const;

const HERITAGE_ICONS = ['account_balance', 'restaurant', 'menu_book', 'family_restroom'];

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params;
  const validLocale = getValidLocale(locale);

  return generatePageMetadata({
    locale: validLocale,
    page: 'historia',
    path: '/historia'
  });
}

export default async function HistoryPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const { dict, href } = getLocalizedData(locale);

  const siteImages = await sanityFetch<SiteImages>(siteImagesQuery, { tags: ['site-images'] });

  const historyBackgroundImage = siteImages?.historyBackgroundImage?.asset?.url ||
    siteImages?.historyImageUrl ||
    '/images/gavina/1964.jpg';
  const historyBackgroundAlt = siteImages?.historyBackgroundImage?.alt || 'Restaurante Banys La Gavina historia';

  if (!dict.history) {
    return (
      <div className="container-page py-16">
        <div className="text-center">
          <h1 className="font-display text-4xl text-sea-900">{dict.nav.history || 'Historia'}</h1>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHero
        size="compact"
        title={dict.history.title}
        subtitle={dict.history.subtitle}
        imageSrc={historyBackgroundImage}
        imageAlt={historyBackgroundAlt}
      />

      {/* Cronología */}
      <Section tone="cream">
        <Container>
          <SectionHeading
            align="center"
            title={dict.history.timelineTitle || 'Cronología'}
            className="mb-10 md:mb-14"
          />
          <div className="relative mx-auto max-w-4xl">
            <div className="absolute bottom-0 left-3 top-0 w-px bg-sea-900/15 md:left-1/2" aria-hidden="true" />
            {dict.history.timeline.map((item, index) => {
              const isLeft = index % 2 === 0;
              return (
                <div key={index} className="relative mb-6 pl-10 md:mb-8 md:flex md:pl-0">
                  <span
                    className="absolute left-3 top-4 z-10 h-3 w-3 -translate-x-1/2 rounded-full bg-terracotta-500 ring-4 ring-cream-50 md:left-1/2"
                    aria-hidden="true"
                  />
                  <div
                    className={`rounded-card border border-sea-900/10 bg-white p-5 sm:p-6 md:w-[calc(50%-2rem)] ${
                      isLeft ? 'md:mr-auto' : 'md:ml-auto'
                    }`}
                  >
                    <div className="font-display text-2xl text-terracotta-600">{item.year}</div>
                    <p className="mt-1 text-sm leading-relaxed text-sea-700 sm:text-base">{item.event}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* Historia */}
      <Section tone="sand">
        <Container>
          <div className="space-y-12 md:space-y-16">
            {HISTORY_SECTIONS.map((section, index) => {
              const content = dict.history?.sections[section.key];
              if (!content) return null;

              const text = (
                <div>
                  <h2 className="font-display text-2xl leading-tight text-sea-900 sm:text-3xl">
                    {content.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-sea-700">{content.content}</p>
                </div>
              );

              if (!section.image) {
                return (
                  <div key={section.key} className="mx-auto max-w-3xl border-l-2 border-terracotta-500 pl-5 sm:pl-6">
                    {text}
                  </div>
                );
              }

              const reversed = index % 2 === 1;
              return (
                <div key={section.key} className="grid items-center gap-6 md:grid-cols-2 md:gap-10 lg:gap-14">
                  <div className={reversed ? 'md:order-2' : ''}>{text}</div>
                  <div
                    className={`relative aspect-[4/3] overflow-hidden rounded-card bg-cream-200 ${
                      reversed ? 'md:order-1' : ''
                    }`}
                  >
                    <Image
                      src={section.image}
                      alt={section.alt}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      quality={82}
                      className="object-cover"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* Herencia */}
      <Section tone="white">
        <Container>
          <SectionHeading
            align="center"
            title={dict.history.heritage.title}
            className="mb-10 md:mb-14"
          />
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {dict.history.heritage.items.map((item, index) => (
              <div key={index} className="border-t border-sea-900/10 pt-5">
                <Icon name={HERITAGE_ICONS[index]} className="mb-4 h-6 w-6 text-terracotta-600" />
                <h3 className="font-display text-xl text-sea-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-sea-700/80">{item.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* CTA final */}
      <Section tone="sea">
        <Container className="max-w-3xl text-center">
          <h2 className="font-display text-3xl text-cream-50 sm:text-4xl md:text-5xl">
            {dict.history.cta.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-cream-100/75 sm:text-lg">
            {dict.history.cta.subtitle}
          </p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <ButtonLink href={href('/carta')} size="lg">
              {dict.history.cta.menu_button}
            </ButtonLink>
            <ButtonLink href={href('/contacto')} variant="light" size="lg">
              {dict.history.cta.contact_button}
            </ButtonLink>
          </div>
        </Container>
      </Section>
    </div>
  );
}
