# Research — Web Banys La Gavina

> **Nota (actualización tras Fase 2/3):** el restaurante está en **Calella (Barcelona, Maresme)**, no en Calella de Palafrugell (el README del repo estaba equivocado). La dirección `Paseo Manuel Puigvert s/n, Calella, Barcelona`, coordenadas `41.6141, 2.6586` y teléfonos del repo son correctos. Horario real en Sanity: jueves a domingo, 11:00–18:00. El JSON-LD/FAQ ya se corrigieron a estos datos. El resto del documento es la foto previa a los cambios y se conserva como referencia.

**Fecha:** 2026-12-28  
**Alcance:** revisión estática del repositorio `web-gavina`, estado de dependencias en npm y comprobación básica del sitio en producción (`https://www.banyslagavina.cat/es`, HTTP 200).  
**Objetivo:** tener una foto real del estado actual antes de tocar código, para planificar actualización de React/librerías, limpieza, refactor y rediseño mobile-first.

> Nota: no se han ejecutado todavía cambios de código ni instalaciones. Este documento es solo diagnóstico.

---

## 1. Resumen ejecutivo

La web funciona y tiene una base aprovechable (Next.js App Router, Sanity como CMS, 5 idiomas, SEO trabajado, analítica), pero arrastra bastante deuda típica de un proyecto generado/acelerado con IA:

1. **Dependencias desactualizadas y varias majors por detrás**: React 19.1.0, Next 15.5.9, Sanity 4.22, next-sanity 10.1.4, Tailwind 3.4. Tailwind 4 y Next 16 son migraciones con cambios reales.
2. **`node_modules` corrupto/inconsistente**: `npx eslint .` falla con `Cannot find module '../package.json'`. Además `eslint-config-next` está en `15.5.4` mientras Next está en `15.5.9`.
3. **Deuda de código clara**: archivos duplicados (`HomeContent.tsx` x2), `.old` commiteado, dos módulos de queries de Sanity, schemas duplicados, componentes muertos (`ReservationForm`, `getLocalizedDataWithSanity`), hardcodes en español en páginas multiidioma.
4. **Problemas SEO reales**: las imágenes Open Graph/Twitter configuradas no existen en `public/`, el `sitemap.xml` es estático y **omite `/especialidades`**, el `lang` del HTML se cambia solo en cliente, la home no tiene un `<h1>` visible/semántico correcto, y el JSON-LD tiene horarios/valoraciones que no cuadran con el contenido real.
5. **Rendimiento**: 5 fuentes script de Google + Material Icons por CSS externo + `@import` bloqueante; Geist cargado con `next/font` pero sin uso real; muchas páginas son client components con `framer-motion`; imágenes `fill` sin `sizes`; animaciones infinitas sin `prefers-reduced-motion`.
6. **Celebraciones en mobile es el caso más roto**, pero no el único: hero `aspect-video` demasiado bajo, título a 36px encima, typo `font-parisine`, subtítulo/descripción del hero colocados debajo de otra sección, `servicesSection` definido pero nunca renderizado, tarjetas con `p-8` y mucho `py-16`/`mb-16`, rejilla de destacados a 2 columnas en móvil, CTA + ContactSection duplicando cierre.
7. **Estética "hecha con IA" muy identificable**: gradientes azul/índigo/cian/genéricos, botones píldora por todas partes, iconos Material, partículas flotantes y emojis girando, `shadow-2xl`/`rounded-2xl` sin sistema, 5 tipografías script mezcladas, secciones centradas con párrafos largos, colores y espaciados inconsistentes entre páginas.
8. **Accesibilidad**: modales sin focus trap/`aria-modal`/Escape, triggers con `<div onClick>`, sin skip link, sin `aria-current`, flags emoji inconsistentes, drawer móvil sin cerrar por navegación real (solo `popstate`), `useBodyScrollLock` con problemas potenciales en iOS.
9. **i18n y CMS a medias**: traducciones repartidas entre JSON globales y carpetas por página; `especialidades` solo tiene `es.json` y carga en cliente con spinner; `arroces` importa JSON dinámicamente sin fallback; hay textos hardcodeados en español en componentes visibles en todos los idiomas; los schemas nuevos `hoursContentFusta.ts` y `menuItemFusta.ts` están sin trackear y sin registrar.

---

## 2. Dependencias y actualización

### 2.1 Estado actual vs. disponible

