import { brand } from '@/config/brand';
import { SAMPLE_EVENTS } from '@/lib/events/samples';
import { ogImage } from '@/lib/og';

export function generateStaticParams() {
  return SAMPLE_EVENTS.map(({ slug }) => ({ slug }));
}

/** The fixture over the stadium (no date: sample dates are counted from each visitor's first visit). */
export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const def = SAMPLE_EVENTS.find((e) => e.slug === slug);
  return ogImage(
    def
      ? {
          kicker: `${def.competition} · ${brand.name}`,
          title: `${def.homeTeam} v ${def.awayTeam}`,
          sub: 'Choose your seat in 3D and see the view from it.',
        }
      : {
          kicker: brand.name,
          title: 'Every seat. Every view. Before you buy.',
          sub: 'Choose your seat in 3D and see the view from it.',
        },
  );
}

export const dynamic = 'force-static';
