import { getLocalizedData } from "@/app/lib/localization";
import MobileNavbar from "./mobile-navbar";
import { NavLinks } from "./nav-links";
import Link from "next/link";
import type { Route } from 'next';
import { LogoText } from "@/app/components/LogoText";
import { Container } from "@/app/components/ui/Container";
import { ButtonLink } from "@/app/components/ui/Button";
import LanguageSwitcher from "@/app/components/LanguageSwitcher";

export default async function Navbar({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const { dict, href } = getLocalizedData(locale);

  const navItems = [
    { href: href('/'), label: dict.nav.home },
    { href: href('/carta'), label: dict.nav.menu },
    { href: href('/reservas'), label: dict.nav.reservas || 'Reservas' },
    { href: href('/celebraciones'), label: dict.nav.celebrations },
    { href: href('/contacto'), label: dict.nav.contacto || 'Contacto' },
    { href: href('/historia'), label: dict.nav.history },
  ];

  const reservasItem = navItems.find((item) => item.href === href('/reservas'));
  const desktopLinks = navItems.filter((item) => item.href !== href('/reservas'));

  return (
    <>
      {/* Desktop Navigation */}
      <header className="fixed inset-x-0 top-0 z-50 hidden h-20 border-b border-sea-900/10 bg-cream-50/90 text-sea-900 backdrop-blur-md md:block">
        <Container className="flex h-full items-center justify-between gap-6">
          <Link
            href={href('/') as Route}
            className="inline-flex min-h-11 shrink-0 items-center text-sea-900 transition-colors hover:text-terracotta-600"
            aria-label="Restaurant Banys La Gavina"
          >
            <LogoText className="w-logo-header-desk" />
          </Link>

          <NavLinks
            items={desktopLinks}
            className="flex items-center gap-6 lg:gap-8"
            linkClassName="text-sm font-medium tracking-wide text-sea-700 transition-colors hover:text-terracotta-600"
            activeClassName="text-terracotta-600"
          />

          <div className="flex items-center gap-4">
            <LanguageSwitcher currentLocale={locale} variant="header" />
            {reservasItem && (
              <ButtonLink href={reservasItem.href} size="sm">
                {reservasItem.label}
              </ButtonLink>
            )}
          </div>
        </Container>
      </header>

      {/* Mobile Navigation */}
      <MobileNavbar
        navItems={navItems}
        homeHref={href('/') as Route}
        currentLocale={locale}
      />
    </>
  );
}