| Paquete | Instalado | Wanted | Latest | Notas |
|---|---:|---:|---:|---|
| `react` / `react-dom` | 19.1.0 | 19.1.0 | 19.3.1 | Next 16 y Sanity 6 piden ≥19.2.x; Sanity 6 pide ≥19.2.2 |
| `next` | 15.5.9 | 15.5.9 | 16.5.3 | Major: `middleware.ts` → `proxy.ts`, `next lint` eliminado, Turbopack por defecto |
| `eslint-config-next` | 15.5.4 | 15.5.4 | 16.5.3 | Debe ir alineado con Next. Peer: `typescript >=4.8.4 <6.1.0` |
| `eslint` | 9.39.2 | 9.39.5 | 10.17.0 | Subir a 10 hay que validarlo con config Next 16 |
| `sanity` | 4.22.0 | 4.22.1 | 7.1.0 | **Sanity 7 exige Node ≥22.21 y React ≥19.3.1**; Sanity 6.28.2 exige Node ≥22.12 y React ≥19.2.2 |
| `@sanity/cli` | 4.22.0 | 4.22.1 | 8.45.1 | Sanity 6.28.2 ya depende internamente de `@sanity/cli ^8.39.1` |
| `@sanity/client` | 7.14.0 | 7.28.0 | 8.18.0 | next-sanity 13 acepta `^7.28.0 || ^8.11.0` |
| `@sanity/ui` | 3.1.11 | 3.5.5 | 4.4.17 | Sanity 6.28.2 usa `@sanity/ui ^4.4.16` |
| `@sanity/schema` / `types` / `vision` | 4.22.0 | 4.22.1 | 6.28.2 | Deben ir en lockstep con `sanity` |
| `next-sanity` | 10.1.4 | 10.1.4 | 13.6.1 | Pide Next 16, React ≥19.2.3, sanity ^5.29/^6/^7, `@sanity/client` ≥7.28/8.11 |
| `framer-motion` | 12.25.0 | 12.43.0 | 15.0.3 | Sanity 6 ya usa `motion ^15`; posible unificar en `motion` o mantener `framer-motion` 15 |
| `styled-components` | 6.3.5 | 6.7.0 | 6.7.0 | Requerido por Sanity 6/7 |
| `@vercel/analytics` | 1.6.1 | 1.6.1 | 2.0.1 | Major 2 |
| `@vercel/speed-insights` | 1.3.1 | 1.3.1 | 2.1.1 | Major 2 |
| `tailwindcss` | 3.4.19 | 3.4.19 | 4.3.5 | Major 4: config CSS-first, `@tailwindcss/postcss`, cambios en utilidades |
| `autoprefixer` | 10.4.23 | 10.7.1 | 10.7.1 | Con Tailwind 4 puede dejar de hacer falta |
| `postcss` | 8.5.6 | 8.5.35 | 8.5.35 | — |
| `typescript` | 5.9.3 | 5.9.3 | 7.1.2 | **No subir a 7 todavía**: `eslint-config-next@16.5.3` soporta `<6.1.0` |
| `@types/node` | 20.19.28 | 20.19.43 | 26.6.12 | Runtime local Node 22.18.0; poner `@types/node` 22 LTS |
| `@types/react` / `dom` | 19.2.8 / 19.2.3 | 19.3.4 / 19.3.0 | idem | Alinear con React 19.3.1 |

### 2.2 Ruta de actualización recomendada (sin romper)

- **Node local actual:** `v22.18.0`. Vale para Next 16 y Sanity 6. **No vale para Sanity 7** (`>=22.21`). No hay prisa por Sanity 7; Sanity 6.28.2 + next-sanity 13.6.1 es la combinación coherente ahora.
- **Primero mínimos seguros** dentro de la misma major, luego majors de una en una con build entre medias:
  1. Reinstalación limpia (`rm -rf node_modules package-lock.json` o `npm ci` desde lock sano) porque el árbol actual está corrupto.
  2. React 19.3.1 + Next 16.5.3 + `eslint-config-next` 16.5.3 + `proxy.ts` (migrar `middleware.ts`).
  3. Sanity 6.28.2 + `@sanity/*` 6.28.2 / `@sanity/ui` 4.4.17 / `@sanity/cli` 8.45.1 + `@sanity/client` 8.18.0 + `next-sanity` 13.6.1 + `styled-components` 6.7.0.
  4. `framer-motion` 15 (o decidir reducirlo/quitarlo), `@vercel/analytics` 2, `@vercel/speed-insights` 2.
  5. Tailwind 4.3.5 como paso separado (migración CSS/config y revisión visual).
  6. TypeScript se queda en 5.9.x hasta que `eslint-config-next` declare soporte a TS 7.
- **Comprobación posterior a cada paso:** `npm ls --depth=0` sin errores, `npx tsc --noEmit`, `npm run lint`, `npm run build`, y revisión visual de una página por idioma.

### 2.3 Riesgos concretos de Next 16

