// Sends a searchDocs query the way the search_docs tool in supabase/mcp does:
// a GET to the Content API GraphQL endpoint with the query in ?query=
// (packages/mcp-server-supabase/src/content-api/graphql.ts). Ranking is a black box to us.
export const USER_AGENT = 'docs-search-retrieval-bench/0.1.0';
export const ENDPOINT = 'https://supabase.com/docs/api/graphql';
export const LIMIT = 10;

export type Hit = { title: string; href: string };
export type SearchResult = { query: string; nodes: Hit[]; error?: string };

export function graphqlFor(query: string): string {
  return `{ searchDocs(query: ${JSON.stringify(query)}, limit: ${LIMIT}) { nodes { title href } } }`;
}

export async function searchDocs(query: string): Promise<SearchResult> {
  const url = new URL(ENDPOINT);
  url.searchParams.set('query', graphqlFor(query));
  const res = await fetch(url, { headers: { 'User-Agent': USER_AGENT, Accept: 'application/json' } });
  if (!res.ok) return { query, nodes: [], error: `HTTP ${res.status}` };
  const json = (await res.json()) as {
    data?: { searchDocs?: { nodes?: Hit[] } | null };
    errors?: { message: string }[];
  };
  if (json.errors?.length) return { query, nodes: [], error: json.errors.map((e) => e.message).join('; ') };
  const nodes = (json.data?.searchDocs?.nodes ?? []).map(({ title, href }) => ({ title, href }));
  return { query, nodes };
}

// Returns a wrapper that starts calls at least `ms` apart.
export function rateLimit<A extends unknown[], R>(fn: (...args: A) => Promise<R>, ms: number) {
  let next = 0;
  return async (...args: A): Promise<R> => {
    const wait = next - Date.now();
    if (wait > 0) await new Promise((r) => setTimeout(r, wait));
    next = Date.now() + ms;
    return fn(...args);
  };
}
