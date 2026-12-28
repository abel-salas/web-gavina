import Image from 'next/image';
import { CONTACT_INFO } from '@/app/lib/contact-info';
import { Section } from '@/app/components/ui/Section';
import { SectionHeading } from '@/app/components/ui/SectionHeading';
import { Container } from '@/app/components/ui/Container';
import { ButtonLink } from '@/app/components/ui/Button';
import { PageHero } from '@/app/components/ui/PageHero';
import { Icon } from '@/app/components/ui/Icon';

interface ArrocesTranslations {
  hero: {
    title: string;
    subtitle: string;
  };
  especialidades: {
    title: string;
    description: string;
  };
  platos: {
    paellaMariscos: { title: string; description: string };
    arrozSenyoret: { title: string; description: string };
    fideuaMariscos: { title: string; description: string };
    paellaMixta: { title: string; description: string };
    arrozNegro: { title: string; description: string };
    arrozBogavante: { title: string; description: string };
  };
  tradicion: {
    title: string;
    bomba: { title: string; description: string };
    mariscos: { title: string; description: string };
    sofrito: { title: string; description: string };
  };
  experiencia: {
    title: string;
    description: string;
    stats: {
      tiempo: { value: string; label: string };
      personas: { value: string; label: string };
      ingredientes: { value: string; label: string };
      tradicion: { value: string; label: string };
    };
  };
  cta: {
    title: string;
    description: string;
    buttons: {
      reservar: string;
      masInfo: string;
    };
  };
  whatsapp: {
    message: string;
  };
}

interface ArrocesContentProps {
  arrocesData: ArrocesTranslations;
  locale: string;
}

const PLATE_KEYS = [
  'paellaMariscos',
  'arrozSenyoret',
  'fideuaMariscos',
  'paellaMixta',
  'arrozNegro',
  'arrozBogavante',
] as const;

export default function ArrocesContent({ arrocesData, locale }: ArrocesContentProps) {
  const whatsappUrl = `https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(arrocesData.whatsapp.message)}`;
  const stats = [
    arrocesData.experiencia.stats.tiempo,
    arrocesData.experiencia.stats.personas,
    arrocesData.experiencia.stats.ingredientes,
    arrocesData.experiencia.stats.tradicion,
  ];
  const traditionItems = [
    arrocesData.tradicion.bomba,
    arrocesData.tradicion.mariscos,
    arrocesData.tradicion.sofrito,
  ];

  return (
    <div>
      <PageHero
        size="compact"
        title={arrocesData.hero.title}
        subtitle={arrocesData.hero.subtitle}
        imageSrc="/images/home/paellas.jpg"
        imageAlt="Paellas mediterráneas frente al mar"
      />

      {/* Especialidades de arroces */}
      <Section tone="cream">
        <Container>
          <SectionHeading
            align="center"
            title={arrocesData.especialidades.title}
            intro={arrocesData.especialidades.description}
            className="mb-10 md:mb-14"
          />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {PLATE_KEYS.map((key, index) => {
              const plate = arrocesData.platos[key];
              return (
                <article
                  key={key}
                  className="rounded-card border border-sea-900/10 bg-white p-6 sm:p-7"
                >
                  <span className="font-sans text-xs font-semibold tracking-[0.2em] text-terracotta-600">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h2 className="mt-3 font-display text-2xl leading-tight text-sea-900">
                    {plate.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-sea-700/80">{plate.description}</p>
                </article>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* Tradición mediterránea */}
      <Section tone="sand">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeading title={arrocesData.tradicion.title} />
              <div className="mt-8 space-y-6">
                {traditionItems.map((item, index) => (
                  <div key={index} className="flex items-start gap-3 border-t border-sea-900/10 pt-5">
                    <Icon name="check" className="mt-1 h-4 w-4 text-terracotta-600" />
                    <div>
                      <h3 className="font-sans text-base font-semibold text-sea-900">{item.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-sea-700/80">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-cream-200">
              <Image
                src="/images/arroz_negro.jpg"
                alt="Arroz negro del Restaurant Banys La Gavina"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                quality={82}
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </Section>

      {/* Experiencia */}
      <Section tone="white">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-cream-200 order-2 lg:order-1">
              <Image
                src="/images/gavina/terraza.jpg"
                alt="Terraza con vistas al mar Mediterráneo"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                quality={82}
                className="object-cover"
              />
            </div>
            <div className="order-1 lg:order-2">
              <SectionHeading
                title={arrocesData.experiencia.title}
                intro={arrocesData.experiencia.description}
              />
              <div className="mt-8 grid grid-cols-2 gap-5">
                {stats.map((stat, index) => (
                  <div key={index} className="border-t border-sea-900/10 pt-4">
                    <div className="font-display text-3xl text-terracotta-600 sm:text-4xl">
                      {stat.value}
                    </div>
                    <p className="mt-1 text-sm text-sea-700/80">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* CTA final */}
      <Section tone="sea">
        <Container className="max-w-3xl text-center">
          <h2 className="font-display text-3xl text-cream-50 sm:text-4xl md:text-5xl">
            {arrocesData.cta.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-cream-100/75 sm:text-lg">
            {arrocesData.cta.description}
          </p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <ButtonLink href={whatsappUrl} target="_blank" rel="noopener noreferrer" size="lg">
              <Icon name="chat" className="h-4 w-4" />
              {arrocesData.cta.buttons.reservar}
            </ButtonLink>
            <ButtonLink href={`/${locale}/contacto`} variant="light" size="lg">
              {arrocesData.cta.buttons.masInfo}
            </ButtonLink>
          </div>
        </Container>
      </Section>
    </div>
  );
}
