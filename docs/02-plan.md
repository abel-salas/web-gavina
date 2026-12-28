# Plan de trabajo — Web Banys La Gavina

**Versión:** v0.2 (decisiones cerradas 2026-12-28)  
**Basado en:** `docs/01-research.md`  
**Enfoque:** actualizar React/librerías, limpiar y refactorizar, rediseño moderno sin “tufo IA”, y repaso completo de todas las páginas de mobile a desktop, en iteraciones pequeñas y desplegables.

## Decisiones cerradas

- **Dirección visual:** estética mediterránea cálida y editorial (hueso/arena, azul marino, terracota, serif con carácter + sans legible). **Se mantiene el logo actual** como marca (usar el SVG oficial existente, sin redibujarlo).
- **Actualización:** primero Next 16 + React 19.3 + Sanity 6 + next-sanity 13; Tailwind 4 en una fase posterior y separada. TypeScript se mantiene en 5.9.x hasta que `eslint-config-next@16` soporte TS 7.
- **Fusta:** `hoursContentFusta.ts` y `menuItemFusta.ts` son correctos y **entran en el paquete actual**: se trackean, se registran en `sanity/schemas/index.ts` y se integran en la limpieza/tipado de schemas.
- **Formularios:** pendiente de confirmar con el usuario (ver §6). `ReservationForm.tsx` no se borra hasta que responda.
- **Alcance:** **repaso completo de todas las páginas y componentes**, de mobile a desktop, no solo Celebraciones.

## Estado de ejecución

### Iteración 1–2 (completada 2026-12-28)
- Entorno reinstalado limpio (`node_modules` + `package-lock.json`); `npm ls` solo muestra dos paquetes opcionales de `sharp` como extraneous (no bloquean).
- Dependencias actualizadas: Next `16.5.3`, React/React DOM `19.3.1`, Sanity `6.28.2`, `@sanity/*` 6.28.2 / CLI `8.45.1` / UI `4.4.17`, `@sanity/client` `8.18.0`, `next-sanity` `13.6.1`, `framer-motion` `15.0.3`, `@vercel/*` 2.x, TypeScript `5.9.3` (sin subir a 7 por peer de `eslint-config-next`).
- `middleware.ts` migrado a `proxy.ts`; `next.config.ts` limpio (sin bloque `eslint`, sin patrón WordPress http); scripts `dev`/`build` sin `--turbopack`.
- `eslint.config.mjs` migrado a flat config nativa de `eslint-config-next@16`; lint sin errores (solo warnings de `any`/no usados).
- `tsconfig.json` actualizado por Next 16 (`jsx: react-jsx`, include `.next/dev/types`).
- Fusta integrada: `hoursContentFusta.ts` y `menuItemFusta.ts` trackeados, registrados en `sanity/schemas/index.ts` y tipado `hoursContentFusta` con `Rule`.
- Limpieza: eliminados `contentQueries.ts.old`, `PROJECT_COMPLETION_REPORT.md`, SVGs de plantilla (`next`, `vercel`, `globe`, `window`, `file`), `dist/`, `scripts/utils` y `scripts/README.md`.
- Fixes de lint React 19: `LanguageModal` y `useLanguageSelectorPopup` sin `setState` síncrono en efecto; home sin fetch/imports muertos de `imageSlider`.
- Verificado: `npm run typecheck`, `npm run lint` (0 errores), `npm run build` (62 páginas generadas) y smoke test HTTP 200 en rutas clave ES/EN.
- **Aviso de entorno:** Node local `22.18.0`; `next-sanity@13.6.1` declara `node >=22.21` (warning EBADENGINE, el build funciona). Subir Node local/Vercel a ≥22.21 antes de producción.
- **Pendiente inmediato:** Fase 2 (duplicados/refactor) + Fase 3 (SEO/i18n); confirmar decisión de formularios (§6).

