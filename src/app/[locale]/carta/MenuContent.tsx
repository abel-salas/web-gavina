'use client';

import { useState } from 'react';
import Image from 'next/image';
import { MenuCategory, Dictionary } from '@/app/lib/dictionary.models';
import { PageHero } from '@/app/components/ui/PageHero';
import { Section } from '@/app/components/ui/Section';
import { Container } from '@/app/components/ui/Container';
import { Modal } from '@/app/components/ui/Modal';
import { Icon } from '@/app/components/ui/Icon';

interface MenuContentInfo {
    title: string;
    subtitle: string;
    description: string;
    backgroundImage: string;
}

interface MenuContentProps {
    dict: Dictionary;
    menuData: Record<string, MenuCategory>;
    menuContent?: MenuContentInfo;
}

interface ModalState {
    description: string;
    isOpen: boolean;
    imageSrc: string;
    title: string;
    imageAlt: string;
}

const ALLERGEN_ICONS: Record<string, string> = {
    gluten: 'grass',
    shellfish: 'set_meal',
    fish: 'phishing',
    dairy: 'local_drink',
    eggs: 'egg',
    nuts: 'nature',
    soy: 'eco',
    celery: 'local_florist',
    mustard: 'spa',
    sesame: 'grain',
    sulfites: 'science',
};

const VIEW_PHOTO_LABELS: Record<string, string> = {
    es: 'Ver foto',
    en: 'View photo',
    ca: 'Veure foto',
    de: 'Foto ansehen',
    nl: 'Foto bekijken',
};

const CLOSE_LABELS: Record<string, string> = {
    es: 'Cerrar',
    en: 'Close',
    ca: 'Tancar',
    de: 'Schließen',
    nl: 'Sluiten',
};

