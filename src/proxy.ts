import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { DEFAULT_LOCALE, LOCALE_CODES } from "./app/lib/languages";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Ignorar rutas estáticas
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.includes(".") ||
    pathname === "/favicon.ico"
  ) {
    return;
  }

  // Redirigir la ruta principal "/" al idioma por defecto
  if (pathname === "/") {
    return NextResponse.redirect(new URL(`/${DEFAULT_LOCALE}`, request.url));
  }

  // Verificar si ya tiene un locale válido en la ruta
  const pathLocale = pathname.split("/")[1];
  if (LOCALE_CODES.includes(pathLocale)) {
    return;
  }

  // Para otras rutas sin locale válido, redirigir con el idioma por defecto
  return NextResponse.redirect(new URL(`/${DEFAULT_LOCALE}${pathname}`, request.url));
}

export const config = {
  matcher: [
    // Incluir específicamente la ruta raíz
    "/",
    // Incluir rutas que necesitan procesamiento de locale
    "/((?!_next|api|favicon.ico).*)",
  ],
};