### Iteración 3 — Fase 2 + Fase 3 (completada 2026-12-28)
- **Limpieza/duplicados**: eliminados los dos `HomeContent` duplicados, `GallerySection`, `ImageSliderSection`, `ReservationForm`, `htmlLangUpdater`, `homeContentNew`, `contentQueries.ts`, `siteQueries.ts` y `ssl-config.ts`; unificadas todas las queries en `sanity/queries.ts` y el acceso a datos en `sanityFetch()` con tags y `revalidate` (300s). `HoursSection` deduplica fetch por petición con `React.cache`.
- **Formularios**: confirmados como eliminados por el usuario; borrados `ReservationForm.tsx`, campos `contactForm`/`reservas.formulario` de interfaces, queries, schemas y JSON.
- **Fusta**: ya integrada en Iteración 1–2; sin cambios adicionales.
- **Revalidación**: `/api/revalidate` reescrito con secreto obligatorio (header `x-revalidate-secret` o query), lista de rutas desde `src/config/routes.ts`, sin logs ni rutas hardcodeadas.
- **Idiomas/SEO**:
  - `<html lang>` ahora se renderiza en servidor por locale (`[locale]/layout.tsx` como layout raíz, eliminado `app/layout.tsx`). Verificado `lang="en"`/`lang="de"` en HTML inicial.
  - `src/proxy.ts` (movido a `src/` para que Next 16 lo detecte) redirige `/` y rutas sin locale; añade cabecera `x-pathname` para el 404 localizado.
  - `src/app/sitemap.ts` dinámico: 55 URLs (11 rutas × 5 idiomas) con `x-default` y alternates; eliminado `public/sitemap.xml` estático.
  - Imágenes OG/Twitter reales `public/images/og-default.jpg` y `twitter-default.jpg` (1200×630) generadas desde fotos reales; `SEO_CONFIG.images` corregido (`logo.svg`, fotos existentes).
  - `x-default` añadido a `alternates.languages` en metadata y sitemap.
  - JSON-LD corregido: horario real `Th-Su 11:00-18:00`, sin `aggregateRating` inventado, `sameAs` solo Instagram/Facebook, `hasMenu`, sin `SearchAction` inexistente; FAQ actualizada a horario real en 5 idiomas; schema de menú generado con platos reales de Sanity; event schema localizado y con URL por idioma.
  - Home con `<h1>` semántico (logo + texto accesible) y `titleSeo` de About deja de ser `<h1>`; `aria-label` en logos de nav.
  - `especialidades` se carga en servidor (con fallback a ES) y se renderiza en el HTML inicial sin spinner; `arroces` con import seguro; corregido número de WhatsApp erróneo (`34972769012` → número real de `CONTACT_INFO`) y CTA de terraza `/contact` → `/contacto`.
  - Hardcodes en español movidos a diccionarios (`common.unavailable`, `menu.updating/unnamed/askPrice`, `contact.directTitle/directSubtitle`, `history.timelineTitle`, `footer.restaurant/services`), copyright con año dinámico, modal de idioma y WhatsApp localizados, 404 localizado en servidor para los 5 idiomas.
  - `privacy` y `legal` usan `generatePageMetadata` (canonical, hreflang, x-default, OG).
- **Verificado**: `typecheck` OK, `lint` 0 errores (3 warnings de `any` en `hoursContent.ts`), `build` OK (62 rutas), smoke test HTTP: `/`→307 `/es`, `/carta`→307 `/es/carta`, `/en` 200 con `lang="en"`, sitemap 55 URLs, OG images 200, 404 localizado 404 en 5 idiomas.
- **Nota**: al reestructurar el layout raíz Next 16 exige `src/proxy.ts` dentro de `src/` (no en la raíz del repo).

### Iteración 4 — Fase 4 + 5.1 + 5.3 (completada 2026-12-28)
- **Sistema de diseño mediterráneo/editorial**:
  - Tokens en `tailwind.config.js` + `globals.css`: paleta `cream/sea/terracotta/olive`, tipografías `font-display` (Cormorant Garamond) + `font-sans` (Manrope), radios/sombras, `container-page`, foco visible global, selección, `prefers-reduced-motion` global y `overflow-x: clip`.
  - Fuentes autohospedadas con `next/font` (Cormorant Garamond + Manrope); eliminadas Geist, las 5 fuentes script de Google, el `@import` bloqueante y las clases CSS duplicadas. Las antiguas clases `font-parisienne`/script quedan mapeadas a la serif editorial hasta el rediseño página a página.
  - **Material Icons webfont eliminada** del layout y sustituida en todos los usos (43) por el componente `Icon` basado en `lucide-react` (tree-shakeable), incluyendo iconos dinámicos de Sanity.
  - Componentes base en `src/app/components/ui/`: `Icon`, `Container`, `Section`, `SectionHeading`, `Button`/`ButtonLink`, `PageHero`, `Modal` accesible.
  - Hooks de diálogo mejorados (`useFocusTrap`, `useBodyScrollLock`, `useCloseOnEscape`) con focus trap, Escape, devolución de foco y scroll lock sin saltos de scrollbar.
- **Shell global**:
  - `LogoText` pasa a `currentColor` y a componente servidor (sin SVG de relleno blanco fijo).
  - Header desktop nuevo: fondo crema translúcido, logo, enlaces con estado activo (`aria-current` vía `NavLinks` client), selector de idioma compacto y CTA de reservas.
  - Header + drawer móvil nuevos: botón hamburguesa 44px accesible, drawer `100dvh`, focus trap, cierre por Escape/backdrop/enlace, enlaces grandes, CTA reservas, llamada/WhatsApp y selector de idioma.
  - Footer nuevo (dark sea, columnas responsivas, iconos SVG, LanguageSwitcher sin emojis de bandera, copyright con año dinámico, `HoursSection` con nueva paleta).
  - `LanguageSwitcher` sin banderas emoji/catalan.png, variantes header/footer/modal; `LanguageModal` usa el `Modal` accesible y navega con router.
  - `ContactSection` pasa a server component sin animaciones infinitas, CTA limpio.
  - Skip link al contenido principal localizado.
- **Celebraciones (piloto mobile-first)**:
  - Hero reconstruido con `PageHero`: altura `72svh` móvil, título/subtítulo/descripción dentro del hero (corregido el contenido desplazado), fallback con imagen real si no hay slider.
  - Slider reescrito: `showOnMobile`, `autoplaySpeed`, pausa en hover/focus, swipe táctil, respeto a `prefers-reduced-motion`, controles 44px, labels localizados, `sizes="100vw"`, calidad 82.
  - Secciones Tipos, Espacios, **Servicios incluidos (ahora sí se renderiza)**, Por qué elegirnos y destacados con layouts editoriales 1 columna móvil (sin rejillas apretadas ni `p-8`/`mb-16` excesivos), iconos SVG, paleta de marca.
  - CTA final único: si hay `contactCta` se muestra y no se duplica `ContactSection`; botones con `ButtonLink` y locale.
