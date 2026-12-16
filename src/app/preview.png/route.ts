import { brand } from '@/config/brand';
import { ogImage } from '@/lib/og';

export function GET() {
  return ogImage({
    kicker: brand.appName,
    title: 'Every seat. Every view. Before you buy.',
    sub: 'Choose your seat in 3D and see the view from it.',
  });
}

export const dynamic = 'force-static';