- `middleware.ts` está deprecado/renombrado a `proxy.ts`; el matcher y la lógica de locales se mueven ahí.
- `eslint` y `typedRoutes` en `next.config.ts`: Next 16 eliminó `next lint` y el bloque `eslint` deja de tener sentido en build; hay que pasar el lint a script propio y revisar `typedRoutes`.
- Las páginas ya usan `params` como `Promise`, así que ese breaking change ya está cubierto.
- Revisar `next.config.ts`: `images.remotePatterns` incluye un patrón `http://www.banyslagavina.cat/wp-content/uploads/**` heredado de WordPress; probablemente ya no se usa.
- Con Tailwind 4 cambian `@tailwind` imports, `tailwind.config.js`, colores/opacidades y algunas clases; conviene hacerlo cuando exista un sistema de diseño/QA visual para no mezclar cambios.

---

## 3. Arquitectura y deuda técnica

### 3.1 Duplicados y código muerto

| Archivo / zona | Problema | Impacto |
|---|---|---|
| `src/app/[locale]/HomeContent.tsx` y `src/app/[locale]/components/HomeContent.tsx` | Dos implementaciones distintas de home; la primera es un clon de `MenuContent.tsx`, la segunda una home antigua con `homeContentNewQuery` | Confusión, riesgo de editar la equivocada |
| `src/app/lib/sanity/contentQueries.ts` + `.old` | `.old` commiteado; además existe `sanity/queries.ts` con más queries | Tres sitios donde buscar queries |
| `sanity/schemas/homeContent.ts` y `homeContentNew.ts` | Schema antiguo y nuevo; `index.ts` solo registra `homeContent` | Contenido/editor confuso |
| `sanity/schemas/hoursContentFusta.ts`, `menuItemFusta.ts` | Sin trackear y sin registrar en `sanity/schemas/index.ts` | Trabajo reciente a medias / perdido |
| `src/app/components/ReservationForm.tsx` | Formulario con `console.log` + `alert` simulando envío; no referenciado | Código muerto y peligroso si alguien lo reutiliza |
| `src/app/lib/localization.ts` | `getLocalizedDataWithSanity` es un stub deshabilitado | Ruido |
| `src/app/components/sections/GallerySection.tsx`, `ImageSliderSection.tsx` | No se usan (comentados en home) | Mantenimiento inútil |
| `src/app/[locale]/HomeContent.tsx` (`'use client'` + `Image`) | Copia de carta, no de home | Claramente generado por copia/pegado |
| `ReservasContent.tsx` | `reservationMethods.formulario` definido en interfaz y probablemente en Sanity, pero no se renderiza | Contenido huérfano |
| `CelebrationsContent.tsx` | `servicesSection` definido en interfaz pero nunca renderizado | Contenido de Sanity invisible |
| `PROJECT_COMPLETION_REPORT.md`, `dist/`, `public/{next,vercel,globe,window,file,logo}.svg` | Restos de plantilla/informe IA; `dist` está ignorado pero presente; algunos SVG están trackeados | Ruido y sensación de proyecto automático |
| `scripts/utils/activate-menu-items.js`, `createSiteImages.js` | Scripts heredados sin documentar uso | Ruido |
| `src/app/globals.css` | Clases `.font-*` / `.title-*` duplicadas con `tailwind.config.js`; varias fuentes sin uso claro | Inconsistencia |

### 3.2 Estructura y patrones

- `src/app/[locale]/components/HomeContent.tsx` y `src/app/[locale]/HomeContent.tsx` no siguen la convención del resto (`page.tsx` + `XContent.tsx` en la misma carpeta).
- Componentes de sección en `src/app/components/sections/*` son todos `'use client'` y reciben props desde server components; podrían ser server components con islas cliente puntuales.
- Fetch a Sanity disperso por páginas (`client.fetch` directo en `page.tsx`, `HoursSection`, etc.) sin capa común, sin tags de caché, sin `revalidate`, sin política uniforme de fallback.
- `HoursSection` es un server component que hace fetch propio dentro de footer, página de contacto, reservas, etc.: repite la misma petición en cada render.
- `sanity/client.ts` importa `../src/app/lib/ssl-config` (efecto lateral raro en un cliente de CMS).
- `next.config.ts` no tiene cabeceras de seguridad básicas ni configuración de caché de imágenes más allá de `minimumCacheTTL`.
- `api/revalidate` hace un `GET` con secreto por query string, revalida una lista hardcodeada de 55 rutas y usa logs con emojis; no usa `revalidateTag` ni webhooks firmados. La lista además mezcla rutas con y sin trailing slash (mitad no coinciden).
- `src/app/robots.ts` existe, pero el sitemap es `public/sitemap.xml` estático.

---

## 4. SEO, metadata y contenido estructurado

### 4.1 Críticos

