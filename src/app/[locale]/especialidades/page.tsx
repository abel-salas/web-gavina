import type { Metadata } from 'next';
import { getDictionary } from "@/app/lib/getDictionary";
import { generatePageMetadata, getValidLocale } from '@/seo';
import SpecialtiesContent, { type SpecialtiesData } from './SpecialtiesContent';

async function loadSpecialtiesData(locale: string): Promise<SpecialtiesData> {
    try {
        const data = await import(`../../translations/especialidades/${locale}.json`);
        return data.default as SpecialtiesData;
    } catch {
        const fallback = await import(`../../translations/especialidades/es.json`);
        return fallback.default as SpecialtiesData;
    }
}

export async function generateMetadata({
    params
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    const { locale } = await params;
    const validLocale = getValidLocale(locale);

    // Cargar el SEO desde el JSON de traducciones
    let seoData;
    try {
        const data = await import(`../../translations/especialidades/${validLocale}.json`);
        seoData = data.default.seo;
    } catch {
        // Fallback a español si no existe el idioma
        const fallbackData = await import(`../../translations/especialidades/es.json`);
        seoData = fallbackData.default.seo;
    }

    return generatePageMetadata({
        locale: validLocale,
        page: 'specialties',
        path: '/especialidades',
        customTitle: seoData.title,
        customDescription: seoData.description
    });
}

export default async function SpecialtiesPage({
    params
}: {
    params: Promise<{ locale: string }>
}) {
    const { locale } = await params;
    const validLocale = getValidLocale(locale);
    const dict = getDictionary(validLocale);
    const specialtiesData = await loadSpecialtiesData(validLocale);

    return (
        <SpecialtiesContent locale={validLocale} dict={dict} specialtiesData={specialtiesData} />
    );
}
