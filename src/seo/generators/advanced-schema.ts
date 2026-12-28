import { SEO_CONFIG } from '../config/site';
import type { SupportedLocale } from '../data/content';

interface MenuItemSchema {
    name: string;
    description?: string;
    price?: string;
    image?: string;
    category: string;
}

interface FAQSchema {
    question: string;
    answer: string;
}

// Nombres de categoría del menú por idioma para el schema
const MENU_CATEGORY_NAMES: Record<string, Record<string, string>> = {
    starters: { es: 'Para picar', en: 'Starters', ca: 'Per picar', de: 'Zum Teilen', nl: 'Voorgerechten' },
    salads: { es: 'Ensaladas', en: 'Salads', ca: 'Amanides', de: 'Salate', nl: 'Salades' },
    rice: { es: 'Arroces', en: 'Rice dishes', ca: 'Arrossos', de: 'Reisgerichte', nl: 'Rijstgerechten' },
    meat: { es: 'Carnes', en: 'Meat', ca: 'Carns', de: 'Fleisch', nl: 'Vlees' },
    fish: { es: 'Pescados', en: 'Fish', ca: 'Peixos', de: 'Fisch', nl: 'Vis' },
    desserts: { es: 'Postres', en: 'Desserts', ca: 'Postres', de: 'Desserts', nl: 'Nagerechten' },
    drinks: { es: 'Bebidas', en: 'Drinks', ca: 'Begudes', de: 'Getränke', nl: 'Drankjes' },
};

// Schema para el menú generado a partir de los platos reales de Sanity
export function generateMenuSchema(locale: SupportedLocale, menuItems: MenuItemSchema[] = []) {
    const business = SEO_CONFIG.business;

    const grouped = new Map<string, MenuItemSchema[]>();
    for (const item of menuItems) {
        const list = grouped.get(item.category) ?? [];
        list.push(item);
        grouped.set(item.category, list);
    }

    const hasMenuSection = Array.from(grouped.entries()).map(([category, items]) => ({
        '@type': 'MenuSection',
        name: MENU_CATEGORY_NAMES[category]?.[locale] || MENU_CATEGORY_NAMES[category]?.es || category,
        hasMenuItem: items.map((item) => ({
            '@type': 'MenuItem',
            name: item.name,
            ...(item.description ? { description: item.description } : {}),
            ...(item.price ? { offers: { '@type': 'Offer', price: item.price } } : {}),
        })),
    }));

    const baseSchema = {
        '@context': 'https://schema.org',
        '@type': 'Menu',
        name: 'Carta Restaurant Banys La Gavina',
        inLanguage: locale,
        provider: {
            '@type': 'Restaurant',
            name: SEO_CONFIG.site.name,
            address: {
                '@type': 'PostalAddress',
                streetAddress: business.address.street,
                addressLocality: business.address.city,
                addressRegion: business.address.region,
                postalCode: business.address.postalCode,
                addressCountry: business.address.country,
            },
        },
        hasMenuSection,
    };

    return JSON.stringify(baseSchema, null, 2);
}