- **Imágenes SEO inexistentes**: `SEO_CONFIG.images` apunta a `/images/og-default.jpg`, `/images/logo.png`, `/images/restaurant-interior.jpg`, `/images/twitter-default.jpg`. Ninguna existe en `public/images/`. Los metadatos Open Graph/Twitter sirven URLs 404.
- **Sitemap incompleto y desactualizado**: `public/sitemap.xml` es estático, con `lastmod` fijo `2025-10-28`, 50 URLs = 10 rutas × 5 idiomas. **Falta `especialidades`** (deberían ser 11 rutas × 5 = 55; además rutas legales/privacidad existen por idioma). Debería generarse con `app/sitemap.ts` desde la configuración de rutas/idiomas.
- **Home sin H1 correcto**: `HomeMainSection` muestra el logo como SVG de paths sin texto/aria-label; el único `<h1>` de la home es un `<h1 className="text-sm text-gray-500">` con `titleSeo` escondido en `AboutSection`. Debe haber un `<h1>` real y visible (o texto accesible equivalente) y `titleSeo` no debe ser un h1.
- **`<html lang>`**: `src/app/layout.tsx` fija `lang="es"`; `HtmlLangUpdater` lo cambia en cliente con `useEffect`. Para SEO/lectores de pantalla el HTML inicial llega siempre en `es`. Hay que resolverlo en servidor por locale.
- **JSON-LD inconsistente/duplicado**:
  - `LocaleLayout` inyecta Restaurant + Website + FAQ en todas las páginas; `arroces/page.tsx` vuelve a inyectar Restaurant.
  - `SEO_CONFIG.business.openingHours` dice `Mo-Su 09:00-23:30`, mientras `HoursSection` fallback dice “Viernes a Lunes 11:00 / 00:00” y Reservas tiene horarios de verano/invierno.
  - `rating` 4.6 / 230 hardcodeado sin fuente clara; riesgo de rich result engañoso.
  - `address.city` es `Calella`, pero es Calella de Palafrugell (08370); `coordinates` conviene verificar.
- **Trailing slash / canonical**: `middleware.ts` redirige `/` a `/es/` (con slash) mientras el canonical y el sitemap usan `/es` sin slash. Revisar unificar criterios y añadir `x-default` en `alternates.languages`.
- **`metadata.ts`**: `locale` de Open Graph usa `siteData.locale` (hay que confirmar que cambia por idioma); no hay `og:image:alt` dinámico por página; `twitter.creator` puede ser inventado; la metadata raíz (`app/layout.tsx`) y la de `[locale]/layout.tsx`/`page.tsx` se pisan parcialmente (la home genera la misma metadata dos veces).

### 4.2 Contenido y traducciones

- Diccionarios principales en `src/app/translations/{ES,EN,CA,DE,NL}.json` (mayúsculas) más carpetas por página (`arroces`, `terraza-vista-mar`, `especialidades`) con JSON en minúsculas.
- **`especialidades` solo tiene `es.json`**; en `en/ca/de/nl` cae a español y además se carga en cliente dentro de `useEffect` con spinner (“Cargando especialidades…” hardcodeado en español). El contenido de esta página no está en el HTML inicial.
- `ArrocesContent` es client component y hace `useParams` para construir enlaces; `arroces/page.tsx` importa dinámicamente `@/app/translations/arroces/${locale}.json` sin `try/catch` ni validación de locale.
- **Textos hardcodeados en español visibles en todos los idiomas**:
  - `ContactContent`: “Reservas por telefono y WhatsApp” (sin tilde), fallback “Contenido no disponible…”, botones de fallback.
  - `CelebrationsContent`: “Celebraciones frente al mar”, fallback de contenido.
  - `historia/page.tsx`: “Cronología”, fallbacks y alt texts.
  - `carta/page.tsx`: “El menú se está actualizando…”, “Sin nombre”, “Consultar”.
  - `Footer`: cabeceras “Restaurante” y “Servicios” fijas en español; copyright por defecto con año 2024.
  - `LanguageModal`: título “Language” fijo; selector de idioma con `window.location.href` y timeout.
  - `WhatsAppReservation`: mensaje predefinido solo en español.
  - `HoursSection`: fallback multiidioma, pero el contenido de Sanity puede venir vacío y romper jerarquía.
- Varios componentes usan `getLocalizedData` (síncrono, JSON) mientras las páginas principales usan Sanity; el modelo de contenido está dividido entre JSON y CMS sin regla clara.
- Sanity: cada página tiene su propio documento por locale, pero no hay `generateStaticParams` por página ni estrategia de caché/ISR explícita; si Sanity falla se muestran mensajes pobres (“Contenido no disponible en este momento”) sin diseño ni fallback útil.

---

## 5. Rendimiento y carga de recursos

