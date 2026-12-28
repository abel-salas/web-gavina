import ArrocesContent from './ArrocesContent';
import { generatePageMetadata, getValidLocale } from '@/seo';

// Función para cargar traducciones específicas de arroces con fallback seguro
async function loadArrocesTranslations(locale: string) {
  try {
    const arrocesTranslations = await import(`@/app/translations/arroces/${locale}.json`);
    return arrocesTranslations.default || arrocesTranslations;
  } catch {
    const fallback = await import(`@/app/translations/arroces/es.json`);
    return fallback.default || fallback;
  }
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const validLocale = getValidLocale(locale);
  return generatePageMetadata({
    locale: validLocale,
    page: 'arroces',
    path: '/arroces'
  });
}

export default async function ArrocesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const validLocale = getValidLocale(locale);

  // Cargar traducciones específicas de arroces
  const arrocesTranslations = await loadArrocesTranslations(validLocale);

  return <ArrocesContent arrocesData={arrocesTranslations} locale={validLocale} />;
}
