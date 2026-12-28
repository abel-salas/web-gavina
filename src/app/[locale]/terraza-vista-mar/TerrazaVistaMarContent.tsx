import Image from 'next/image';
import { PageHero } from '@/app/components/ui/PageHero';
import { Section } from '@/app/components/ui/Section';
import { SectionHeading } from '@/app/components/ui/SectionHeading';
import { Container } from '@/app/components/ui/Container';
import { ButtonLink } from '@/app/components/ui/Button';
import { Icon } from '@/app/components/ui/Icon';

interface Benefit {
  icon: string;
  title: string;
  description: string;
}

interface Ventaja {
  icon: string;
  title: string;
  description: string;
}

interface TerrazaContent {
  hero: {
    title: string;
    subtitle: string;
    description: string;
    cta_menu: string;
    cta_reserva: string;
  };
  vista: {
    title: string;
    description: string;
    benefits: Benefit[];
  };
  ambiente: {
    title: string;
    description: string;
    features: string[];
    cta: string;
  };
  ubicacion: {
    title: string;
    description: string;
    ventajas: Ventaja[];
  };
  cta: {
    title: string;
    description: string;
    cta_menu: string;
    cta_reserva: string;
  };
}

interface TerrazaVistaMarContentProps {
  locale: string;
  content: TerrazaContent;
}

const GALLERY = [
  { src: '/images/gavina/ceremonia.jpg', alt: 'Ceremonia en terraza frente al mar' },
  { src: '/images/gavina/taules.jpg', alt: 'Mesas preparadas en terraza con vista al mar' },
  { src: '/images/gavina/banquetes.jpg', alt: 'Banquetes en terraza Restaurant Banys La Gavina' },
  { src: '/images/home/taules.jpg', alt: 'Ambiente acogedor de la terraza' },
];

export default function TerrazaVistaMarContent({ locale, content }: TerrazaVistaMarContentProps) {
  return (
    <div>
      <PageHero
        size="default"
        title={content.hero.title}
        subtitle={content.hero.subtitle}
        description={content.hero.description}
        imageSrc="/images/gavina/terraza.jpg"
        imageAlt="Terraza del Restaurant Banys La Gavina frente al mar"
      >
        <ButtonLink href={`/${locale}/carta`} size="lg">
          {content.hero.cta_menu}
        </ButtonLink>
        <ButtonLink href={`/${locale}/contacto`} variant="light" size="lg">
          {content.hero.cta_reserva}
        </ButtonLink>
      </PageHero>

      {/* Vista panorámica */}
      <Section tone="cream">
        <Container>
          <SectionHeading
            title={content.vista.title}
            intro={content.vista.description}
            className="mb-10 md:mb-14"
          />
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-cream-200">
              <Image
                src="/images/gavina/terraza-2.jpg"
                alt="Vista panorámica de la terraza frente al mar Mediterráneo"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                quality={82}
                className="object-cover"
              />
            </div>
            <div className="space-y-6">
              {content.vista.benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3 border-t border-sea-900/10 pt-5">
                  <Icon name={benefit.icon} className="mt-0.5 h-5 w-5 text-terracotta-600" />
                  <div>
                    <h3 className="font-sans text-base font-semibold text-sea-900">{benefit.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-sea-700/80">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Ambiente y experiencia */}
      <Section tone="sand">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeading title={content.ambiente.title} intro={content.ambiente.description} />
              <ul className="mt-7 space-y-3">
                {content.ambiente.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2.5 text-sm text-sea-700 sm:text-base">
                    <Icon name="check_circle" className="mt-0.5 h-5 w-5 text-terracotta-600" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <ButtonLink href={`/${locale}/contacto`} variant="secondary">
                  {content.ambiente.cta}
                </ButtonLink>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {GALLERY.map((image) => (
                <div
                  key={image.src}
                  className="relative aspect-[4/3] overflow-hidden rounded-card bg-cream-200"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 1024px) 22vw, 45vw"
                    quality={78}
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Ubicación privilegiada */}
      <Section tone="white">
        <Container>
          <SectionHeading
            align="center"
            title={content.ubicacion.title}
            intro={content.ubicacion.description}
            className="mb-10 md:mb-14"
          />
          <div className="grid grid-cols-1 gap-7 md:grid-cols-3 md:gap-8">
            {content.ubicacion.ventajas.map((ventaja, index) => (
              <div key={index} className="border-t border-sea-900/10 pt-5">
                <Icon name={ventaja.icon} className="mb-4 h-6 w-6 text-terracotta-600" />
                <h3 className="font-display text-xl text-sea-900 sm:text-2xl">{ventaja.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-sea-700/80">{ventaja.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* CTA final */}
      <Section tone="sea">
        <Container className="max-w-3xl text-center">
          <h2 className="font-display text-3xl text-cream-50 sm:text-4xl md:text-5xl">
            {content.cta.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-cream-100/75 sm:text-lg">
            {content.cta.description}
          </p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <ButtonLink href={`/${locale}/carta`} size="lg">
              {content.cta.cta_menu}
            </ButtonLink>
            <ButtonLink href={`/${locale}/reservas`} variant="light" size="lg">
              {content.cta.cta_reserva}
            </ButtonLink>
          </div>
        </Container>
      </Section>
    </div>
  );
}
