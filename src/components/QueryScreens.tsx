'use client';

import { useSearchParams } from 'next/navigation';
import { normaliseOrderCode } from '@/lib/tickets/codes';
import { CheckoutScreen } from './checkout/CheckoutScreen';
import { LookupForm } from './order/LookupForm';
import { OrderScreen } from './order/OrderScreen';
import { EmailPreview } from './order/EmailPreview';
import { TicketScreen } from './order/TicketScreen';

export function CheckoutQuery() {
  const query = useSearchParams();
  return <CheckoutScreen slug={query.get('event') ?? ''} />;
}

export function LookupQuery() {
  const query = useSearchParams();
  return <LookupForm initialCode={query.get('code')?.slice(0, 20) ?? ''} />;
}

export function OrderQuery({ raw, email = false }: { raw: string; email?: boolean }) {
  const query = useSearchParams();
  const value = raw === 'view' ? (query.get('code') ?? '') : raw;
  const code = normaliseOrderCode(value) ?? value;
  return email ? <EmailPreview code={code} /> : <OrderScreen code={code} fresh={query.get('new') === '1'} />;
}

export function TicketQuery({ token }: { token: string }) {
  const query = useSearchParams();
  return <TicketScreen token={token === 'view' ? (query.get('token') ?? '') : token} />;
}
