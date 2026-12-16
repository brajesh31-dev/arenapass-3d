'use client';
import { useSearchParams } from 'next/navigation';
import type { DeepLink } from '@/components/picker/PickerApp';
import { EventScreen } from '@/components/picker/EventScreen';
const int = (v: string | string[] | undefined) => {
  const n = Number(Array.isArray(v) ? v[0] : v);
  return Number.isInteger(n) && n > 0 ? n : undefined;
};

export function EventQuery({ slug }: { slug: string }) {
  const q = Object.fromEntries(useSearchParams());
  const deepLink: DeepLink = {
    stand: typeof q.stand === 'string' ? q.stand : undefined,
    block: int(q.block),
    row: int(q.row),
    seat: int(q.seat),
    box: int(q.box),
    chair: int(q.chair),
  };
  return <EventScreen slug={slug} deepLink={deepLink} />;
}