- **Verificado**: `typecheck` OK, `lint` 0 errores (3 warnings `any` en `hoursContent.ts`), `build` OK (62 rutas, SSG restaurado), smoke test 200 en todas las páginas ES/EN, 404 404, `<html lang>` correcto, sin enlaces a Google Fonts/Material Icons en HTML.
- **Nota 404**: para mantener SSG, el 404 es un server component estático común (mensaje multilingüe + enlaces por idioma); usar `headers()` en `not-found` o cliente en el boundary hacía caer todo el sitio a render dinámico.

### Iteración 5 — Fase 5.2 y resto de Fase 5 (completada 2026-12-28)
- **Home rediseñada**: hero a pantalla completa sin partículas/animaciones infinitas, logo actual en blanco, subtítulo/descripción y doble CTA (Carta + Reservas); sección Sobre nosotros editorial con imagen + features y enlace a Historia; destacados en scroll horizontal con snap en móvil y grid en desktop; ubicación con dirección/teléfono y CTA “Cómo llegar” a Google Maps; CTA final.
- **Carta**: hero con `PageHero`, categorías en tarjetas ligeras, platos con botón accesible para abrir foto (en vez de `div onClick`), modal compartido accesible, alérgenos como chips con etiqueta accesible y leyenda en grid visible (sin scroll horizontal), sin imagen duplicada al final.
- **Reservas**: hero, tarjetas de teléfono y WhatsApp con CTA visible también en desktop (antes el botón se ocultaba con `md:hidden`), ventajas, horarios/música en tarjetas limpias y CTA final. `WhatsAppReservation` pasa a server component sin animación.
- **Contacto**: hero con badge, panel de reserva + tarjeta de contacto/directorios/horarios/redes, sección de celebraciones y CTA final; eliminada la tarjeta duplicada hardcodeada.
- **Historia**: timeline responsive real (línea a la izquierda en móvil y alterna en desktop, ya no dos columnas apretadas), secciones editoriales con imágenes alternadas y `sizes`, herencia en grid 1/2/4 y CTA final.
- **Arroces**: pasa a server component (recibe locale), hero, platos numerados sin emojis, tradición con imagen, experiencia con stats y CTA con WhatsApp correcto.
- **Especialidades**: sin carga en cliente ni spinner, hero, categorías y tarjetas con `sizes`; recomendado con diccionario.
- **Terraza**: hero con CTAs correctas, vista panorámica, galería, ambiente, ubicación con iconos SVG (sin emojis) y CTA final (enlaces a `/carta` y `/reservas`).
- **Legal y Privacidad**: páginas rediseñadas con el sistema, sin emojis ni cajas `shadow-lg`; contenido estructurado y enlaces internos con `next/link`.
- **Limpieza**: eliminado `framer-motion` y `AnimatedSection` (ya no se usa en ningún sitio); eliminados `<main>` anidados en páginas (el layout ya envuelve con `<main id="main-content">`); corregidas tarjetas/fallbacks con estilos heredados.
- **Verificado**: `typecheck` OK, `lint` 0 errores y 0 warnings, `build` OK (62 rutas, SSG mantenido), smoke test 200 en todas las páginas ES/EN, 404 operativo, dev server revisado sin errores de runtime.

### Iteración 6 — Fase 6 + Fase 7 (completada 2026-12-28)
- **Auditoría Lighthouse (mobile, local)**
  - Home `/es`: Performance **91**, Accessibility **100**, Best Practices **100**, SEO **100** (LCP 3.5 s, CLS 0).
  - Celebraciones `/es/celebraciones`: Performance **92**, Accessibility **100**, Best Practices **100**, SEO **100** (LCP 3.4 s, CLS 0).
  - Corregido: contraste del footer (`text-cream-100/40` → `/70`), botón primario a `terracotta-600` (contraste 5.66:1), `fetchPriority="high"` en slider/PageHero, `deviceSizes` con 360/420 para reducir imágenes en móvil, analytics solo cuando `VERCEL=1` (elimina 404 en local), cabeceras de seguridad (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `poweredByHeader: false`), `qualities` de Next con 78/82.
- **QA estática automatizada** en 12 rutas ES/EN: 0 problemas de H1 único, `<main>` único, `lang`, `alt` en imágenes, enlaces/botones sin nombre accesible, `target="_blank"` sin `rel=noopener`, description/canonical/OG image.
- **Mejoras de accesibilidad**: iconos con `role="img"` cuando tienen `aria-label`, áreas táctiles ≥44px en selector de idioma, redes sociales, dots del slider y logos; drawer con fallback `h-screen`/`100dvh`; `ariaLabel` localizado en slider.
- **Documentación**: `README.md` reescrito con stack, requisitos, scripts, variables de entorno, estructura, Sanity/Fusta, revalidación, SEO y diseño. Plan y research actualizados.
- **Pendiente para deploy**: subir Node/Vercel a ≥22.21, revisar en preview real y completar traducciones de `especialidades` en EN/CA/DE/NL (actualmente fallback a ES).

> Regla de oro: cada iteración debe dejar el proyecto compilando, con preview revisable y sin romper URLs, SEO ni contenido de Sanity. Nada de “big bang”.

---

## 1. Objetivos

