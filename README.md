# Restaurant Banys La Gavina — Web

Web multilingüe (ES, CA, EN, DE, NL) del Restaurant Banys La Gavina en Calella (Barcelona), con contenido gestionado en Sanity.

## Stack

- **Next.js 16** (App Router, Turbopack, `proxy.ts`)
- **React 19.3**
- **Sanity 6** + `next-sanity` 13
- **Tailwind CSS 3.4** (migración a Tailwind 4 pendiente)
- **TypeScript 5.9**
- `lucide-react` para iconografía y `next/font` para tipografía autohospedada (Cormorant Garamond + Manrope)
- `@vercel/analytics` y `@vercel/speed-insights` (solo se cargan en Vercel)

## Requisitos

- Node.js **≥ 22.21 recomendado** (`next-sanity@13.6.1` lo declara; Sanity 6 requiere ≥ 22.12)
- npm

## Puesta en marcha

```bash
npm install
cp .env.example .env.local   # compete las credenciales de Sanity
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) (redirige a `/es`).

## Scripts

| Script | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm run start` | Servidor de producción |
| `npm run lint` | ESLint (flat config de `eslint-config-next@16`) |
| `npm run typecheck` | Comprobación de TypeScript |
| `npm run sanity` | Sanity Studio en local |
| `npm run sanity:build` / `sanity:deploy` | Build / deploy del Studio |

## Variables de entorno

Ver `.env.example`:

- `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`
- `SANITY_API_TOKEN` (escritura), `SANITY_WEBHOOK_SECRET` (revalidación)
- `NEXT_PUBLIC_BASE_URL` (URL pública para SEO/sitemap)

## Estructura

```
src/
├── app/
│   ├── [locale]/            # Rutas localizadas (layout raíz con <html lang>)
│   │   ├── page.tsx         # Home
│   │   ├── carta/           # Carta + modal de platos
│   │   ├── reservas/
│   │   ├── celebraciones/   # Página con slider
│   │   ├── contacto/
│   │   ├── historia/
│   │   ├── arroces/
│   │   ├── especialidades/
│   │   ├── terraza-vista-mar/
│   │   ├── legal/ y privacy/
│   │   └── not-found.tsx
│   ├── api/revalidate/      # Revalidación on-demand
│   ├── components/
│   │   ├── ui/              # Container, Section, SectionHeading, Button, PageHero, Modal, Icon
│   │   ├── sections/        # Secciones de la Home
│   │   ├── CelebrationsSlider.tsx
│   │   ├── Footer.tsx / Navbar / LanguageSwitcher...
│   ├── lib/                 # i18n, contacto, utilidades
│   └── translations/        # Diccionarios JSON (ES/CA/EN/DE/NL + páginas)
├── config/routes.ts         # Rutas públicas para sitemap/revalidación
├── proxy.ts                 # Redirecciones de locale
└── seo/                     # Metadata, config, JSON-LD y schema.org
sanity/
├── client.ts                # Cliente Sanity + sanityFetch con caché/tags/fallback
├── queries.ts               # Queries GROQ centralizadas
└── schemas/                 # Schemas del Studio (incluye Fusta)
public/
└── images/                  # Fotos locales + OG/Twitter images
docs/
├── 01-research.md           # Diagnóstico inicial
└── 02-plan.md               # Plan y registro de iteraciones
```

## Contenido y Sanity

- Los textos editoriales principales viven en Sanity (documentos por locale); los microtextos de UI están en `src/app/translations/*.json`.
- `sanityFetch()` añade caché con `revalidate: 300` y tags de Sanity; las páginas tienen fallbacks locales si Sanity falla.
- **Fusta**: `hoursContentFusta` y `menuItemFusta` están registrados en `sanity/schemas/index.ts` para su uso en Studio.
- Revalidación manual:

```bash
curl -H "x-revalidate-secret: $SANITY_WEBHOOK_SECRET" \
  "https://www.banyslagavina.cat/api/revalidate?pages=home,carta,celebraciones"
```

También acepta `?secret=...`. Si no se indica `pages`, revalida todas las rutas localizadas.

## SEO

- Sitemap dinámico en `src/app/sitemap.ts` (11 rutas × 5 idiomas, hreflang + `x-default`).
- Metadata centralizada en `src/seo/`; canonical/hreflang, Open Graph y Twitter con imágenes reales (`public/images/og-default.jpg`, `twitter-default.jpg`).
- JSON-LD de Restaurant/WebSite/FAQ en el layout; Menu/Event schema en Carta/Celebraciones.
- 404 estático común con enlaces a los 5 idiomas.

## Diseño

- Tokens y utilidades en `tailwind.config.js` + `src/app/globals.css` (paleta `cream/sea/terracotta/olive`).
- Fuentes autohospedadas con `next/font`; sin Google Fonts ni fuentes de iconos externas.
- Iconos SVG con `lucide-react` a través de `src/app/components/ui/Icon.tsx`.
- Componentes base reutilizables en `src/app/components/ui/`.
- Respeto a `prefers-reduced-motion`, foco visible, skip link, modales con focus trap y drawer móvil accesible.
