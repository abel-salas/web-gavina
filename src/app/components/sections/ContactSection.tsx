import { getLocalizedData } from '@/app/lib/localization';
import { ButtonLink } from '../ui/Button';
import { Container } from '../ui/Container';
import { Icon } from '../ui/Icon';

export function ContactSection({ locale, contactHref }: { locale: string; contactHref: string }) {
  const { dict } = getLocalizedData(locale);

  return (
    <section className="bg-sea-950 py-16 text-cream-50 md:py-24">
      <Container className="max-w-3xl text-center">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-terracotta-300">
          Restaurant Banys La Gavina
        </p>
        <h2 className="font-display text-3xl leading-tight text-cream-50 sm:text-4xl md:text-5xl">
          {dict.contact_section?.title}
          {dict.contact_section?.title2 && <span>{dict.contact_section.title2}</span>}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-cream-100/75 sm:text-lg">
          {dict.contact_section?.subtitle}
        </p>
        <div className="mt-8 flex justify-center">
          <ButtonLink href={contactHref} size="lg">
            {dict.contact_section?.cta}
            <Icon name="arrow_forward" className="h-4 w-4" />
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
