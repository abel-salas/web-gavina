import Link from 'next/link';
import type { Route } from 'next';
import { getDictionary } from '../../lib/getDictionary';
import { CONTACT_INFO } from '../../lib/contact-info';
import { generatePageMetadata, getValidLocale } from '@/seo';
import { Section } from '@/app/components/ui/Section';
import { Container } from '@/app/components/ui/Container';
import type { Metadata } from 'next';

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const validLocale = getValidLocale(locale);
  const dict = await getDictionary(validLocale);

  return generatePageMetadata({
    locale: validLocale,
    page: 'home',
    path: '/legal',
    customTitle: dict.legal?.metaTitle || 'Legal Notice - Restaurant Banys La Gavina',
    customDescription: dict.legal?.metaDescription || 'Legal notice of Restaurant Banys La Gavina website',
  });
}

export default async function LegalNoticePage({ params }: Props) {
  const { locale } = await params;
  const dict = await getDictionary(locale);

  if (!dict.legal) {
    return (
      <div>
        <Section tone="cream">
          <Container className="max-w-3xl">
            <p className="text-sea-700">{dict.common?.unavailable || 'Contenido no disponible en este momento.'}</p>
          </Container>
        </Section>
      </div>
    );
  }

  const sectionHeading = 'font-display text-2xl text-sea-900';
  const paragraph = 'mt-3 text-sm leading-relaxed text-sea-700 sm:text-base';

  return (
    <div>
      <Section tone="cream">
        <Container className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-terracotta-600">
            Restaurant Banys La Gavina
          </p>
          <h1 className="mt-3 font-display text-4xl leading-tight text-sea-900 sm:text-5xl">
            {dict.legal.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-sea-700 sm:text-lg">
            {dict.legal.sections.general.content}
          </p>

          <div className="mt-10 space-y-9 rounded-card border border-sea-900/10 bg-white p-6 sm:p-10">
            <section>
              <h2 className={sectionHeading}>{dict.legal.sections.owner.title}</h2>
              <dl className="mt-4 space-y-2 text-sm text-sea-700 sm:text-base">
                <div className="flex flex-wrap gap-x-2">
                  <dt className="font-semibold text-sea-900">{dict.legal.sections.owner.denomination}</dt>
                  <dd>Restaurant Banys La Gavina</dd>
                </div>
                <div className="flex flex-wrap gap-x-2">
                  <dt className="font-semibold text-sea-900">{dict.legal.sections.owner.address}</dt>
                  <dd>{CONTACT_INFO.address}</dd>
                </div>
                <div className="flex flex-wrap gap-x-2">
                  <dt className="font-semibold text-sea-900">{dict.legal.sections.owner.phone}</dt>
                  <dd>{CONTACT_INFO.phone}</dd>
                </div>
                <div className="flex flex-wrap gap-x-2">
                  <dt className="font-semibold text-sea-900">{dict.legal.sections.owner.email}</dt>
                  <dd>
                    <a href={`mailto:${CONTACT_INFO.email}`} className="text-terracotta-600 hover:underline">
                      {CONTACT_INFO.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </section>

            <section>
              <h2 className={sectionHeading}>{dict.legal.sections.purpose.title}</h2>
              <p className={paragraph}>{dict.legal.sections.purpose.content}</p>
            </section>

            <section>
              <h2 className={sectionHeading}>{dict.legal.sections.data_protection.title}</h2>
              <p className={paragraph}>
                {dict.legal.sections.data_protection.content}{' '}
                <Link
                  href={`/${locale}/privacy` as Route}
                  className="text-terracotta-600 underline-offset-4 hover:underline"
                >
                  {dict.footer?.privacy_policy || 'Privacy Policy'}
                </Link>
                .
              </p>
            </section>

            <section>
              <h2 className={sectionHeading}>{dict.legal.sections.intellectual_property.title}</h2>
              <p className={paragraph}>{dict.legal.sections.intellectual_property.content}</p>
            </section>

            <section>
              <h2 className={sectionHeading}>{dict.legal.sections.liability.title}</h2>
              <p className={paragraph}>{dict.legal.sections.liability.content}</p>
            </section>

            <section>
              <h2 className={sectionHeading}>{dict.legal.sections.external_links.title}</h2>
              <p className={paragraph}>{dict.legal.sections.external_links.content}</p>
            </section>

            <section>
              <h2 className={sectionHeading}>{dict.legal.sections.applicable_law.title}</h2>
              <p className={paragraph}>{dict.legal.sections.applicable_law.content}</p>
            </section>

            <section className="rounded-md border-l-2 border-terracotta-500 bg-cream-50 p-5">
              <h2 className={sectionHeading}>{dict.legal.sections.no_cookies.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-sea-700">
                <strong className="font-semibold text-sea-900">
                  {dict.legal.sections.no_cookies.important}
                </strong>{' '}
                {dict.legal.sections.no_cookies.content}
              </p>
            </section>

            <section className="border-t border-sea-900/10 pt-6">
              <p className="text-xs text-sea-500">
                <strong className="font-semibold">{dict.legal.last_updated}</strong> {dict.legal.date}
              </p>
            </section>
          </div>
        </Container>
      </Section>
    </div>
  );
}