// Schema para FAQ
export function generateFAQSchema(locale: SupportedLocale) {
    const faqs: Record<SupportedLocale, FAQSchema[]> = {
        es: [
            {
                question: "¿Necesito reservar mesa en Restaurant Banys La Gavina?",
                answer: "Se recomienda reservar, especialmente en temporada alta y fines de semana. Puedes llamar al 937 69 25 39 o venir directamente al restaurante."
            },
            {
                question: "¿Cuáles son los horarios del restaurante?",
                answer: "Estamos abiertos de jueves a domingo de 11:00 a 18:00 h."
            },
            {
                question: "¿Cuál es la especialidad del restaurante?",
                answer: "Nos especializamos en cocina mediterránea auténtica: paellas tradicionales, mariscos frescos y pescados del día, todo con vista al mar."
            },
            {
                question: "¿Desde cuándo está abierto el restaurante?",
                answer: "Restaurant Banys La Gavina está sirviendo desde 1958, con más de 65 años de tradición gastronómica en Calella."
            },
            {
                question: "¿Organizan celebraciones y eventos?",
                answer: "Sí, organizamos bodas, comuniones, bautizos, cenas de empresa y todo tipo de celebraciones con menús personalizados y vista al mar."
            }
        ],
        en: [
            {
                question: "Do I need to book a table at Restaurant Banys La Gavina?",
                answer: "Booking is recommended, especially during high season and weekends. You can call 937 69 25 39 or come directly to the restaurant."
            },
            {
                question: "What are the restaurant opening hours?",
                answer: "We are open from Thursday to Sunday, from 11:00 to 18:00."
            },
            {
                question: "What is the restaurant's specialty?",
                answer: "We specialize in authentic Mediterranean cuisine: traditional paellas, fresh seafood and fish of the day, all with sea views."
            },
            {
                question: "How long has the restaurant been open?",
                answer: "Restaurant Banys La Gavina has been serving since 1958, with over 65 years of gastronomic tradition in Calella."
            },
            {
                question: "Do you organize celebrations and events?",
                answer: "Yes, we organize weddings, communions, baptisms, corporate dinners and all kinds of celebrations with personalized menus and sea views."
            }
        ],
        ca: [
            {
                question: "Cal reservar taula al Restaurant Banys La Gavina?",
                answer: "Es recomana reservar, especialment en temporada alta i caps de setmana. Pots trucar al 937 69 25 39 o venir directament al restaurant."
            },
            {
                question: "Quins són els horaris del restaurant?",
                answer: "Estem oberts de dijous a diumenge d'11:00 a 18:00 h."
            },
            {
                question: "Quina és l'especialitat del restaurant?",
                answer: "Ens especialitzem en cuina mediterrània autèntica: paelles tradicionals, mariscs frescos i peixos del dia, tot amb vista al mar."
            },
            {
                question: "Des de quan està obert el restaurant?",
                answer: "Restaurant Banys La Gavina està servint des de 1958, amb més de 65 anys de tradició gastronòmica a Calella."
            },
            {
                question: "Organitzen celebracions i esdeveniments?",
                answer: "Sí, organitzem noces, comunions, batejos, sopars d'empresa i tot tipus de celebracions amb menús personalitzats i vista al mar."
            }
        ],
        nl: [
            {
                question: "Moet ik een tafel reserveren bij Restaurant Banys La Gavina?",
                answer: "Reserveren wordt aanbevolen, vooral tijdens het hoogseizoen en weekends. U kunt bellen naar 937 69 25 39 of direct naar het restaurant komen."
            },
            {
                question: "Wat zijn de openingstijden van het restaurant?",
                answer: "We zijn geopend van donderdag tot zondag van 11:00 tot 18:00 uur."
            },
            {
                question: "Wat is de specialiteit van het restaurant?",
                answer: "We zijn gespecialiseerd in authentieke mediterrane keuken: traditionele paella's, verse zeevruchten en vis van de dag, allemaal met zeezicht."
            },
            {
                question: "Hoe lang is het restaurant al open?",
                answer: "Restaurant Banys La Gavina serveert sinds 1958, met meer dan 65 jaar gastronomische traditie in Calella."
            },
            {
                question: "Organiseren jullie feesten en evenementen?",
                answer: "Ja, we organiseren bruiloften, communies, dopen, bedrijfsdiners en allerlei feesten met gepersonaliseerde menu's en zeezicht."
            }
        ],
        de: [
            {
                question: "Muss ich einen Tisch im Restaurant Banys La Gavina reservieren?",
                answer: "Eine Reservierung wird empfohlen, besonders in der Hochsaison und an Wochenenden. Sie können unter 937 69 25 39 anrufen oder direkt ins Restaurant kommen."
            },
            {
                question: "Was sind die Öffnungszeiten des Restaurants?",
                answer: "Wir haben von Donnerstag bis Sonntag von 11:00 bis 18:00 Uhr geöffnet."
            },
            {
                question: "Was ist die Spezialität des Restaurants?",
                answer: "Wir sind spezialisiert auf authentische mediterrane Küche: traditionelle Paellas, frische Meeresfrüchte und Fisch des Tages, alles mit Meerblick."
            },
            {
                question: "Wie lange ist das Restaurant schon geöffnet?",
                answer: "Das Restaurant Banys La Gavina serviert seit 1958, mit über 65 Jahren gastronomischer Tradition in Calella."
            },
            {
                question: "Organisieren Sie Feiern und Veranstaltungen?",
                answer: "Ja, wir organisieren Hochzeiten, Kommunionen, Taufen, Firmenessen und alle Arten von Feiern mit personalisierten Menüs und Meerblick."
            }
        ]
    };

    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqs[locale].map(faq => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.answer
            }
        }))
    };

    return JSON.stringify(faqSchema, null, 2);
}

// Schema para eventos y celebraciones
const EVENT_COPY: Record<SupportedLocale, { name: string; description: string; amenities: string[] }> = {
    es: { name: 'Restaurant Banys La Gavina - Celebraciones', description: 'Espacio para celebraciones y eventos con vista al mar en Calella', amenities: ['Vista al mar', 'Terraza exterior', 'Menús personalizados'] },
    en: { name: 'Restaurant Banys La Gavina - Celebrations', description: 'Venue for celebrations and events with sea views in Calella', amenities: ['Sea views', 'Outdoor terrace', 'Custom menus'] },
    ca: { name: 'Restaurant Banys La Gavina - Celebracions', description: 'Espai per a celebracions i esdeveniments amb vistes al mar a Calella', amenities: ['Vistes al mar', 'Terrassa exterior', 'Menús personalitzats'] },
    de: { name: 'Restaurant Banys La Gavina - Feiern', description: 'Location für Feiern und Events mit Meerblick in Calella', amenities: ['Meerblick', 'Außenterrasse', 'Individuelle Menüs'] },
    nl: { name: 'Restaurant Banys La Gavina - Vieringen', description: 'Locatie voor vieringen en evenementen met zeezicht in Calella', amenities: ['Zeezicht', 'Buitenterras', 'Maatwerkmenu\'s'] },
};

export function generateEventSchema(locale: SupportedLocale) {
    const business = SEO_CONFIG.business;
    const copy = EVENT_COPY[locale] || EVENT_COPY.es;

    const eventSchema = {
        "@context": "https://schema.org",
        "@type": "EventVenue",
        "name": copy.name,
        "description": copy.description,
        "address": {
            "@type": "PostalAddress",
            "streetAddress": business.address.street,
            "addressLocality": business.address.city,
            "addressRegion": business.address.region,
            "postalCode": business.address.postalCode,
            "addressCountry": business.address.country
        },
        "geo": {
            "@type": "GeoCoordinates",
            "latitude": business.coordinates.latitude,
            "longitude": business.coordinates.longitude
        },
        "amenityFeature": copy.amenities.map((name) => ({
            "@type": "LocationFeatureSpecification",
            "name": name,
            "value": true
        })),
        "maximumAttendeeCapacity": 150,
        "telephone": business.phone,
        "url": `${SEO_CONFIG.site.url}/${locale}/celebraciones`
    };

    return JSON.stringify(eventSchema, null, 2);
}