import { getContactInfo } from "@/app/lib/contact-utils";
import { getLocalizedData } from '@/app/lib/localization';
import HoursSection from "@/app/components/HoursSection";
import WhatsAppReservation from "@/app/components/WhatsAppReservation";
import { PageHero } from "@/app/components/ui/PageHero";
import { Section } from "@/app/components/ui/Section";
import { SectionHeading } from "@/app/components/ui/SectionHeading";
import { Container } from "@/app/components/ui/Container";
import { ButtonLink } from "@/app/components/ui/Button";
import { Icon } from "@/app/components/ui/Icon";

// Interfaz para datos desde Sanity
export interface ReservasContent {
  _id?: string;
  locale?: string;
  hero: {
    title: string;
    subtitle: string;
    description: string;
  };
  reservationMethods: {
    title: string;
    subtitle: string;
    telefono: {
      title: string;
      description: string;
    };
    whatsapp: {
      title: string;
      description: string;
    };
  };
  advantages: {
    title: string;
    items: string[];
  };
  schedule: {
    title: string;
    description: string;
    horariosSection: {
      title: string;
      verano: {
        label: string;
        horario: string;
      };
      invierno: {
        label: string;
        horario: string;
      };
      reservaNote: string;
    };
    musicSection: {
      title: string;
      verano: {
        title: string;
        description: string;
        subtitle: string;
      };
      finesdeSemana: {
        title: string;
        description: string;
        subtitle: string;
      };
      restaurantNote: string;
    };
    especialTitle: string;
    especial?: string;
  };
  finalCta: {
    title: string;
    description: string;
    buttons: {
      callButton: string;
      menuButton: string;
    };
  };
  seo?: {
    title: string;
    description: string;
    keywords?: string;
  };
}

interface ReservasContentProps {
  locale: string;
  content: ReservasContent | null;
}