1. **Dependencias al día y sanas**: React 19.3.x, Next 16.x, Sanity 6.x, next-sanity 13.x, Tailwind 4.x (en fase aparte), `node_modules` limpio, lint y build funcionando.
2. **Código limpio y entendible**: una sola fuente de verdad para home, queries, schemas, idiomas y componentes UI; sin duplicados ni código muerto.
3. **SEO y contenido correctos**: OG images reales, sitemap dinámico completo, `lang` en servidor, H1 correcto, JSON-LD coherente, traducciones completas y sin hardcodes en español.
4. **Diseño con identidad**: sistema visual coherente (tokens, tipografía, iconos, spacing, componentes) que se sienta de restaurante mediterráneo real, no de plantilla generada.
5. **Mobile-first de verdad**: revisión y corrección de todas las páginas en 320/360/375/390/768/1024/1440, con Celebraciones como caso prioritario.
6. **Accesibilidad y rendimiento**: navegación por teclado, foco visible, modales accesibles, carga de fuentes/iconos optimizada, animaciones con `prefers-reduced-motion`, buenas métricas Core Web Vitals.

---

## 2. Principios de ejecución

- **Iteraciones pequeñas**: una rama/PR por fase o subfase, con preview de Vercel y checklist de aceptación.
- **Mobile-first**: se diseña/valida primero a 360–390px y se escala a tablet/desktop; no al revés.
- **Preservar marca y contenido**: las fotos reales, textos, teléfonos, WhatsApp y contenido de Sanity se conservan; los cambios de contenido se proponen, no se inventan.
- **Menos es más**: quitar efectos decorativos y patrones genéricos antes de añadir nuevos.
- **Medir antes/después**: capturas y Lighthouse/Web Vitals baseline antes de tocar diseño.
- **Sin sobreingeniería**: no hace falta meter una librería de UI pesada ni i18n framework si con una capa propia tipada y `next/font` resolvemos; evaluar solo si aporta.

---

## 3. Roadmap por fases

### Fase 0 — Baseline, higiene y entorno

**Objetivo:** partir de un entorno sano y tener referencias visuales/métricas.

- [ ] Hacer capturas baseline de todas las páginas (ES + al menos una página en otro idioma) en 360×640, 390×844, 768×1024, 1280×800, 1440×900.
- [ ] Guardar Lighthouse baseline (mobile + desktop) de Home, Carta, Celebraciones, Reservas, Contacto, Historia.
- [ ] Arreglar `node_modules` (reinstalación limpia) y verificar `npm ls --depth=0`, `npx tsc --noEmit`, `npm run lint`, `npm run build`.
- [ ] Crear scripts de QA: `typecheck`, `lint`, `build`; valorar `format`/Prettier si se quiere consistencia.
- [ ] Auditar qué está realmente en uso en `public/` y en el código (HomeContent duplicado, schemas, `hoursContentFusta`/`menuItemFusta`).
- [ ] Decidir con el cliente/usuario las preguntas abiertas del research (dirección visual, alcance de majors, Fusta, formularios, traducciones, prioridad).
- [ ] Limpiar archivos obvios no usados (`.old`, SVGs de plantilla, `PROJECT_COMPLETION_REPORT.md`, `dist/` local, scripts heredados) y actualizar `README.md` con instrucciones reales.
- [ ] Añadir `docs/` al repo y vincular research/plan desde el README.

**Aceptación:** entorno reinstalado, build y lint en verde (o con errores documentados), baseline visual/métricas guardado, decisiones clave cerradas.

---

### Fase 1 — Actualización de dependencias

**Objetivo:** subir versiones de forma controlada con verificación en cada paso.

#### 1A. Base React + Next (mínimos y majors acoplados)
- [ ] Reinstalar lockfile sano; alinear `react`/`react-dom` a 19.3.1, `@types/react`/`dom` a 19.3.x.
- [ ] `next` 16.5.3 + `eslint-config-next` 16.5.3 + `eslint` compatible (9 o 10 según configuración).
- [ ] Migrar `middleware.ts` → `proxy.ts` (Next 16) y revisar matcher/redirects `/` → `/es`.
- [ ] Revisar `next.config.ts`: quitar bloque `eslint` si ya no aplica, revisar `typedRoutes`, `images.remotePatterns` (quitar WordPress http), añadir cabeceras de seguridad básicas si procede.
- [ ] Revisar `tsconfig.json` y `next-env.d.ts` tras Next 16; `typescript` se mantiene en 5.9.x por peer de `eslint-config-next`.

#### 1B. Sanity
- [ ] Subir en lockstep: `sanity` 6.28.2, `@sanity/cli` 8.45.1, `@sanity/vision`/`schema`/`types` 6.28.2, `@sanity/ui` 4.4.17, `styled-components` 6.7.0, `@sanity/client` 8.18.0, `next-sanity` 13.6.1.
- [ ] Verificar que `sanity.config.ts` y schemas cargan en Studio (`npm run sanity` / build de Studio).
- [ ] Confirmar que las queries GROQ siguen devolviendo lo mismo (probar home, carta, celebraciones, reservas, contacto, horas).

#### 1C. Resto de librerías
- [ ] `framer-motion` 15 (o decidir sustituir por `motion` / reducir uso en Fase 4).
- [ ] `@vercel/analytics` 2.x, `@vercel/speed-insights` 2.x.
- [ ] `@types/node` 22.x acorde al runtime; `autoprefixer`/`postcss` según Tailwind.
- [ ] Revisar `eslint.config.mjs` (flat config) con reglas útiles y sin ruido.

