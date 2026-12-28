import Image from 'next/image';
import { Section } from '../ui/Section';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { ButtonLink } from '../ui/Button';
import { Icon } from '../ui/Icon';

interface MenuHighlightProps {
  title: string;
  subtitle?: string;
  specialties: Array<{
    name: string;
    description: string;
    price: string;
  }>;
  menuHref: string;
  viewMenuText?: string;
  specialtyImages?: {
    arroces?: string;
    mariscos?: string;
    pescados?: string;
    carnes?: string;
  };
}

export function MenuHighlightSection({
  title,
  subtitle,
  specialties,
  menuHref,
  viewMenuText,
  specialtyImages,
}: MenuHighlightProps) {
  const fallbackImages = [
    '/images/home/paellas.jpg',
    '/images/home/mariscos.jpg',
    '/images/home/pescado.jpg',
    '/images/home/carne_brasa.jpg',
  ];
  const imageKeys = ['arroces', 'mariscos', 'pescados', 'carnes'] as const;

  const dishes = specialties.map((specialty, index) => ({
    ...specialty,
    backgroundImage: specialtyImages?.[imageKeys[index]] || fallbackImages[index] || fallbackImages[0],
  }));

  return (
    <Section tone="sea">
      <Container>
        <SectionHeading
          tone="light"
          align="center"
          title={title}
          intro={
            subtitle ||
            'Descubre algunos de nuestros platos más populares, elaborados con pasión y los mejores ingredientes'
          }
          className="mb-10 md:mb-14"
        />

        <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4 lg:gap-6">
          {dishes.map((dish, index) => (
            <article
              key={index}
              className="group relative h-[24rem] min-w-[78%] snap-center overflow-hidden rounded-card bg-sea-900 sm:min-w-0"
            >
              <Image
                src={dish.backgroundImage}
                alt={dish.name}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 78vw"
                quality={82}
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-sea-950/90 via-sea-950/35 to-transparent"
                aria-hidden="true"
              />
              <div className="relative z-10 flex h-full flex-col justify-end p-5 sm:p-6">
                <h3 className="font-display text-2xl leading-tight text-cream-50">{dish.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cream-100/80">{dish.description}</p>
                {dish.price && (
                  <p className="mt-3 font-display text-2xl text-terracotta-300">{dish.price}</p>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <ButtonLink href={menuHref} size="lg">
            {viewMenuText || 'Ver Carta'}
            <Icon name="arrow_forward" className="h-4 w-4" />
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