- **Fuentes**: `globals.css` hace `@import url('https://fonts.googleapis.com/css2?family=Parisienne&family=Prime+Script&family=Great+Vibes&family=Dancing+Script...&family=Allura...')`. Son **5 familias script** descargadas de Google (bloqueante, terceros, posible problema GDPR). Además `layout.tsx` carga `Geist` y `Geist_Mono` con `next/font` y no se usan en ningún sitio (solo variables CSS). Y se carga `Material Icons Outlined` con `<link>` externo en `<head>` (otra hoja de estilos + fuente de iconos).
- **Iconos**: 16 archivos usan `material-icons-outlined` como fuente; pesa y produce FOUT. Mejor SVG inline o set de iconos tree-shakeable (Lucide o iconos propios).
- **Animaciones**: `framer-motion` está presente en home, secciones, WhatsApp, etc. Hay animaciones infinitas decorativas (partículas flotantes, flechas rebotando, emojis girando, gradientes animados) y `AnimatedSection` arranca con `opacity: 0` + `whileInView`; sin JS o con reduced-motion el contenido puede quedar oculto. No hay ninguna referencia a `prefers-reduced-motion` en `src`.
- **Client components innecesarios**: 24 archivos con `'use client'`, incluidos `LogoText` (SVG estático), secciones enteras de home, `ContactSection` (solo texto + Link + framer), etc. Eso envía JS de animación por página.
- **Imágenes**:
  - 22 usos de `fill`; varios sin `sizes` (About, Location, MenuHighlight, celebraciones) → el navegador puede descargar imágenes demasiado grandes en móvil.
  - `quality={90}` repetido en casi todas; para fotos web suele bastar 75-82.
  - Hay imágenes locales de ~130–250 KB, razonable, pero no hay `og-default.jpg`; conviene generar una imagen OG real.
  - `Hero` con `priority` + `fetchPriority="high"` está bien.
- **`overflow-x: hidden` en `html, body`** en `globals.css`: máscara problemas de layout en vez de corregirlos; en móvil puede esconder desbordes que deberían detectarse en QA.
- **Terceros**: Sanity CDN (preconnect OK), Google Fonts (dos orígenes), Vercel Analytics + Speed Insights. Falta `next/font` para las fuentes decorativas y cargar solo las que se usen.
- **CSS**: Tailwind 3 con `@tailwind base/components/utilities`; estilos sueltos en `globals.css`; `container mx-auto px-4` repetido con distintos `max-w-*` y paddings; sin tokens de diseño.

---

## 6. Accesibilidad

- **Sin skip link** al contenido principal.
- **Nav**:
  - Desktop: no hay estado activo (`aria-current`), los enlaces no se marcan por ruta; comentario dice “Centrado” pero el logo está a la izquierda y hay un `w-24` vacío a la derecha para “compensar”.
  - Mobile: drawer `w-80 max-w-sm` (320px) que en pantallas de 320px ocupa todo; sin focus trap, sin devolver foco al botón al cerrar, sin `aria-modal`, cierre solo por click fuera/Escape; el listener de cierre de ruta es `popstate` (no cubre navegación cliente de Next); usa `useBodyScrollLock` con `position: fixed` que puede dar saltos en iOS Safari; no hay selector de idioma en el menú móvil.
  - Botón hamburguesa con `aria-expanded` y `aria-label` correctos, pero el menú abierto deja el fondo enfocable.
- **Modales**:
  - `MenuContent` (carta): el modal no tiene `role="dialog"`, `aria-modal`, focus trap, cierre con Escape ni lock de scroll; el disparador de imagen es un `<div onClick>` no focusable ni operable con teclado; el botón cerrar no tiene `aria-label`; el modal tiene un `<p>` de descripción vacío.
  - `LanguageModal`: no tiene Escape, focus trap, `aria-modal` ni rol; título “Language” fijo.
- **Semántica**:
  - Home sin h1 visible; `AboutSection` usa un `<h1>` pequeño para `titleSeo` y un `<h2>` para el título.
  - Listas de características a veces son `<ul><li>` con iconos decorativos; revisar `aria-hidden` en iconos.
  - `key={index}` por todos lados (aceptable si es estático, pero conviene `_key`/id cuando venga de Sanity).
  - Imágenes decorativas/flag: `alt="Bandera catalana"` dentro de selector de idioma; los emojis de bandera no son accesibles de forma consistente.
- **Contraste y foco**: muchos `hover:` sin `focus-visible`; botones con fondos amarillo/verde/cian genéricos; revisar con axe.
- **Formularios**: no hay formulario real activo, pero si se recupera, el `ReservationForm` actual no tiene `htmlFor`/`id`, `aria-invalid`, `aria-describedby` ni errores anunciados.
- **Reduced motion**: no se respeta.

---

