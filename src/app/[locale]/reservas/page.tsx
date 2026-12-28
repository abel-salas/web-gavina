import type { Metadata } from 'next';
import { generatePageMetadata, getValidLocale } from '@/seo';
import { sanityFetch } from '../../../../sanity/client';
import { reservasContentQuery } from '../../../../sanity/queries';
import ReservasContent, { type ReservasContent as ReservasContentData } from './ReservasContent';

export async function generateMetadata({
    params
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    const { locale } = await params;
    const validLocale = getValidLocale(locale);

    // Obtener SEO desde Sanity con manejo de errores
    const reservasData = await sanityFetch<ReservasContentData>(
        reservasContentQuery,
        { params: { locale: validLocale }, tags: ['reservas'] }
    );
    const seoData = reservasData?.seo;

    return generatePageMetadata({
        locale: validLocale,
        page: 'reservas',
        path: '/reservas',
        customTitle: seoData?.title,
        customDescription: seoData?.description
    });
}

export default async function ReservasPage({
    params
}: {
    params: Promise<{ locale: string }>
}) {
    const { locale } = await params;
    const validLocale = getValidLocale(locale);

    // Obtener contenido desde Sanity con manejo de errores
    const reservasContent = await sanityFetch<ReservasContentData>(
        reservasContentQuery,
        { params: { locale: validLocale }, tags: ['reservas'] }
    );

    return <ReservasContent locale={validLocale} content={reservasContent} />;
}