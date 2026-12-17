import type { Metadata } from 'next';
import Platform from '@/components/Platform';
import { getPublicData } from '@/lib/public-data';
import { destination, isPage, pageTitles, privatePages } from '@/lib/navigation';

export const dynamic = 'force-dynamic';
type PageProps = { searchParams: Promise<Record<string,string|string[]|undefined>> };

export async function generateMetadata({searchParams}:PageProps): Promise<Metadata> {
  const {page} = await searchParams;
  if (!isPage(page) || page==='accueil') return {};
  return {
    title: `${pageTitles[page]} — Excellence Académique`,
    ...(privatePages.includes(page) || page==='recherche' ? {robots:{index:false,follow:false}} : {}),
  };
}

export default async function Page({searchParams}:PageProps) {
  const [data, query] = await Promise.all([getPublicData(),searchParams]);
  const params = new URLSearchParams();
  for (const [key,value] of Object.entries(query)) if (typeof value==='string') params.set(key,value);
  return <Platform initialData={data} initialRoute={destination(params)} />;
}
