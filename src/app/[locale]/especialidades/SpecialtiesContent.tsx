import Image from 'next/image';
import { Dictionary } from '@/app/lib/dictionary.models';
import { PageHero } from '@/app/components/ui/PageHero';
import { Section } from '@/app/components/ui/Section';
import { SectionHeading } from '@/app/components/ui/SectionHeading';
import { Container } from '@/app/components/ui/Container';

interface SpecialtyItem {
  id: string;
  name: string;
  description: string;
  isRecommended?: boolean;
  image: string;
}

interface SpecialtyCategory {
  id: string;
  name: string;
  description: string;
  order: number;
  items: SpecialtyItem[];
}

export interface SpecialtiesData {
  seo: {
    title: string;
    description: string;
    keywords: string;
  };
  hero: {
    title: string;
    subtitle: string;
    description: string;
  };
  categories: SpecialtyCategory[];
}

interface SpecialtiesContentProps {
  locale: string;
  dict: Dictionary;
  specialtiesData: SpecialtiesData;
}

export default function SpecialtiesContent({ dict, specialtiesData }: SpecialtiesContentProps) {
  return (
    <div>
      <PageHero
        size="compact"
        title={specialtiesData.hero.title}
        subtitle={specialtiesData.hero.subtitle}
        description={specialtiesData.hero.description}
        imageSrc="/images/home/paellas.jpg"
        imageAlt="Especialidades del Restaurant Banys La Gavina"
      />

      <Section tone="cream">
        <Container>
          <div className="space-y-14 md:space-y-20">
            {specialtiesData.categories.map((category) => (
              <div key={category.id}>
                <SectionHeading
                  title={category.name}
                  intro={category.description}
                  className="mb-8 md:mb-10"
                />
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                  {category.items.map((item) => (
                    <article
                      key={item.id}
                      className="overflow-hidden rounded-card border border-sea-900/10 bg-white"
                    >
                      <div className="relative aspect-[4/3] bg-cream-200">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                          quality={82}
                          className="object-cover"
                        />
                        {item.isRecommended && (
                          <span className="absolute left-3 top-3 rounded-full bg-cream-50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-terracotta-700">
                            {dict.menu?.recommended || 'Recomendado'}
                          </span>
                        )}
                      </div>
                      <div className="p-5 sm:p-6">
                        <h3 className="font-display text-2xl leading-tight text-sea-900">{item.name}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-sea-700/80">{item.description}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </div>
  );
}
