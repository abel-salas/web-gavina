import Link from 'next/link';
import type { Route } from 'next';
import { SUPPORTED_LANGUAGES } from '@/app/lib/languages';
import { Container } from '@/app/components/ui/Container';
import { ButtonLink } from '@/app/components/ui/Button';

export default function NotFound() {
  return (
    <div className="flex min-h-[70svh] items-center justify-center bg-cream-50 py-20">
      <Container className="max-w-xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-terracotta-600">404</p>
        <h1 className="mt-3 font-display text-4xl text-sea-900 sm:text-5xl">Página no encontrada</h1>
        <p className="mt-3 text-sm leading-relaxed text-sea-700/80">
          Page not found · Pàgina no trobada · Seite nicht gefunden · Pagina niet gevonden
        </p>
        <div className="mt-8 flex justify-center">
          <ButtonLink href="/es">Volver al inicio</ButtonLink>
        </div>
        <div className="mt-8">
          <p className="text-xs uppercase tracking-[0.2em] text-sea-500">Idiomas</p>
          <div className="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-2">
            {SUPPORTED_LANGUAGES.map((lang) => (
              <Link
                key={lang.code}
                href={`/${lang.code}` as Route}
                className="text-sm text-sea-700 underline-offset-4 transition-colors hover:text-terracotta-600 hover:underline"
              >
                {lang.displayName}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