## 7. Mobile y responsive (foco especial en Celebraciones)

### 7.1 Celebraciones — problemas concretos (`src/app/[locale]/celebraciones/CelebrationsContent.tsx`)

1. **Hero `aspect-video`**: en un móvil de 375px de ancho el hero mide ~211px de alto. El `<h1>` es `text-4xl` (36px) con `font-parisienne` dentro de un overlay; con badge y título puede quedar apretado/cortado, y el indicador de scroll `bottom-8` compite con los indicadores del slider (`bottom-8` también en `CelebrationsSlider`).
2. **Typo de fuente**: dos `<h2>` usan `font-parisine` (no existe; el correcto es `font-parisienne`), por lo que pierden la tipografía y se ven como fuente de sistema bold.
3. **Contenido del hero mal colocado**: `hero.subtitle` y `hero.description` no se muestran en el hero; aparecen dentro de la sección “Tipos de Celebraciones”, debajo de su `<h2>`, antes del subtítulo y descripción de esa sección. En móvil se acumulan dos bloques de intro seguidos con `mb-16` cada uno.
4. **Demasiado aire vertical en móvil**: `py-16 lg:py-24` en 4 secciones + `mb-16` en cabeceras + `p-8` (32px) en tarjetas. En 360px, dentro de una tarjeta con `p-8` quedan ~232px útiles (menos con el padding del contenedor), con texto centrado y listas alineadas a izquierda: efecto “columna estrecha”.
5. **Servicios no renderizados**: `servicesSection` llega de Sanity pero el componente nunca lo pinta. Hay que decidir si se recupera (probablemente sí, es contenido real de la web) con un diseño mobile-first.
6. **Rejilla de destacados**: `grid-cols-2 md:grid-cols-4` en `highlightedCelebrations`: en móvil de 320–375px quedan 2 columnas muy estrechas con icono 4xl + título + descripción; en muchos casos se lee fatal.
7. **Tarjetas genéricas**: `bg-white rounded-2xl shadow-lg p-8`, iconos Material en círculos de color con `${iconColor}15` (si `iconColor` no es hex de 6 dígitos, el sufijo `15` es inválido), badge de capacidad en píldora azul, checks verdes: patrón de plantilla IA.
8. **Fondo y paleta**: `from-blue-50 to-white`, `bg-blue-600 text-white`, `from-blue-900 via-blue-800 to-cyan-700` de fallback; no tiene relación con la marca (mar, piedra, madera, cal) ni con el resto de la web.
9. **Cierre duplicado**: sección CTA azul (`content.contactCta`) + `<ContactSection>` justo debajo, ambas con CTA. En móvil son dos pantallas seguidas de llamada a la acción. Además los botones usan `<a href>` plano en vez de `next/link` (recarga completa y pierde el locale en algunos casos).
10. **Falta `isActive` / visibilidad en móvil**: el schema `imageSlider` tiene `showOnMobile` (y `autoplaySpeed`) pero `CelebrationsSlider` no los usa; el slider no se pausa al interactuar, no tiene swipe táctil ni `aria-live`, y los botones prev/next son solo hover/click.
11. **Contacto y accesibilidad**: el `ContactSection` estático al final puede estar ocultando información útil; `ContactContent` repite “Reservas por telefono y WhatsApp” hardcodeado.

### 7.2 Otros riesgos mobile por página

