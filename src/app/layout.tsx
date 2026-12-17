import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { siteOrigin } from '@/lib/site-origin';
import '@fontsource-variable/inter';
import './globals.css';

export const viewport: Viewport = { themeColor: '#00348c' };

export async function generateMetadata(): Promise<Metadata> {
  return {
    metadataBase: await siteOrigin(),
    title: 'Excellence Académique — Votre réussite commence ici !',
    description: 'Cours scolaires et universitaires au Sénégal, préparation au CFEE, au BFEM et au BAC, concours, orientation Campusen et formations professionnelles.',
    manifest: '/manifest.json',
    icons: { icon: '/icon.svg' },
    openGraph: {
      title: 'Excellence Académique',
      description: 'Apprendre, se former, entreprendre et réussir au Sénégal.',
      locale: 'fr_SN',
      images: [{ url: '/images/accueil/campus.webp', width: 1280, height: 771, alt: 'Trois élèves devant leur école' }],
    },
  };
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body className="antialiased">{children}</body>
    </html>
  );
}
