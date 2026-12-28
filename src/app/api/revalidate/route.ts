import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { LOCALE_CODES } from '@/app/lib/languages';
import { SITE_ROUTES } from '@/config/routes';

function revalidateAll() {
  const paths = ['/'];
  for (const locale of LOCALE_CODES) {
    paths.push(`/${locale}`);
    for (const route of SITE_ROUTES) {
      if (route.path) paths.push(`/${locale}${route.path}`);
    }
  }
  for (const path of paths) {
    revalidatePath(path);
  }
  return paths;
}

function revalidatePages(pages: string[]) {
  const validKeys = new Set(SITE_ROUTES.map((r) => r.key));
  const requested = pages
    .map((p) => p.trim())
    .filter((p) => validKeys.has(p as (typeof SITE_ROUTES)[number]['key']));

  const routes = SITE_ROUTES.filter((r) => requested.includes(r.key));
  const paths: string[] = [];

  for (const route of routes) {
    for (const locale of LOCALE_CODES) {
      const path = route.path ? `/${locale}${route.path}` : `/${locale}`;
      paths.push(path);
      revalidatePath(path);
    }
  }
  return paths;
}

export async function GET(request: Request) {
  const configuredSecret = process.env.SANITY_WEBHOOK_SECRET;
  if (!configuredSecret) {
    return NextResponse.json({ message: 'Revalidación no configurada' }, { status: 500 });
  }

  const { searchParams } = new URL(request.url);
  const secret = request.headers.get('x-revalidate-secret') || searchParams.get('secret');
  if (secret !== configuredSecret) {
    return NextResponse.json({ message: 'No autorizado' }, { status: 401 });
  }

  const pagesParam = searchParams.get('pages');
  const pages = pagesParam ? pagesParam.split(',') : [];
  const paths = pages.length > 0 ? revalidatePages(pages) : revalidateAll();

  return NextResponse.json({
    message: 'Páginas revalidadas correctamente',
    timestamp: new Date().toISOString(),
    paths,
    count: paths.length,
  });
}