#### 1D. Tailwind 4 (fase separada)
- [ ] Instalar `tailwindcss@4` + `@tailwindcss/postcss`, migrar `globals.css` (`@import "tailwindcss";` y `@theme`), retirar `tailwind.config.js` o adaptarlo.
- [ ] Revisar clases afectadas y comparar visualmente todas las páginas (especialmente sombras, colores, opacidades, `container`).
- [ ] Alternativa: posponer Tailwind 4 hasta después del rediseño si complica la QA; pero dejarlo planificado.

**Aceptación por subfase:** `npm ls` sin errores, typecheck/lint/build OK, preview de Vercel revisada en las 5 páginas clave y en al menos 2 idiomas, sin errores en consola del navegador.

---

### Fase 2 — Refactor y limpieza de arquitectura

**Objetivo:** una base mantenible antes de rediseñar.

#### 2.1 Fuente de verdad y eliminación de duplicados
- [ ] Eliminar `src/app/[locale]/HomeContent.tsx` (copia de carta) y `src/app/[locale]/components/HomeContent.tsx` o consolidar en una única home.
- [ ] Decidir `homeContent` vs `homeContentNew` en Sanity según lo que use producción; archivar/eliminar el otro (sin borrar documentos del dataset).
- [ ] Unificar `sanity/queries.ts` y `src/app/lib/sanity/contentQueries.ts` en una sola capa; borrar `.old`.
- [ ] Integrar `hoursContentFusta.ts` / `menuItemFusta.ts` en el paquete actual: trackear, registrar en `sanity/schemas/index.ts`, tipar (`Rule` en vez de `any`) y revisar previews/iconos.
- [ ] Eliminar `ReservationForm.tsx` y código/schema de formularios **solo si el usuario confirma** que no se usan (pendiente §6).
- [ ] Eliminar/decidir `GallerySection`, `ImageSliderSection`, `getLocalizedDataWithSanity`, `iconOnly`, código comentado, imports y variables sin usar.
- [ ] Revisar `HoursSection` con `iconOnly`/`isFooter` y simplificar API.

#### 2.2 Capa de datos y CMS
- [ ] Crear `src/lib/sanity/` (o `src/sanity/`) con cliente único, queries tipadas y helper `fetchSanity<T>()` con fallback y logging controlado.
- [ ] Definir estrategia de caché/ISR: `revalidate` por página o tags (`revalidateTag`) y actualizar `api/revalidate` (secreto en header, paths reales, sin logs con emojis, o webhook Sanity).
- [ ] Centralizar locales y configuración del sitio en un único módulo (`src/config/site.ts` o similar) y hacer que middleware/proxy, SEO, sitemap y selector de idioma lean de ahí.
- [ ] Unificar el modelo de contenido: decidir qué vive en Sanity y qué en JSON (ideal: todo el contenido editorial en Sanity; JSON solo para microcopy/UI si se mantiene). Tipar diccionarios.
- [ ] `HoursSection`: evitar fetch duplicado por render; pasar datos desde layout/página o cachear.
- [ ] Revisar `ssl-config.ts` y sacar el import lateral del cliente Sanity.

#### 2.3 Server vs Client Components
- [ ] Pasar a server components las secciones que solo pintan contenido: `LogoText` (SVG estático), `ContactSection` (si se quita framer o se aísla), `AboutSection`, `LocationSection`, `MenuHighlightSection` (isla cliente mínima si hace falta hover/animación) y páginas enteras (`ArrocesContent`, `SpecialtiesContent`).
- [ ] Dejar `'use client'` solo donde haya estado/efectos/handlers: navbar mobile, modales, sliders, selector de idioma, formularios si vuelven.
- [ ] Revisar `AnimatedSection`: que no oculte contenido sin JS y respete `prefers-reduced-motion`; valorar sustituir `framer-motion` por CSS transitions/IntersectionObserver ligero.

**Aceptación:** sin archivos duplicados/muertos, una sola capa de datos, `tsc` estricto y lint sin warnings relevantes, bundle JS cliente reducido respecto a baseline.

---

### Fase 3 — SEO, i18n y contenido

**Objetivo:** corregir lo que afecta a Google y a la experiencia en los 5 idiomas.

- [ ] Crear imágenes OG/Twitter reales (1200×630) en `public/images/` (usando fotografía real del restaurante) y actualizar `SEO_CONFIG.images`; comprobar que las URLs responden 200.
- [ ] Sustituir `public/sitemap.xml` estático por `src/app/sitemap.ts` dinámico con todas las rutas × idiomas (incluida `/especialidades`), `lastModified` realista y hreflang; eliminar el estático.
- [ ] Revisar `robots.ts` y `metadata` raíz: canonical, `x-default`, `og:locale` correcto por idioma.
- [ ] Resolver `<html lang>` en servidor (reestructurar layouts o pasar el locale al layout raíz) y eliminar `HtmlLangUpdater`.
- [ ] Home: `<h1>` real/visible; `titleSeo` de About deja de ser `<h1>`.
- [ ] Unificar generación de JSON-LD: Restaurant/WebSite una sola vez, FAQ, Menu, Event; horarios y dirección reales (Calella de Palafrugell), revisar `aggregateRating` (solo si hay fuente real), validar con Rich Results Test.
- [ ] Revisar redirects (`/menu`, `/contact`, `/history`) y trailing slash; asegurar que no haya cadenas de redirects y que las URLs del sitemap coincidan con canonical.
- [ ] Completar/decidir traducciones de `especialidades` en los 5 idiomas (mientras tanto, si falta, fallback explícito y sin spinner cliente).
- [ ] Eliminar hardcodes en español de componentes visibles en todos los idiomas (Footer, ContactContent, Celebraciones, Historia, Carta, LanguageModal, WhatsAppReservation, fallbacks de error) y moverlos a diccionario/Sanity.
- [ ] `Arroces`: carga en servidor con fallback seguro (sin import dinámico sin try/catch).
- [ ] Fallbacks de “contenido no disponible” con diseño real y traducidos.
- [ ] Revisar `not-found.tsx`, `legal` y `privacy` (estructura, estilos, metadata).

