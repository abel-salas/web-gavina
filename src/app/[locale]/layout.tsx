import type { Metadata } from 'next';
import { Cormorant_Garamond, Manrope } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import '../globals.css';
import Navbar from "./navbar/nav-bar";
import Footer from "../components/Footer";
import LanguageSelectorWrapper from "../components/LanguageSelectorWrapper";
import NoIndexWithParams from "../components/NoIndexWithParams";
import {
    generateRestaurantJsonLd,
    generateWebsiteJsonLd,
    SEO_CONFIG,
    getValidLocale,
    type SupportedLocale
} from '@/seo';
import { generateFAQSchema } from '@/seo/generators/advanced-schema';

const displayFont = Cormorant_Garamond({
    variable: "--font-display",
    subsets: ["latin"],
    weight: ["400", "500", "600"],
    style: ["normal", "italic"],
    display: "swap",
});

const bodyFont = Manrope({
    variable: "--font-sans",
    subsets: ["latin"],
    display: "swap",
});

const SKIP_LABELS: Record<string, string> = {
    es: "Saltar al contenido principal",
    en: "Skip to main content",
    ca: "Saltar al contingut principal",
    de: "Zum Hauptinhalt springen",
    nl: "Naar de hoofdinhoud",
};

export async function generateMetadata(): Promise<Metadata> {
    return {
        metadataBase: new URL(SEO_CONFIG.site.url),
        title: {
            template: '%s | Restaurante Gavina',
            default: 'Restaurante Gavina - Cocina Mediterránea Auténtica',
        },
        description: "Descubre la auténtica cocina mediterránea en Restaurante Gavina. Platos caseros, ingredientes frescos y un ambiente acogedor.",
        manifest: '/favicon_io/site.webmanifest',
    };
}

export async function generateStaticParams() {
    return SEO_CONFIG.site.supportedLocales.map((locale) => ({
        locale,
    }));
}

export default async function LocaleLayout({
    children,
    params,
}: {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    const validLocale = getValidLocale(locale) as SupportedLocale;

    return (
        <html lang={validLocale}>
            <head>
                {/* Preconnect to critical domains for faster loading */}
                <link rel="preconnect" href="https://cdn.sanity.io" />
            </head>
            <body className={`${bodyFont.variable} ${displayFont.variable} font-sans antialiased`}>
                <a
                    href="#main-content"
                    className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-md focus:bg-sea-900 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-cream-50"
                >
                    {SKIP_LABELS[validLocale] || SKIP_LABELS.es}
                </a>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: generateRestaurantJsonLd(validLocale),
                    }}
                />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: generateWebsiteJsonLd(validLocale),
                    }}
                />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: generateFAQSchema(validLocale),
                    }}
                />

                <div className="min-h-screen flex flex-col">
                    <Navbar params={params} />
                    <main id="main-content" className="flex-1 pt-16 md:pt-20">
                        {children}
                    </main>
                    <Footer params={params} />
                    <LanguageSelectorWrapper currentLocale={validLocale} />
                    <NoIndexWithParams />
                </div>
                {process.env.VERCEL === "1" && (
                    <>
                        <Analytics />
                        <SpeedInsights />
                    </>
                )}
            </body>
        </html>
    );
}