export default function ReservasContent({ locale, content }: ReservasContentProps) {
  const contactInfo = getContactInfo();
  const { dict } = getLocalizedData(locale);

  if (!content) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <h1 className="mb-4 font-display text-3xl text-sea-900">{dict.nav.reservas}</h1>
          <p className="text-sea-600">{dict.common?.unavailable || 'Contenido no disponible en este momento.'}</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHero
        size="compact"
        title={content.hero.title}
        subtitle={content.hero.subtitle}
        description={content.hero.description}
        imageSrc="/images/home/mesa.jpg"
        imageAlt="Reservar mesa en Restaurant Banys La Gavina"
      />

      {/* Formas de reservar */}
      <Section tone="cream">
        <Container>
          <SectionHeading
            align="center"
            title={content.reservationMethods.title}
            intro={content.reservationMethods.subtitle}
            className="mb-10 md:mb-14"
          />
          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
            <article className="rounded-card border border-sea-900/10 bg-white p-6 sm:p-8">
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-full bg-terracotta-50 text-terracotta-600">
                <Icon name="call" className="h-6 w-6" />
              </div>
              <h2 className="font-display text-2xl text-sea-900 sm:text-3xl">
                {content.reservationMethods.telefono.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-sea-700/80 sm:text-base">
                {content.reservationMethods.telefono.description}
              </p>
              <div className="mt-5 space-y-2">
                <a
                  href={`tel:${contactInfo.phone.replace(/\s/g, '')}`}
                  className="block font-display text-2xl text-sea-900 transition-colors hover:text-terracotta-600 sm:text-3xl"
                >
                  {contactInfo.phone}
                </a>
                <a
                  href={`tel:${contactInfo.mobile.replace(/\s/g, '')}`}
                  className="block text-base text-sea-600 transition-colors hover:text-terracotta-600"
                >
                  {contactInfo.mobile}
                </a>
              </div>
            </article>

            <article className="rounded-card border border-sea-900/10 bg-white p-6 sm:p-8">
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-full bg-terracotta-50 text-terracotta-600">
                <Icon name="chat" className="h-6 w-6" />
              </div>
              <h2 className="font-display text-2xl text-sea-900 sm:text-3xl">
                {content.reservationMethods.whatsapp.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-sea-700/80 sm:text-base">
                {content.reservationMethods.whatsapp.description}
              </p>
              <div className="mt-5">
                <WhatsAppReservation dict={dict} locale={locale} />
              </div>
            </article>
          </div>
        </Container>
      </Section>

      {/* Ventajas de reservar */}
      <Section tone="white">
        <Container>
          <SectionHeading align="center" title={content.advantages.title} className="mb-10" />
          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
            {content.advantages.items.map((ventaja, index) => (
              <div key={index} className="flex items-start gap-3">
                <Icon name="check_circle" className="mt-0.5 h-5 w-5 text-terracotta-600" />
                <span className="text-base leading-relaxed text-sea-700">{ventaja}</span>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Horarios y eventos musicales */}
      <Section tone="sand">
        <Container>
          <SectionHeading
            align="center"
            title={content.schedule.title}
            intro={content.schedule.description}
            className="mb-10 md:mb-14"
          />
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
            <article className="rounded-card border border-sea-900/10 bg-white p-6 sm:p-8">
              <div className="mb-6 flex items-center gap-3">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-sea-50 text-sea-700">
                  <Icon name="schedule" className="h-5 w-5" />
                </div>
                <h3 className="font-display text-2xl text-sea-900">
                  {content.schedule.horariosSection.title}
                </h3>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-4 rounded-md bg-cream-50 px-4 py-3 text-sm">
                  <span className="font-semibold text-sea-900">
                    {content.schedule.horariosSection.verano.label}
                  </span>
                  <span className="text-sea-700">{content.schedule.horariosSection.verano.horario}</span>
                </div>
                <div className="flex items-center justify-between gap-4 rounded-md bg-cream-50 px-4 py-3 text-sm">
                  <span className="font-semibold text-sea-900">
                    {content.schedule.horariosSection.invierno.label}
                  </span>
                  <span className="text-sea-700">{content.schedule.horariosSection.invierno.horario}</span>
                </div>
              </div>

              <div className="mt-5 border-t border-sea-900/10 pt-5">
                <HoursSection locale={locale} showTitle={false} className="" />
              </div>

              <p className="mt-5 flex items-center gap-2 text-sm font-medium text-olive-700">
                <Icon name="check_circle" className="h-4 w-4" />
                {content.schedule.horariosSection.reservaNote}
              </p>
            </article>

            <article className="rounded-card border border-sea-900/10 bg-white p-6 sm:p-8">
              <div className="mb-6 flex items-center gap-3">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-sea-50 text-sea-700">
                  <Icon name="music_note" className="h-5 w-5" />
                </div>
                <h3 className="font-display text-2xl text-sea-900">
                  {content.schedule.musicSection.title}
                </h3>
              </div>

              <div className="space-y-3">
                <div className="rounded-md bg-cream-50 p-4">
                  <h4 className="flex items-center gap-2 font-sans text-sm font-semibold text-sea-900">
                    <Icon name="wb_sunny" className="h-4 w-4 text-terracotta-600" />
                    {content.schedule.musicSection.verano.title}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-sea-700">
                    {content.schedule.musicSection.verano.description}
                  </p>
                  <p className="mt-1 text-xs font-medium text-terracotta-600">
                    {content.schedule.musicSection.verano.subtitle}
                  </p>
                </div>

                <div className="rounded-md bg-cream-50 p-4">
                  <h4 className="flex items-center gap-2 font-sans text-sm font-semibold text-sea-900">
                    <Icon name="weekend" className="h-4 w-4 text-terracotta-600" />
                    {content.schedule.musicSection.finesdeSemana.title}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-sea-700">
                    {content.schedule.musicSection.finesdeSemana.description}
                  </p>
                  <p className="mt-1 text-xs font-medium text-terracotta-600">
                    {content.schedule.musicSection.finesdeSemana.subtitle}
                  </p>
                </div>
              </div>

              <p className="mt-5 flex items-center gap-2 border-t border-sea-900/10 pt-5 text-sm font-medium text-sea-700">
                <Icon name="music_note" className="h-4 w-4 text-terracotta-600" />
                {content.schedule.musicSection.restaurantNote}
              </p>
            </article>
          </div>

          {content.schedule.especial && (
            <div className="mx-auto mt-8 max-w-3xl rounded-card border-l-2 border-terracotta-500 bg-white p-5 sm:p-6">
              <div className="flex items-center gap-2">
                <Icon name="info" className="h-4 w-4 text-terracotta-600" />
                <span className="font-sans text-sm font-semibold text-sea-900">
                  {content.schedule.especialTitle}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-sea-700">{content.schedule.especial}</p>
            </div>
          )}
        </Container>
      </Section>

      {/* CTA final */}
      <Section tone="sea">
        <Container className="max-w-3xl text-center">
          <h2 className="font-display text-3xl text-cream-50 sm:text-4xl md:text-5xl">
            {content.finalCta.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-cream-100/75 sm:text-lg">
            {content.finalCta.description}
          </p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <ButtonLink href={`tel:${contactInfo.phone.replace(/\s/g, '')}`} size="lg">
              <Icon name="call" className="h-4 w-4" />
              {content.finalCta.buttons.callButton}: {contactInfo.phone}
            </ButtonLink>
            <ButtonLink href={`/${locale}/carta`} variant="light" size="lg">
              {content.finalCta.buttons.menuButton}
            </ButtonLink>
          </div>
        </Container>
      </Section>
    </div>
  );
}
