import { createClient } from '@sanity/client'

// Configuración del cliente Sanity
export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'your-project-id',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  useCdn: process.env.NODE_ENV === 'production', // `false` para desarrollo
  apiVersion: '2024-01-01', // Fecha de la API
  perspective: 'published', // Solo contenido publicado
  requestTagPrefix: 'webapp',
})

// Cliente para operaciones que requieren token (writes)
export const writeClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'your-project-id',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  useCdn: false,
  apiVersion: '2024-01-01',
  token: process.env.SANITY_API_TOKEN, // Token para escritura
  perspective: 'published',
  requestTagPrefix: 'write-ops',
})

interface SanityFetchOptions {
  params?: Record<string, unknown>
  revalidate?: number
  tags?: string[]
}

/**
 * Fetch centralizado a Sanity con caché por tags y fallback a null.
 * Las páginas deciden qué contenido mostrar cuando no hay datos.
 */
export async function sanityFetch<T>(
  query: string,
  { params = {}, revalidate = 300, tags = [] }: SanityFetchOptions = {}
): Promise<T | null> {
  try {
    return await client.fetch<T>(query, params, {
      next: { revalidate, tags: ['sanity', ...tags] },
    })
  } catch (error) {
    console.error('[sanityFetch] Error consultando Sanity:', error)
    return null
  }
}
