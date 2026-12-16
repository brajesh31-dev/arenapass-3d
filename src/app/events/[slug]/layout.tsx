import { SAMPLE_EVENTS } from '@/lib/events/samples';

export function generateStaticParams() {
  return SAMPLE_EVENTS.map(({ slug }) => ({ slug }));
}

export default function EventLayout({ children }: LayoutProps<'/events/[slug]'>) {
  return children;
}
