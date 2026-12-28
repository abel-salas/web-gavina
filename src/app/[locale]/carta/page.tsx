import type { Metadata } from 'next';
import { getLocalizedData } from "@/app/lib/localization";
import { generatePageMetadata, getValidLocale } from '@/seo';
import { sanityFetch } from '../../../../sanity/client';
import { menuItemsQuery, menuContentQuery } from '../../../../sanity/queries';
import { getLocalizedText } from '../../lib/sanity/contentTypes';
import type { MenuContent as MenuContentType, MenuItem } from '../../lib/sanity/contentTypes';
import MenuContent from '@/app/[locale]/carta/MenuContent';
import { generateMenuSchema } from '@/seo/generators/advanced-schema';

// Función para obtener nombres de categorías desde el diccionario
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function getCategoryName(category: string, dict: any): string {
  return dict.menu?.categoryNames?.[category] || category;
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params;
  const validLocale = getValidLocale(locale);

  return generatePageMetadata({
    locale: validLocale,
    page: 'carta',
    path: '/carta'
  });
}

export default async function MenuPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const validLocale = getValidLocale(locale);
  const { dict } = getLocalizedData(locale);

  // Obtener items del menú y contenido desde Sanity
  const [menuItemsResult, menuContentResult] = await Promise.all([
    sanityFetch<MenuItem[]>(menuItemsQuery, { tags: ['menu'] }),
    sanityFetch<MenuContentType[]>(menuContentQuery, { tags: ['menu'] })
  ]);
  const menuItems = menuItemsResult ?? [];
  const menuContentData = menuContentResult ?? [];

  // Solo mostrar si hay datos de Sanity
  if (menuItems.length === 0) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-5 text-center">
        <h1 className="mb-4 font-display text-4xl text-sea-900">{dict.menu?.title || 'Menú'}</h1>
        <p className="max-w-md text-sea-700">{dict.menu?.updating || 'El menú se está actualizando. Por favor, vuelve pronto.'}</p>
      </div>
    );
  }

  // Transformar array de menuItems en objeto por categorías
  const menuDataByCategory = menuItems.reduce<Record<string, { title: string; items: Array<{ name: string; description: string; price: string; recommended?: boolean; allergens: string[]; image: string | null; imageAlt: string }> }>>((acc, item) => {
    const category = item.category || 'others';
    if (!acc[category]) {
      acc[category] = {
        title: getCategoryName(category, dict),
        items: []
      };
    }

    // Transformar el item de Sanity al formato esperado
    acc[category].items.push({
      name: getLocalizedText(item.name, locale, dict.menu?.unnamed || 'Sin nombre'),
      description: getLocalizedText(item.description, locale, ''),
      price: item.price || dict.menu?.askPrice || 'Consultar',
      recommended: item.recommended || false,
      allergens: item.allergens || [],
      image: item.image?.asset?.url || null,
      imageAlt: item.image?.alt || ''
    });

    return acc;
  }, {});

  // Procesar datos del contenido del menú (hero section)
  const homeMainSection = menuContentData.find((section) => section.sectionId === 'hero');
  const menuContentInfo = {
    title: homeMainSection ? getLocalizedText(homeMainSection.heroTitle, locale, dict.menu?.title || '') : dict.menu?.title || '',
    subtitle: homeMainSection ? getLocalizedText(homeMainSection.heroSubtitle, locale, dict.menu?.subtitle || '') : dict.menu?.subtitle || '',
    description: homeMainSection ? getLocalizedText(homeMainSection.heroDescription, locale, dict.menu?.description || '') : dict.menu?.description || '',
    backgroundImage: homeMainSection?.heroBackgroundImage?.asset?.url || '/images/menu/mesa_carta.jpg'
  };

  const schemaMenuItems = menuItems.map((item) => ({
    name: getLocalizedText(item.name, locale, dict.menu?.unnamed || 'Sin nombre'),
    description: getLocalizedText(item.description, locale, ''),
    price: item.price,
    category: item.category,
  }));

  return (
    <>
      {/* Menu Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: generateMenuSchema(validLocale, schemaMenuItems),
        }}
      />
      <MenuContent dict={dict} menuData={menuDataByCategory} menuContent={menuContentInfo} />
    </>
  );
}