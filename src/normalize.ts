// Turns a docs URL or path into the form docs-nav TARGETS use, e.g.
// https://supabase.com/docs/guides/database/tables.md#x?y -> guides/database/tables
// Mirrors docsPath() in supabase/evals evals/docs-nav/lib/navigation.ts.
export function normalizeHref(href: string): string {
  const url = new URL(href.trim(), 'https://supabase.com');
  const path = url.pathname
    .replace(/^\/docs\//, '/')
    .replace(/\.md$/, '')
    .replace(/^\/+|\/+$/g, '');
  return url.host === 'supabase.com' ? path : `${url.host}/${path}`;
}