| Página | Riesgo detectado |
|---|---|
| **Home** (`HomeMainSection`) | `min-h-screen` + `pt-16` y contenido centrado; en móviles bajos el logo/título/subtítulo/descripción/CTA compiten con el indicador de scroll. Partículas y flecha animada infinitas. Textos `text-3xl` en hero. |
| **Home secciones** | `AboutSection`: `grid lg:grid-cols-2 gap-16`, features con icono 4xl y `p-4`, imagen `aspect-[4/3]`; `LocationSection` párrafos `text-xl`; `MenuHighlightSection` 4 tarjetas `h-80` apiladas con overlay y precio; `ContactSection` CTA enorme en píldora. Todo en cliente con framer. |
| **Carta** (`MenuContent`) | `h1 text-5xl` sin `md:` (muy grande en 320px); dos columnas `lg:grid-cols-2` OK en móvil pero cada artículo `p-6`; filas con precio a la derecha y nombre + badges que pueden desbordar/cortar; modal `w-[90vw]`, imagen `h-[60vh]` + texto, sin scroll interno en landscape; leyenda de alérgenos con scroll horizontal; imagen de carta `h-96` con `priority` estando al final de la página. |
| **Reservas** (`ReservasContent`) | Hero `h-[60vh]` con `text-5xl` y 3 párrafos; tarjetas `p-8`; `WhatsAppReservation` oculta el botón en desktop (`md:hidden`) y el CTA general solo aparece en móvil: en desktop no hay botón visible de WhatsApp dentro de su tarjeta; `HoursSection` dentro de tarjeta; `text-4xl` en títulos; CTA final con `flex-col sm:flex-row` correcto pero botón amarillo píldora. |
| **Contacto** (`ContactContent`) | `main container` con `h1 text-5xl`; badge gradiente; bloque CTA inline `inline-block`; rejilla de celebraciones `md:grid-cols-3` con `p-6`; métodos de contacto con iconos; `HoursSection` anidado en flex con icono; bloque final gradiente; textos hardcodeados en español; no hay formulario pese a existir `contactForm` en la interfaz/schema. |
| **Historia** | Timeline de 2 columnas con `flex-row-reverse` **no responsive**: en 360px las dos columnas de `w-1/2` + línea central + `pr-8` dejan tarjetas de ~130px; ilegible. Títulos `text-3xl`, secciones con `bg-white shadow-md` repetidas, imágenes sin `sizes`, sección heritage 4 columnas en lg y 2 en md (1 en móvil) con iconos Material 5xl; CTA final. |
| **Arroces** | Client component, `h-[70vh]`/similar, tarjetas y stats; `useParams`; import JSON sin fallback; falta revisar overflow de títulos y botones. |
| **Especialidades** | Carga en cliente con spinner; `useEffect` + state; categorías con imágenes; sin JSON para 4 idiomas; no hay SSR del contenido. |
| **Terraza** | Hero `h-[70vh]` con `text-5xl`; CTA `href="/${locale}/contact"` que redirige (mejor `/contacto` directo); gradientes azul/indigo; grids con imágenes sin `sizes`; varios estilos genéricos. |
| **Legal / Privacy / 404** | Revisar estilos y traducciones; `not-found.tsx` global. |
| **Global** | `overflow-x: hidden` oculta desbordes; sin `sizes="100vw"` en heroes `fill`; `main pt-16` fijo asume header 64px; drawer móvil; footer con grid 3 columnas y `HoursSection` anidado; `LanguageSwitcher` con flags emoji. |

---

## 8. Diseño actual: qué delata que está “hecho con IA”

Inventario de patrones visuales a revisar/eliminar o reconducir:

- **Paleta sin identidad**: azul/cian/índigo (`blue-600`, `cyan-600`, `indigo-100`, `from-blue-50 to-indigo-100`), verde WhatsApp, amarillo/naranja de CTA, morado en eventos musicales; todo conviviendo.
- **Botones píldora con gradiente** (`rounded-full`, `from-yellow-500 to-orange-500`, `from-green-500 to-blue-500`, `from-cyan-600 to-blue-900`, `shadow-2xl`) repetidos en cada CTA.
- **Iconos Material** en círculos de colores, a menudo con `text-3xl`/`text-5xl`, y emojis (`🍽️`, `💬`, banderas) mezclados.
- **Animaciones decorativas infinitas**: partículas flotantes girando, flechas que rebotan, emojis que rotan, gradientes animados; `whileHover={{ scale: 1.05 }}` en todas partes.
- **Tarjetas genéricas**: `bg-white rounded-2xl shadow-lg p-8` / `rounded-xl shadow-md`, rejillas de 2/3/4 columnas, todo centrado.
- **Tipografía**: 5 fuentes script de Google (Parisienne, Prime Script, Great Vibes, Dancing Script, Allura) más Geist cargada sin uso; títulos que cambian de fuente entre secciones (`font-parisienne` vs `font-bold` vs sin fuente), y un typo `font-parisine`.
- **Copy y estructura**: secciones “¿Por qué elegirnos?” con features, “CTA final” con dos botones, footer oscuro con iconos, badge en píldora, textos centrados con `max-w-3xl`; estructura muy de plantilla.
- **Falta de sistema**: paddings (`py-16`, `py-20`, `py-24`), radios (`rounded-lg/xl/2xl/full`), sombras y tamaños de título varían sin tokens; `container mx-auto px-4` sin `max-w` consistente.
- **Fotografía**: imágenes reales buenas, pero tratadas siempre con overlay negro y tarjetas; sin dirección de arte (recortes, duotonos suaves, pies de foto, composición editorial).

La oportunidad de “toque de modernidad” no es añadir más efectos, sino **quitar ruido y unificar**: paleta mediterránea cálida (arena/hueso, azul marino profundo, terracota/piedra), 1 tipografía de titulares con carácter + 1 sans legible para cuerpo, rejilla editorial, fotografía a sangre, iconografía propia/simple, microinteracciones sutiles y respeto a `prefers-reduced-motion`.

---

## 9. Inventario de limpieza sugerido

