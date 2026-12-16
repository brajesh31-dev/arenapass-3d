import { siteUrl } from '@/lib/site-url';
import { Suspense } from 'react';
import { EventQuery } from '@/components/picker/EventQuery';
import type { Metadata } from 'next';
import { SAMPLE_EVENTS } from '@/lib/events/samples';

export async function generateMetadata({ params }: PageProps<'/events/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const def = SAMPLE_EVENTS.find((e) => e.slug === slug);
  if (!def) return {};
  const title = `${def.homeTeam} v ${def.awayTeam}`;
  const images = [`${siteUrl()}/events/${slug}/preview.png`];
  return { title, openGraph: { title, images }, twitter: { card: 'summary_large_image', title, images } };
}

/** The seat picker. The event comes from the visitor's browser (the data store), so it loads client-side. */
export default async function EventPage({ params }: PageProps<'/events/[slug]'>) {
  const { slug } = await params;
  return (
    <Suspense>
      <EventQuery slug={slug} />
    </Suspense>
  );
}
