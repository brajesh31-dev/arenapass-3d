export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export function siteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/+$/, '');
  return basePath ? `https://brajesh31-dev.github.io${basePath}` : 'http://localhost:3000';
}

// Next links add basePath automatically. External links and browser history need it explicitly.
export function orderPath(code: string, email = false, fresh = false) {
  const suffix = email ? '/email' : '';
  return basePath
    ? `/orders/view${suffix}/?code=${encodeURIComponent(code)}${fresh ? '&new=1' : ''}`
    : `/orders/${code}${suffix}${fresh ? '?new=1' : ''}`;
}

export function ticketPath(token: string) {
  return basePath ? `/tickets/view/?token=${encodeURIComponent(token)}` : `/tickets/${token}`;
}
