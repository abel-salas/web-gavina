import { getLocalizedData } from "@/app/lib/localization";
import LanguageSwitcher from "@/app/components/LanguageSwitcher";
import Link from "next/link";
import type { Route } from 'next';
import { getContactInfo } from "@/app/lib/contact-utils";
import HoursSection from "./HoursSection";
import SocialMedia from "./SocialMedia";
import { LogoText } from "./LogoText";
import { Container } from "./ui/Container";
import { Icon } from "./ui/Icon";

const EXTRA_LABELS: Record<string, { especialidades: string; terraza: string; arroces: string }> = {
  es: { especialidades: 'Especialidades', terraza: 'Terraza', arroces: 'Paellas y arroces' },
  en: { especialidades: 'Specialties', terraza: 'Terrace', arroces: 'Paellas & rice' },
  ca: { especialidades: 'Especialitats', terraza: 'Terrassa', arroces: 'Paelles i arrossos' },
  de: { especialidades: 'Spezialitäten', terraza: 'Terrasse', arroces: 'Paellas & Reis' },
  nl: { especialidades: 'Specialiteiten', terraza: 'Terras', arroces: 'Paella\'s & rijst' },
};

export default async function Footer({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const { dict, href } = getLocalizedData(locale);
  const contactInfo = getContactInfo();
  const labels = EXTRA_LABELS[locale] || EXTRA_LABELS.es;
  const year = new Date().getFullYear();
  const copyright = (dict.footer?.copyright || '© Restaurant Banys La Gavina. Todos los derechos reservados.')
    .replace(/©\s*\d{4}/, `© ${year}`);

  const linkClass = 'inline-block py-1 text-sm text-cream-100/75 transition-colors hover:text-cream-50';
  const headingClass = 'mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-cream-100/65';

  return (
    <footer className="bg-sea-950 text-cream-50">
      <Container className="py-14 md:py-20">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.85fr_0.85fr_1.15fr] lg:gap-12">
          {/* Logo y descripción */}
          <div>
            <Link
              href={href('/') as Route}
              className="inline-flex min-h-11 items-center text-cream-50 transition-colors hover:text-terracotta-300"
              aria-label="Restaurant Banys La Gavina"
            >
              <LogoText className="w-logo-header-desk" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream-100/70">
              {dict.footer?.description || 'Restaurant tradicional con auténtica cocina mediterránea.'}
            </p>
            <div className="mt-6">
              <SocialMedia theme="dark" iconSize="large" />
            </div>
          </div>

          {/* Restaurante */}
          <div>
            <h3 className={headingClass}>{dict.footer?.restaurant || 'Restaurante'}</h3>
            <ul className="space-y-3">
              <li>
                <Link href={href('/') as Route} className={linkClass}>{dict.nav.home}</Link>
              </li>
              <li>
                <Link href={href('/carta') as Route} className={linkClass}>{dict.nav.menu}</Link>
              </li>
              <li>
                <Link href={href('/arroces') as Route} className={linkClass}>{labels.arroces}</Link>
              </li>
              <li>
                <Link href={href('/especialidades') as Route} className={linkClass}>{labels.especialidades}</Link>
              </li>
              <li>
                <Link href={href('/terraza-vista-mar') as Route} className={linkClass}>{labels.terraza}</Link>
              </li>
              <li>
                <Link href={href('/historia') as Route} className={linkClass}>{dict.nav.history}</Link>
              </li>
            </ul>
          </div>

          {/* Servicios y legal */}
          <div>
            <h3 className={headingClass}>{dict.footer?.services || 'Servicios'}</h3>
            <ul className="space-y-3">
              <li>
                <Link href={href('/reservas') as Route} className={linkClass}>{dict.nav.reservas || 'Reservas'}</Link>
              </li>
              <li>
                <Link href={href('/celebraciones') as Route} className={linkClass}>{dict.nav.celebrations}</Link>
              </li>
              <li>
                <Link href={href('/contacto') as Route} className={linkClass}>{dict.nav.contacto || 'Contacto'}</Link>
              </li>
              <li className="pt-1">
                <Link href={href('/privacy') as Route} className="text-xs text-cream-100/70 transition-colors hover:text-cream-50">
                  {dict.footer?.privacy_policy || 'Política de Privacidad'}
                </Link>
              </li>
              <li>
                <Link href={href('/legal') as Route} className="text-xs text-cream-100/70 transition-colors hover:text-cream-50">
                  {dict.legal?.title || 'Aviso Legal'}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contacto y horarios */}
          <div>
            <h3 className={headingClass}>{dict.footer?.contact?.title || 'Contacto'}</h3>
            <div className="space-y-3 text-sm text-cream-100/75">
              <p className="flex items-start gap-3">
                <Icon name="place" className="mt-0.5 h-4 w-4 text-terracotta-300" />
                <span className="whitespace-pre-line">{contactInfo.address}</span>
              </p>
              <p className="flex items-center gap-3">
                <Icon name="phone" className="h-4 w-4 text-terracotta-300" />
                <a href={`tel:${contactInfo.phone.replace(/\s/g, '')}`} className="transition-colors hover:text-cream-50">
                  {contactInfo.phone}
                </a>
              </p>
              <p className="flex items-center gap-3">
                <Icon name="smartphone" className="h-4 w-4 text-terracotta-300" />
                <a href={`tel:${contactInfo.mobile.replace(/\s/g, '')}`} className="transition-colors hover:text-cream-50">
                  {contactInfo.mobile}
                </a>
              </p>
              <div className="flex items-start gap-3 pt-1">
                <Icon name="access_time" className="mt-0.5 h-4 w-4 text-terracotta-300" />
                <div className="flex-1">
                  <HoursSection locale={locale} showTitle isFooter className="" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Barra inferior */}
        <div className="mt-12 flex flex-col items-start justify-between gap-5 border-t border-cream-50/10 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-cream-100/70">{copyright}</p>
          <div className="flex flex-col items-start gap-2 sm:items-end">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cream-100/70">
              {dict.footer?.language_selector || 'Idioma'}
            </span>
            <LanguageSwitcher currentLocale={locale} variant="footer" />
          </div>
        </div>
      </Container>
    </footer>
  );
}
