import type { Metadata } from 'next';
import { generatePageMetadata, getValidLocale } from '@/seo';
import { sanityFetch } from '../../../../sanity/client';
import { celebrationsContentQuery } from '../../../../sanity/queries';
import { generateEventSchema } from '@/seo/generators/advanced-schema';
import { getDictionary } from '@/app/lib/getDictionary';
import CelebrationsContent, { type CelebrationsContent as CelebrationsContentData } from './CelebrationsContent';



export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params;
  const validLocale = getValidLocale(locale);

  return generatePageMetadata({
    locale: validLocale,
    page: 'celebraciones',
    path: '/celebraciones'
  });
}

export default async function CelebrationsPage({
  params
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params;
  const validLocale = getValidLocale(locale);

  const dict = getDictionary(validLocale);

  // Obtener contenido de celebraciones desde Sanity
  const celebrationsContent = await sanityFetch<CelebrationsContentData>(
    celebrationsContentQuery,
    { params: { locale: validLocale }, tags: ['celebrations'] }
  );

  if (!celebrationsContent) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-5">
        <div className="text-center">
          <h1 className="mb-4 font-display text-4xl text-sea-900">{dict.nav.celebrations}</h1>
          <p className="text-sea-700">{dict.common?.unavailable || 'Contenido no disponible en este momento.'}</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Event Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: generateEventSchema(validLocale),
        }}
      />
      
      <CelebrationsContent 
        content={celebrationsContent} 
        locale={validLocale} 
      />
    </>
  );
}