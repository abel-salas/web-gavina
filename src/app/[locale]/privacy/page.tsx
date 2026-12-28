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
    path: '/privacy',
    customTitle: dict.privacy?.metaTitle || dict.privacy?.title,
    customDescription: dict.privacy?.metaDescription,
  });
}

export default async function PrivacyPolicyPage({ params }: Props) {
  const { locale } = await params;
  const dict = await getDictionary(locale);
  const privacy = dict.privacy;

  if (!privacy) {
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

  const heading = 'font-display text-2xl text-sea-900';
  const body = 'mt-3 text-sm leading-relaxed text-sea-700 sm:text-base';
  const list = 'mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-sea-700 sm:text-base';

  return (
    <div>
      <Section tone="cream">
        <Container className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-terracotta-600">
            Restaurant Banys La Gavina
          </p>
          <h1 className="mt-3 font-display text-4xl leading-tight text-sea-900 sm:text-5xl">
            {privacy.title}
          </h1>

          <div className="mt-10 space-y-9 rounded-card border border-sea-900/10 bg-white p-6 sm:p-10">
            <section>
              <h2 className={heading}>1. {privacy.sections.general.title}</h2>
              <p className={body}>{privacy.sections.general.content}</p>
            </section>

            <section>
              <h2 className={heading}>2. {privacy.sections.responsible.title}</h2>
              <div className="mt-4 space-y-1.5 rounded-md bg-cream-50 p-4 text-sm text-sea-700">
                <p><strong className="font-semibold text-sea-900">{privacy.sections.responsible.denomination}</strong> Banys La Gavina</p>
                <p><strong className="font-semibold text-sea-900">{privacy.sections.responsible.address}</strong> {CONTACT_INFO.address}</p>
                <p><strong className="font-semibold text-sea-900">{privacy.sections.responsible.phone}</strong> {CONTACT_INFO.phone}</p>
                <p><strong className="font-semibold text-sea-900">{privacy.sections.responsible.email}</strong> {CONTACT_INFO.email}</p>
              </div>
            </section>

            <section>
              <h2 className={heading}>3. {privacy.sections.data_collected.title}</h2>
              <p className={body}>{privacy.sections.data_collected.intro}</p>
              <ul className={list}>
                {privacy.sections.data_collected.items.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className={heading}>4. {privacy.sections.purpose.title}</h2>
              <p className={body}>{privacy.sections.purpose.intro}</p>
              <ul className={list}>
                {privacy.sections.purpose.items.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className={heading}>5. {privacy.sections.legal_basis.title}</h2>
              <p className={body}>{privacy.sections.legal_basis.intro}</p>
              <ul className={list}>
                <li><strong>{privacy.sections.legal_basis.contractual}</strong></li>
                <li><strong>{privacy.sections.legal_basis.consent}</strong></li>
                <li><strong>{privacy.sections.legal_basis.legitimate}</strong></li>
                <li><strong>{privacy.sections.legal_basis.legal}</strong></li>
              </ul>
            </section>

            <section>
              <h2 className={heading}>6. {privacy.sections.retention.title}</h2>
              <p className={body}>{privacy.sections.retention.content}</p>
            </section>

            <section>
              <h2 className={heading}>7. {privacy.sections.recipients.title}</h2>
              <p className={body}>{privacy.sections.recipients.intro}</p>
              <ul className={list}>
                {privacy.sections.recipients.items.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className={heading}>8. {privacy.sections.rights.title}</h2>
              <p className={body}>{privacy.sections.rights.intro}</p>
              <ul className={list}>
                <li><strong>{privacy.sections.rights.access}</strong></li>
                <li><strong>{privacy.sections.rights.rectification}</strong></li>
                <li><strong>{privacy.sections.rights.erasure}</strong></li>
                <li><strong>{privacy.sections.rights.restriction}</strong></li>
                <li><strong>{privacy.sections.rights.portability}</strong></li>
                <li><strong>{privacy.sections.rights.objection}</strong></li>
              </ul>
              <p className={body}>{privacy.sections.rights.exercise}</p>
            </section>

            <section>
              <h2 className={heading}>9. {privacy.sections.authority.title}</h2>
              <p className={body}>{privacy.sections.authority.content}</p>
            </section>

            <section className="rounded-md border-l-2 border-terracotta-500 bg-cream-50 p-5">
              <h2 className={heading}>10. {privacy.sections.cookies.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-sea-700">
                <strong className="font-semibold text-sea-900">{privacy.sections.cookies.important}</strong>{' '}
                {privacy.sections.cookies.no_cookies}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-sea-700">{privacy.sections.cookies.basic_data}</p>
            </section>

            <section>
              <h2 className={heading}>11. {privacy.sections.security.title}</h2>
              <p className={body}>{privacy.sections.security.content}</p>
            </section>

            <section>
              <h2 className={heading}>12. {privacy.sections.modifications.title}</h2>
              <p className={body}>{privacy.sections.modifications.content}</p>
            </section>

            <div className="border-t border-sea-900/10 pt-6 text-center">
              <p className="text-xs text-sea-500">
                <strong className="font-semibold">{privacy.last_updated}</strong> {privacy.date}
              </p>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
}
