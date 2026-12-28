'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SUPPORTED_LANGUAGES } from '@/app/lib/languages';
import { cn } from '@/app/lib/cn';
import { Icon } from './ui/Icon';
import type { Route } from 'next';

interface LanguageSwitcherProps {
    currentLocale: string;
    variant?: 'footer' | 'header' | 'modal';
    isModal?: boolean;
    onLanguageSelect?: (langCode: string) => void;
    onNavigate?: () => void;
}

const SWITCH_LABELS: Record<string, string> = {
    es: 'Cambiar a',
    ca: 'Canviar a',
    de: 'Wechseln zu',
    nl: 'Wissel naar',
    en: 'Switch to',
};

export default function LanguageSwitcher({
    currentLocale,
    variant,
    isModal = false,
    onLanguageSelect,
    onNavigate
}: LanguageSwitcherProps) {
    const pathname = usePathname();
    const resolvedVariant = variant || (isModal ? 'modal' : 'footer');

    // Extraer la ruta sin el locale (solo al inicio de la ruta)
    const pathWithoutLocale = pathname.replace(new RegExp(`^/${currentLocale}`), '') || '/';

    const handleLanguageClick = (langCode: string, e: React.MouseEvent) => {
        if ((resolvedVariant === 'modal' || isModal) && onLanguageSelect) {
            e.preventDefault();
            onLanguageSelect(langCode);
        }
    };

    if (resolvedVariant === 'modal') {
        return (
            <div className="space-y-2">
                {SUPPORTED_LANGUAGES.map((lang) => {
                    const active = lang.code === currentLocale;
                    return (
                        <Link
                            key={lang.code}
                            href={`/${lang.code}${pathWithoutLocale}` as Route}
                            onClick={(e) => handleLanguageClick(lang.code, e)}
                            aria-current={active ? 'true' : undefined}
                            className={cn(
                                'flex w-full items-center justify-between rounded-md border px-4 py-3 text-left transition-colors',
                                active
                                    ? 'border-terracotta-500 bg-terracotta-50 text-terracotta-700'
                                    : 'border-sea-900/10 hover:border-sea-900/25 hover:bg-white'
                            )}
                        >
                            <span className="flex items-baseline gap-3">
                                <span className="w-7 text-xs font-semibold uppercase tracking-widest text-sea-500">
                                    {lang.name}
                                </span>
                                <span className="font-medium text-sea-900">{lang.displayName}</span>
                            </span>
                            {active && <Icon name="check_circle" className="h-5 w-5" />}
                        </Link>
                    );
                })}
            </div>
        );
    }

    const isFooter = resolvedVariant === 'footer';

    return (
        <ul className={cn('flex flex-wrap items-center gap-1 text-xs font-semibold uppercase tracking-widest', isFooter ? 'text-cream-100/60' : 'text-sea-600')}>
            {SUPPORTED_LANGUAGES.map((lang) => {
                const active = lang.code === currentLocale;
                return (
                    <li key={lang.code}>
                        <Link
                            href={`/${lang.code}${pathWithoutLocale}` as Route}
                            title={`${SWITCH_LABELS[currentLocale] || SWITCH_LABELS.es} ${lang.displayName}`}
                            aria-current={active ? 'true' : undefined}
                            onClick={onNavigate}
                            className={cn(
                                'inline-flex min-h-11 items-center rounded px-2.5 py-1 transition-colors',
                                active
                                    ? isFooter ? 'text-terracotta-300' : 'text-terracotta-600'
                                    : isFooter ? 'hover:text-cream-50' : 'hover:text-sea-900'
                            )}
                        >
                            {lang.name}
                        </Link>
                    </li>
                );
            })}
        </ul>
    );
}
