// Rutas públicas localizadas del sitio (fuente única para sitemap, revalidación, etc.)
export const SITE_ROUTES = [
  { key: 'home', path: '', priority: 1.0, changeFrequency: 'weekly' },
  { key: 'carta', path: '/carta', priority: 0.8, changeFrequency: 'weekly' },
  { key: 'reservas', path: '/reservas', priority: 0.8, changeFrequency: 'monthly' },
  { key: 'celebraciones', path: '/celebraciones', priority: 0.8, changeFrequency: 'monthly' },
  { key: 'contacto', path: '/contacto', priority: 0.8, changeFrequency: 'monthly' },
  { key: 'historia', path: '/historia', priority: 0.6, changeFrequency: 'yearly' },
  { key: 'arroces', path: '/arroces', priority: 0.7, changeFrequency: 'monthly' },
  { key: 'especialidades', path: '/especialidades', priority: 0.7, changeFrequency: 'monthly' },
  { key: 'terraza-vista-mar', path: '/terraza-vista-mar', priority: 0.7, changeFrequency: 'monthly' },
  { key: 'legal', path: '/legal', priority: 0.2, changeFrequency: 'yearly' },
  { key: 'privacy', path: '/privacy', priority: 0.2, changeFrequency: 'yearly' },
] as const

export type SiteRoute = (typeof SITE_ROUTES)[number]
