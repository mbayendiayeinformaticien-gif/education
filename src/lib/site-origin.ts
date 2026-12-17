import { headers } from 'next/headers';

/** Une URL de déploiement explicite est prioritaire sur l'adresse d'aperçu. */
export async function siteOrigin(): Promise<URL> {
  if (process.env.NEXT_PUBLIC_SITE_URL) return new URL(process.env.NEXT_PUBLIC_SITE_URL);
  const h = await headers();
  const host = h.get('host') || 'localhost:3000';
  const local = /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(host);
  if (!local && !/^[a-z\d.-]+(:\d{1,5})?$/i.test(host)) return new URL('http://localhost:3000');
  return new URL(`${local ? 'http' : 'https'}://${host}`);
}