export default function MenuContent({ dict, menuData, menuContent }: MenuContentProps) {
    const [modal, setModal] = useState<ModalState>({
        isOpen: false,
        imageSrc: '',
        title: '',
        imageAlt: '',
        description: '',
    });

    const locale = (dict.seo?.locale || 'es').slice(0, 2);

    // Orden editorial de las categorías
    const categoryOrder = ['drinks', 'desserts', 'fish', 'meat', 'rice', 'salads', 'starters'];

    const categories = categoryOrder
        .map((key) => ({
            key,
            data: menuData[key] as MenuCategory,
        }))
        .filter((category) => category.data && category.data.items && category.data.items.length > 0)
        .reverse();

    const openModal = (item: { name: string; image?: string | null; imageAlt?: string }) => {
        if (!item.image) return;
        setModal({
            isOpen: true,
            imageSrc: item.image,
            title: item.name,
            imageAlt: item.imageAlt || item.name,
            description: '',
        });
    };

    const closeModal = () => {
        setModal({
            isOpen: false,
            imageSrc: '',
            title: '',
            imageAlt: '',
            description: '',
        });
    };

    const getAllergenLabel = (allergen: string) => {
        return dict.menu?.allergens?.types?.[allergen as keyof typeof dict.menu.allergens.types] || allergen;
    };

    return (
        <>
            <PageHero
                size="compact"
                title={menuContent?.title || dict.menu?.title || 'Nuestra Carta'}
                subtitle={menuContent?.subtitle || dict.menu?.subtitle || ''}
                imageSrc={menuContent?.backgroundImage || '/images/menu/mesa_carta.jpg'}
                imageAlt="Carta del restaurante Banys La Gavina"
            />

            <Section tone="cream">
                <Container>
                    {(menuContent?.description || dict.menu?.description) && (
                        <p className="mx-auto mb-10 max-w-3xl text-center font-display text-xl italic leading-relaxed text-sea-700 sm:mb-14 sm:text-2xl">
                            {menuContent?.description || dict.menu?.description}
                        </p>
                    )}

                    <div className="grid gap-5 lg:grid-cols-2 lg:items-start lg:gap-6">
                        {categories.map(({ key, data }) => (
                            <article
                                key={key}
                                id={`cat-${key}`}
                                className="rounded-card border border-sea-900/10 bg-white p-5 sm:p-7"
                            >
                                <div className="mb-4 border-b border-sea-900/10 pb-4">
                                    <h2 className="font-display text-2xl text-sea-900 sm:text-3xl">{data.title}</h2>
                                    {data.subtitle && (
                                        <p className="mt-1 font-display text-base italic text-sea-600">{data.subtitle}</p>
                                    )}
                                </div>
                                <ul className="divide-y divide-sea-900/10">
                                    {data.items.map((item, index) => {
                                        const allergens = item.allergens || [];
                                        const body = (
                                            <>
                                                <div className="flex items-start justify-between gap-4">
                                                    <div className="flex flex-wrap items-center gap-2">
                                                        <h3 className="font-sans text-base font-semibold text-sea-900">
                                                            {item.name}
                                                        </h3>
                                                        {item.recommended && (
                                                            <span className="rounded-full bg-terracotta-50 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-terracotta-700">
                                                                {dict.menu?.recommended || 'Recomendado'}
                                                            </span>
                                                        )}
                                                        {item.image && (
                                                            <Icon
                                                                name="photo_camera"
                                                                className="h-4 w-4 text-sea-400 transition-colors group-hover:text-terracotta-600"
                                                            />
                                                        )}
                                                    </div>
                                                    <span className="shrink-0 whitespace-nowrap font-semibold tabular-nums text-sea-900">
                                                        {item.price}
                                                    </span>
                                                </div>
                                                {item.description && (
                                                    <p className="mt-1.5 text-sm leading-relaxed text-sea-700/80">
                                                        {item.description}
                                                    </p>
                                                )}
                                                {allergens.length > 0 && (
                                                    <div className="mt-3 flex flex-wrap items-center gap-1.5">
                                                        <span className="mr-1 text-xs text-sea-500">
                                                            {dict.menu?.allergens?.label || 'Alérgenos:'}
                                                        </span>
                                                        {allergens.map((allergen, allergenIndex) => {
                                                            const label = getAllergenLabel(allergen);
                                                            return (
                                                                <span
                                                                    key={allergenIndex}
                                                                    title={label}
                                                                    className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-sea-900/10 bg-cream-50 text-sea-600"
                                                                >
                                                                    <Icon
                                                                        name={ALLERGEN_ICONS[allergen] || 'warning'}
                                                                        className="h-3.5 w-3.5"
                                                                        aria-hidden={false}
                                                                        aria-label={label}
                                                                    />
                                                                </span>
                                                            );
                                                        })}
                                                    </div>
                                                )}
                                            </>
                                        );

                                        return (
                                            <li key={index} className="py-4 first:pt-0 last:pb-0">
                                                {item.image ? (
                                                    <button
                                                        type="button"
                                                        onClick={() => openModal(item)}
                                                        className="group -m-1 block w-full rounded-md p-1 text-left transition-colors hover:bg-cream-50"
                                                        aria-label={`${item.name} — ${VIEW_PHOTO_LABELS[locale] || VIEW_PHOTO_LABELS.es}`}
                                                    >
                                                        {body}
                                                    </button>
                                                ) : (
                                                    <div>{body}</div>
                                                )}
                                            </li>
                                        );
                                    })}
                                </ul>
                            </article>
                        ))}
                    </div>
                </Container>
            </Section>

            {/* Leyenda de alérgenos */}
            <Section tone="sand" compact>
                <Container>
                    <h2 className="text-center font-display text-2xl text-sea-900 sm:text-3xl">
                        {dict.menu?.allergens?.legend || 'Leyenda de Alérgenos'}
                    </h2>
                    <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                        {Object.keys(ALLERGEN_ICONS).map((allergen) => (
                            <div
                                key={allergen}
                                className="flex items-center gap-2 rounded-md border border-sea-900/10 bg-white px-3 py-2 text-xs text-sea-700"
                            >
                                <Icon
                                    name={ALLERGEN_ICONS[allergen] || 'warning'}
                                    className="h-4 w-4 text-terracotta-600"
                                />
                                <span>{getAllergenLabel(allergen)}</span>
                            </div>
                        ))}
                    </div>
                </Container>
            </Section>

            <Modal
                open={modal.isOpen}
                onClose={closeModal}
                title={modal.title}
                closeLabel={CLOSE_LABELS[locale] || CLOSE_LABELS.es}
                className="max-w-3xl"
            >
                {modal.imageSrc && (
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md bg-cream-200">
                        <Image
                            src={modal.imageSrc}
                            alt={modal.imageAlt}
                            fill
                            sizes="(min-width: 768px) 700px, 100vw"
                            quality={82}
                            className="object-cover"
                        />
                    </div>
                )}
            </Modal>
        </>
    );
}
