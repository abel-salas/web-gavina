import type { Metadata } from 'next';
import { generatePageMetadata, getValidLocale } from '@/seo';
import { sanityFetch } from "../../../../sanity/client";
import { contactContentQuery } from "../../../../sanity/queries";
import { getDictionary } from "@/app/lib/getDictionary";
import ContactContent, { type ContactContent as ContactContentData } from "./ContactContent";

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params;
  const validLocale = getValidLocale(locale);

  return generatePageMetadata({
    locale: validLocale,
    page: 'contacto',
    path: '/contacto'
  });
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const validLocale = getValidLocale(locale);

  const dict = getDictionary(validLocale);

  // Obtener contenido de Sanity con el idioma específico
  const contactContent = await sanityFetch<ContactContentData>(
    contactContentQuery,
    { params: { locale: validLocale }, tags: ['contact'] }
  );

  // Si no hay contenido desde Sanity, mostrar error
  if (!contactContent) {
    return (
      <div className="container-page py-16">
        <div className="text-center">
          <h1 className="mb-4 font-display text-4xl text-sea-900">{dict.nav.contacto}</h1>
          <p className="text-sea-700">{dict.common?.unavailable || 'Contenido no disponible en este momento.'}</p>
        </div>
      </div>
    );
  }

  return <ContactContent content={contactContent} locale={validLocale} />;
}