**Borrar / mover a archivo histórico (con confirmación):**
- `src/app/lib/sanity/contentQueries.ts.old`
- `src/app/components/ReservationForm.tsx` (si se confirma que no se va a recuperar)
- `src/app/[locale]/HomeContent.tsx` (copia de carta) y `src/app/[locale]/components/HomeContent.tsx` (home antigua) tras confirmar cuál es la fuente de verdad
- `sanity/schemas/homeContentNew.ts` o `homeContent.ts` según qué documento esté en uso en el dataset de producción
- `src/app/components/sections/GallerySection.tsx`, `ImageSliderSection.tsx` si siguen sin uso
- `public/next.svg`, `vercel.svg`, `globe.svg`, `window.svg`, `file.svg`, `logo.svg` (comprobar si `logo.svg` se usa)
- `PROJECT_COMPLETION_REPORT.md`, `dist/` (ignorado, no debería estar en el workspace), `scripts/utils/*` heredados
- Código comentado y helpers muertos (`getLocalizedDataWithSanity`, `iconOnly` si no se usa, comentarios `eslint-disable` no necesarios)

**Decidir:**
- Qué hacer con `hoursContentFusta.ts` y `menuItemFusta.ts` (¿nuevo restaurante/página Fusta? ¿trackear y registrar o descartar?).
- Si `ReservationForm` y las secciones de formulario (`contactForm`, `reservationMethods.formulario`) se eliminan del schema o se recuperan.
- Si `servicesSection` de Celebraciones debe volver a mostrarse.

**Centralizar:**
- Locales en un único módulo (`languages.ts` + `SEO_CONFIG` + middleware/proxy duplican listas).
- Cliente y queries de Sanity en una capa `src/lib/sanity/` (o `src/sanity/`), con tipos, fetch con fallback y tags.
- Traducciones en una estructura única y tipada por locale (o Sanity definitivamente, pero no mitad y mitad sin regla).
- Configuración de navegación/footer en un solo sitio.

---

## 10. Riesgos y cosas que no romper

- **URLs e indexación**: 5 idiomas, redirects 301 de `/menu`, `/contact`, `/history`, sitemap, canonical/hreflang. Cualquier refactor de rutas debe mantener redirects y actualizar sitemap.
- **Contenido en Sanity**: el dataset de producción ya tiene documentos por locale (`homeContent`, `celebrationsContent`, `contactContent`, `reservasContent`, `menuItem`, `menuContent`, `hoursContent`, etc.). No cambiar nombres de schema/campos sin plan de migración o alias.
- **Conversión**: teléfonos, WhatsApp, y reseñas/analytics; no romper enlaces `tel:`, `wa.me`, ni los eventos de analítica.
- **Idiomas**: 5 idiomas activos; `es` es el default y el middleware redirige rutas sin locale.
- **Dependencias**: `react`/`next`/`sanity` están acoplados por peer deps; no actualizar uno sin el otro (ver tabla §2).
- **Producción**: hay que verificar en preview de Vercel antes de mergear cambios de Next/Sanity/Tailwind, y comparar con la web actual.

---

## 11. Preguntas abiertas (para decidir antes de ejecutar)

1. **Dirección visual**: ¿apostamos por una estética mediterránea cálida y editorial (hueso/arena, azul marino, terracota, serif con carácter + sans), o prefieres mantener la línea azul actual pero más limpia y coherente? ¿Hay guía de marca/logo oficial que respetar?
2. **Alcance de la actualización**: ¿vamos a Next 16 + React 19.3 + Sanity 6 + Tailwind 4 en este ciclo (con preview y QA), o prefieres primero minors/parches seguros y dejar las majors para una rama/iteración aparte? (Recomendado: Next 16 + React 19.3 + Sanity 6 primero; Tailwind 4 después.)
3. **Sanity 7**: el entorno local tiene Node 22.18 y Sanity 7 pide ≥22.21. ¿Quieres que subamos Node y vayamos directos a Sanity 7, o nos quedamos en Sanity 6.28 (estable con Node actual)?
4. **Fusta**: ¿qué son `hoursContentFusta.ts` y `menuItemFusta.ts`? ¿Se integran ahora, se trackean para más adelante o se descartan?
5. **Formularios**: la web actualmente no tiene formulario de reserva/contacto real (se quitaron los formularios por email). ¿Confirmamos que solo teléfono/WhatsApp y eliminamos todo el código/schema de formulario?
6. **Contenido faltante**: ¿tenemos traducciones reales para `especialidades` en EN/CA/DE/NL, o de momento se muestra español con aviso? ¿Quién revisa los textos legales y traducciones existentes?
7. **Prioridad de páginas**: ¿empezamos por Celebraciones (el caso más roto) o por el shell global (header/footer/nav) + home antes de bajar página a página?
