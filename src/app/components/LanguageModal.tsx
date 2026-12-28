'use client';

import { useRouter, usePathname } from 'next/navigation';
import type { Route } from 'next';
import LanguageSwitcher from './LanguageSwitcher';
import { Modal } from './ui/Modal';

interface LanguageModalProps {
    currentLocale: string;
    onClose: () => void;
}

const TITLES: Record<string, string> = {
    es: 'Idioma',
    en: 'Language',
    ca: 'Idioma',
    de: 'Sprache',
    nl: 'Taal',
};

const CLOSE_LABELS: Record<string, string> = {
    es: 'Cerrar',
    en: 'Close',
    ca: 'Tancar',
    de: 'Schließen',
    nl: 'Sluiten',
};

const SINCE_LABELS: Record<string, string> = {
    es: 'Desde',
    en: 'Since',
    ca: 'Des de',
    de: 'Seit',
    nl: 'Sinds',
};

export default function LanguageModal({ currentLocale, onClose }: LanguageModalProps) {
    const router = useRouter();
    const pathname = usePathname();

    const handleLanguageSelect = (langCode: string) => {
        const rest = pathname.replace(new RegExp(`^/${currentLocale}`), '');
        const target = `/${langCode}${rest || ''}`;
        onClose();
        router.push(target as Route);
        router.refresh();
    };

    return (
        <Modal
            open
            onClose={onClose}
            title={TITLES[currentLocale] || 'Language'}
            closeLabel={CLOSE_LABELS[currentLocale] || 'Close'}
        >
            <LanguageSwitcher
                currentLocale={currentLocale}
                variant="modal"
                onLanguageSelect={handleLanguageSelect}
            />
            <div className="mt-6 border-t border-sea-900/10 pt-4 text-center text-xs text-sea-600">
                Restaurant Banys La Gavina — {SINCE_LABELS[currentLocale] || SINCE_LABELS.es} 1958
            </div>
        </Modal>
    );
}