**Aceptación:** Rich Results Test sin errores, sitemap con todas las rutas y 200, `lang` correcto en HTML inicial para cada idioma, sin textos en español en páginas EN/CA/DE/NL (salvo nombres propios).

---

### Fase 4 — Sistema de diseño y toque de modernidad

**Objetivo:** definir la nueva piel y los componentes base antes de reconstruir páginas.

> Depende de la decisión de dirección visual (pregunta abierta #1).

#### 4.1 Fundamentos
- [ ] Definir paleta y tokens (CSS variables + Tailwind): fondo hueso/arena, tinta/azul marino, acento terracota o azul mediterráneo, grises cálidos, estados; evitar azul/cian/índigo genéricos y colores saturados de plantilla.
- [ ] Tipografía: elegir 1 titular con carácter (serif editorial) + 1 sans legible para cuerpo; cargar con `next/font` (self-hosted) y eliminar las 5 fuentes script de Google, `@import` y Geist si no se usa. Mantener como máximo 1 script para el logo/marca si hace falta.
- [ ] Logo: mantener el logo actual; usar el SVG oficial existente (`public/logo.svg` u origen válido) en vez del SVG de paths extraído, revisando contraste sobre fondos claros/oscuros.
- [ ] Iconografía: eliminar Material Icons webfont; usar SVG inline/set ligero propio o Lucide, con tamaño y stroke consistentes.
- [ ] Spacing/escala tipográfica: tokens para secciones (`py-16 md:py-24` etc.), contenedor único (`max-w-6xl/7xl` + padding móvil `px-5`), radios y sombras discretas.
- [ ] Movimiento: guía breve (duración, easing, solo entrada sutil, sin animaciones infinitas decorativas); respetar `prefers-reduced-motion`; quitar partículas/emojis girando.
- [ ] Fotografía: dirección de arte (recortes consistentes, overlays suaves, foco en producto y terraza/mar, pies de foto cuando aporte); `sizes` correcto en todas las `fill`, `quality` 75–82, priorizar solo el hero.

#### 4.2 Componentes UI base
- [ ] `Container`, `Section`, `SectionHeading` (eyebrow + título + intro, alineación consistente).
- [ ] `Button`/`ButtonLink` (primario, secundario, fantasma; tamaños; `focus-visible`; nunca píldora por defecto sin criterio).
- [ ] `Card`/`FeatureItem` (borde sutil o fondo plano, sin `shadow-2xl` genérico).
- [ ] `PageHero` reutilizable (imagen, overlay, título, intro, CTA) responsive con altura `min-h`/`aspect` mobile-first.
- [ ] `Modal`/`Drawer` accesible compartido (portal, focus trap, Escape, `aria-modal`, scroll lock robusto, devolver foco).
- [ ] `Header`/`Nav` (desktop + mobile drawer con `aria-current`, selector de idioma accesible) y `Footer` rediseñados.
- [ ] `LanguageSwitcher` sin emojis de bandera (nombres de idioma o SVG propios).
- [ ] `Accordion`/`Details` si se usa en carta/FAQ.

**Aceptación:** página piloto (p. ej. Home o Celebraciones) reconstruida con el sistema, revisada en 360/768/1440, sin colores/efectos heredados; componentes documentados brevemente en `docs/`.

---

### Fase 5 — Reconstrucción página a página (mobile → desktop)

**Alcance: repaso y reconstrucción de TODAS las páginas** (no solo Celebraciones), en el orden propuesto. Cada página se revisa primero en móvil (320–390px) y luego tablet/desktop, con capturas antes/después.

#### 5.1 Shell global (Header, Footer, LanguageModal, 404, skip link)
- [ ] Header fijo con altura consistente y `main` con offset correcto; estado activo; CTA “Reservar” visible en desktop y dentro del menú móvil.
- [ ] Drawer móvil full-height/width adecuado (no 320px fijos), focus trap, cierre al navegar (incluido router de Next), scroll lock sin saltos iOS, selector de idioma.
- [ ] Footer: jerarquía clara, columnas que colapsan bien en móvil, sin títulos hardcodeados, horarios sin fetch duplicado, selector de idioma claro, año dinámico.
- [ ] `LanguageModal`: accesible, traducido, sin `window.location.href` con timeout (usar `router.replace`/`Link` o navegación directa limpia).
- [ ] Skip link + `:focus-visible` global.

#### 5.2 Home
- [ ] Hero mobile-first (altura `svh`/`min-h`, logo/título legibles, CTA táctil, sin partículas ni indicador que choque con contenido).
- [ ] About/Historia: layout editorial (imagen + texto + features), menos tarjetas, `sizes`.
- [ ] Especialidades destacadas: en móvil carrusel horizontal o lista editorial en vez de 4 tarjetas altas apiladas; imágenes optimizadas.
- [ ] Ubicación: mapa/CTA cómo llegar, textos con jerarquía; eliminar párrafos `text-xl` redundantes.
- [ ] Cierre/Contacto: un único CTA claro (reservar/llamar/WhatsApp), sin píldora gradiente.

#### 5.3 Celebraciones (prioridad alta)
- [ ] Reescribir hero: altura adaptable (`min-h-[70svh] md:min-h-[80vh]` o similar), overlay legible, badge/título/subtítulo/descripción bien jerarquizados (mover subtítulo/descripción al hero o a intro propia), sin choque con slider/scroll.
- [ ] Corregir `font-parisine` → sistema tipográfico nuevo.
- [ ] Renderizar `servicesSection` si se confirma; si no, limpiar interfaz/schema.
- [ ] Rediseño de tipos de celebración, espacios/capacidades y “por qué elegirnos” con layout editorial mobile-first (1 columna limpia, tarjetas ligeras, sin `p-8` desmedido, iconos SVG, sin colores hardcodeados inconsistentes).
- [ ] Destacados: carrusel/lista en móvil en vez de 2 columnas apretadas.
- [ ] CTA único final (fusionar `contactCta` + `ContactSection` o diferenciarlos claramente); usar `next/link` con locale.
- [ ] Slider: respetar `showOnMobile`, `autoplaySpeed`, pausa en hover/focus/interacción, swipe táctil, accesibilidad (controles ≥44px, `aria-label`, no autoplay agresivo) y `sizes="100vw"`.
- [ ] Revisar contenido de Sanity en los 5 idiomas (longitudes de títulos/features que rompan layout).

#### 5.4 Carta
- [ ] `h1` responsive; cabecera más compacta.
- [ ] Categorías navegables (anclas/tabs) en móvil; items con jerarquía nombre/precio/descripción/alérgenos sin desbordes.
- [ ] Alérgenos: leyenda clara (no solo iconos), accesible (texto visible o tooltip/ficha), colores con contraste.
- [ ] Modal de imagen accesible (componente Modal compartido), sin `div onClick`, botón cerrar con aria-label, scroll interno, imagen `sizes`.
- [ ] Mover imagen de carta/descripción a una composición con sentido; quitar `priority` de imagen no-hero.

#### 5.5 Reservas
- [ ] Hero responsive; tarjetas de teléfono/WhatsApp equilibradas (ambas con CTA visible en móvil y desktop, sin `md:hidden` que deja cojo desktop).
- [ ] Bloque de horarios/eventos musicales más limpio, sin doble `HoursSection` redundante si se puede integrar; revisar `WhatsAppReservation` (link real `<a>` en vez de `window.open`).
- [ ] CTA final con botón teléfono + carta; accesible.

#### 5.6 Contacto
- [ ] Quitar texto hardcodeado “Reservas por telefono y WhatsApp”; unificar con contenido Sanity/diccionario.
- [ ] Rediseño de bloques (contacto, celebraciones, CTA final) sin gradientes; mapa/“cómo llegar” si aplica.
- [ ] Revisar si se recupera formulario o se limpia del schema/interfaz.

#### 5.7 Historia
- [ ] Timeline responsive real: en móvil línea vertical a la izquierda y tarjetas a ancho completo (nada de 2 columnas con `w-1/2`).
- [ ] Composición editorial de imágenes/textos, `sizes`, sin tarjetas `shadow-md` repetidas.
- [ ] Heritage en grid 1/2/4 columnas, iconos SVG; CTA final.

#### 5.8 Arroces
- [ ] Pasar a server component / contenido en HTML; hero y secciones responsive; stats legibles; CTAs correctos; `sizes`.

#### 5.9 Especialidades
- [ ] Cargar datos en servidor (o Sanity) en vez de `useEffect` + spinner; completar traducciones o fallback definido; responsive de categorías e imágenes.

#### 5.10 Terraza
- [ ] Corregir CTA `/${locale}/contact` → `/${locale}/contacto` (o `/reservas`); hero responsive; quitar gradientes; imágenes con `sizes`.

#### 5.11 Legal, privacidad, 404
- [ ] Estilo consistente con el sistema, legibilidad móvil, metadata correcta.

**Aceptación por página:** sin overflow horizontal en 320px, textos legibles, CTA táctiles ≥44px, imágenes correctas, teclado operable, sin errores consola, capturas antes/después.

---

### Fase 6 — Accesibilidad, rendimiento y QA transversal

- [ ] Auditoría axe/Lighthouse en todas las páginas (mobile + desktop); corregir contrastes, labels, landmarks, headings jerárquicos (un solo H1 por página).
- [ ] Navegación completa por teclado (header, drawer, sliders, modales, carta, selector idioma) y foco visible.
- [ ] Revisar `prefers-reduced-motion` en todas las animaciones.
- [ ] Revisar Core Web Vitals y peso de JS por página; eliminar dependencias/polifills innecesarios.
- [ ] QA cross-browser: iOS Safari (incluido `svh`/scroll lock), Chrome Android, Safari desktop, Chrome/Firefox desktop.
- [ ] Revisar imágenes locales: tamaños, formatos (AVIF/WebP vía Next), `sizes`, `alt` reales.
- [ ] Revisar enlaces internos/externos, `tel:`, `wa.me`, redes sociales, links legales.
- [ ] Revisar analítica (Vercel Analytics/Speed Insights, GA si aplica) tras cambios.
- [ ] Comprobar redirecciones 301, sitemap en Search Console, robots, canonical/hreflang.

**Aceptación:** sin issues críticos de axe, Lighthouse mobile ≥90 en Performance/SEO/Best Practices/Accessibility en páginas clave (objetivo, no bloqueo si hay fotos pesadas), flujo principal móvil probado en dispositivos reales o emulador.

---

### Fase 7 — Cierre, documentación y despliegue

- [ ] Actualizar `README.md` (stack, scripts, variables de entorno, estructura, cómo editar contenido en Sanity).
- [ ] Documentar decisiones de diseño y componentes en `docs/`.
- [ ] Revisar `docs/01-research.md` y este plan: marcar completado y añadir aprendizajes.
- [ ] PR final a `main` con preview de Vercel validada; checklist de regresión SEO/contenido.
- [ ] Post-deploy: comprobar producción (`/es`, un idioma más, sitemap, OG debugger, Search Console, analítica).
- [ ] Plan de seguimiento (mejoras futuras: Sanity 7 cuando se suba Node, traducciones que falten, etc.).

---

## 4. Orden recomendado de las primeras iteraciones

1. **Iteración 1 (Fase 0):** entorno sano + baseline + limpieza segura + trackear/registrar Fusta.
2. **Iteración 2 (Fase 1A/1B):** React 19.3 + Next 16 + Sanity 6 + next-sanity 13, sin tocar diseño; preview y QA de humo.
3. **Iteración 3 (Fase 2 + Fase 3):** refactor de duplicados/capa Sanity + arreglos SEO críticos (OG, sitemap, lang, H1, JSON-LD, traducciones/hardcodes).
4. **Iteración 4 (Fase 4):** sistema de diseño + shell global (header/footer/modales) y página piloto.
5. **Iteración 5 (Fase 5.3):** Celebraciones a fondo (mobile-first), por ser el peor caso.
6. **Iteraciones 6–11:** resto de páginas, **todas** (Home, Carta, Reservas, Contacto, Historia, Arroces, Especialidades, Terraza, legales, 404).
7. **Iteración 12 (Fase 6/7):** QA transversal, accesibilidad, rendimiento, documentación y deploy.

---

## 5. Matriz de QA mobile-first

| Viewport | Uso |
|---|---|
| 320×568 | Estrés mínimo (iPhone SE 1ª gen / pantallas estrechas) |
| 360×640 | Android común pequeño |
| 375×667 / 390×844 | iPhone SE / iPhone 14–15 base |
| 430×932 | iPhone Pro Max |
| 768×1024 | Tablet vertical |
| 1024×768 / 1280×800 | Portátil / desktop base |
| 1440×900 | Desktop amplio |

**Checklist por página en cada viewport:**
- [ ] Sin scroll horizontal (comprobar con `overflow-x` visible, no oculto).
- [ ] Jerarquía de títulos correcta (un H1, H2/H3 ordenados).
- [ ] Textos legibles (tamaño mínimo cuerpo 16px, sin párrafos centrados largos en móvil).
- [ ] Botones/enlaces táctiles ≥44×44px, con foco visible.
- [ ] Imágenes sin deformar, `sizes`/calidad correctos, LCP razonable.
- [ ] Menú móvil y modales operables con teclado y táctil; cierran con Escape/backdrop.
- [ ] Contenido en los 5 idiomas sin desbordes por textos más largos (DE/NL suelen serlo).
- [ ] Estados de error/fallback y páginas legales revisadas.
- [ ] Sin errores/warnings en consola; sin recursos 404.

---

## 6. Decisiones y pendientes

### Cerradas
1. **Dirección visual:** mediterránea cálida/editorial; logo actual.
2. **Alcance de majors:** Next 16 + React 19.3 + Sanity 6 ahora; Tailwind 4 después; TS 5.9.
3. **Fusta:** integrar `hoursContentFusta` y `menuItemFusta` en el paquete actual (trackear + registrar + tipar).
5. **Prioridad:** repaso completo de todas las páginas; se empieza por shell + Celebraciones como piloto y luego el resto.

### Pendiente
4. **Formularios:** el commit `a961f89` (“Quitar formularios de contacto por email”) eliminó el formulario de reservas y `ReservationForm.tsx` quedó como componente muerto que simula envío con `console.log`/`alert`; además quedan restos de `contactForm`/`reservationMethods.formulario` en interfaces/schemas. Propuesta: borrar el componente muerto y limpiar restos de schema/JSON, sin recuperar formulario salvo que se quiera uno real con backend.
6. **Traducciones de `especialidades`** y revisión de textos legales/existentes.

---

## 7. Definición de “hecho” por iteración

- Código en rama/PR con descripción clara y capturas antes/después en móvil y desktop.
- `npx tsc --noEmit`, `npm run lint` y `npm run build` en verde.
- Preview de Vercel revisada en al menos 360px, 390px, 768px y 1280px.
- Sin regresiones de SEO (canonical, redirects, sitemap, JSON-LD), idiomas ni enlaces de conversión (teléfono/WhatsApp).
- `docs/02-plan.md` actualizado marcando la iteración y decisiones tomadas.
