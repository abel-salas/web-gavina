'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import type { Route } from 'next';
import { LogoText } from '@/app/components/LogoText';
import { NavLinks, type NavItem } from './nav-links';
import { useFocusTrap, useBodyScrollLock } from '@/app/components/hooks/useModal';
import { Icon } from '@/app/components/ui/Icon';
import { Container } from '@/app/components/ui/Container';
import { ButtonLink } from '@/app/components/ui/Button';
import LanguageSwitcher from '@/app/components/LanguageSwitcher';
import { CONTACT_INFO } from '@/app/lib/contact-info';

interface MobileNavbarProps {
  navItems: NavItem[];
  homeHref: Route;
  currentLocale: string;
}

const LABELS: Record<string, { open: string; close: string; menu: string; call: string; whatsapp: string }> = {
  es: { open: 'Abrir menú', close: 'Cerrar menú', menu: 'Menú', call: 'Llamar', whatsapp: 'WhatsApp' },
  en: { open: 'Open menu', close: 'Close menu', menu: 'Menu', call: 'Call', whatsapp: 'WhatsApp' },
  ca: { open: 'Obrir menú', close: 'Tancar menú', menu: 'Menú', call: 'Trucar', whatsapp: 'WhatsApp' },
  de: { open: 'Menü öffnen', close: 'Menü schließen', menu: 'Menü', call: 'Anrufen', whatsapp: 'WhatsApp' },
  nl: { open: 'Menu openen', close: 'Menu sluiten', menu: 'Menu', call: 'Bellen', whatsapp: 'WhatsApp' },
};

export default function MobileNavbar({ navItems, homeHref, currentLocale }: MobileNavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const labels = LABELS[currentLocale] || LABELS.es;
  const reservasItem = navItems.find((item) => item.href.endsWith('/reservas'));

  const closeMenu = () => setIsMenuOpen(false);
  const toggleMenu = () => setIsMenuOpen((open) => !open);

  useFocusTrap(isMenuOpen, panelRef, closeMenu);
  useBodyScrollLock(isMenuOpen);

  return (
    <>
      {/* Mobile Navigation Bar */}
      <header className="fixed inset-x-0 top-0 z-50 h-16 border-b border-sea-900/10 bg-cream-50/95 text-sea-900 backdrop-blur-md md:hidden">
        <Container className="flex h-full items-center justify-between">
          <Link
            href={homeHref}
            className="inline-flex min-h-11 items-center text-sea-900 transition-colors hover:text-terracotta-600"
            aria-label="Restaurant Banys La Gavina"
            onClick={closeMenu}
          >
            <LogoText className="w-logo-header-mobile" />
          </Link>

          <button
            type="button"
            onClick={toggleMenu}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-sea-900 transition-colors hover:bg-sea-900/5"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? labels.close : labels.open}
          >
            <Icon name={isMenuOpen ? 'close' : 'menu'} className="h-6 w-6" />
          </button>
        </Container>
      </header>

      {/* Mobile Menu Drawer */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-[60] md:hidden">
          <div
            className="absolute inset-0 bg-sea-950/70 backdrop-blur-sm"
            onClick={closeMenu}
            aria-hidden="true"
          />
          <div
            ref={panelRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={labels.menu}
            tabIndex={-1}
            className="absolute right-0 top-0 flex h-screen h-[100dvh] w-full max-w-sm flex-col overflow-y-auto bg-sea-950 text-cream-50 shadow-soft"
          >
            <div className="flex items-center justify-between border-b border-cream-50/10 px-5 py-4">
              <Link href={homeHref} className="text-cream-50" onClick={closeMenu} aria-label="Restaurant Banys La Gavina">
                <LogoText className="w-logo-header-mobile" />
              </Link>
              <button
                type="button"
                onClick={closeMenu}
                className="inline-flex h-11 w-11 items-center justify-center rounded-md text-cream-50 transition-colors hover:bg-cream-50/10"
                aria-label={labels.close}
              >
                <Icon name="close" className="h-6 w-6" />
              </button>
            </div>

            <nav className="flex-1 px-5 py-6" aria-label={labels.menu}>
              <NavLinks
                items={navItems}
                onNavigate={closeMenu}
                className="space-y-1"
                linkClassName="block border-b border-cream-50/10 py-3 font-display text-2xl text-cream-50 transition-colors hover:text-terracotta-300"
                activeClassName="text-terracotta-300"
              />
            </nav>

            <div className="space-y-4 border-t border-cream-50/10 px-5 py-6">
              {reservasItem && (
                <ButtonLink href={reservasItem.href} size="md" className="w-full" onClick={closeMenu}>
                  {reservasItem.label}
                </ButtonLink>
              )}
              <div className="grid grid-cols-2 gap-3 text-sm">
                <a
                  href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`}
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-cream-50/20 px-3 py-2.5 text-cream-50 transition-colors hover:bg-cream-50/10"
                >
                  <Icon name="phone" className="h-4 w-4" />
                  {labels.call}
                </a>
                <a
                  href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-cream-50/20 px-3 py-2.5 text-cream-50 transition-colors hover:bg-cream-50/10"
                >
                  <Icon name="chat" className="h-4 w-4" />
                  {labels.whatsapp}
                </a>
              </div>
              <LanguageSwitcher currentLocale={currentLocale} variant="footer" onNavigate={closeMenu} />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
