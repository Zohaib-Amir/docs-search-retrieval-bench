import { normalizeHref } from './normalize.ts';

// 1-based position of the first returned href that matches a gold page, or null.
export function firstGoldRank(hrefs: string[], gold: string[]): number | null {
  const wanted = new Set(gold.map(normalizeHref));
  const i = hrefs.findIndex((h) => wanted.has(normalizeHref(h)));
  return i === -1 ? null : i + 1;
}

export type Summary = { n: number; hit1: number; hit5: number; mrr: number };

// hit1 and hit5 are counts; mrr is the mean reciprocal rank (0 when no gold page was returned).
export function summarize(ranks: (number | null)[]): Summary {
  return {
    n: ranks.length,
    hit1: ranks.filter((r) => r === 1).length,
    hit5: ranks.filter((r) => r !== null && r <= 5).length,
    mrr: ranks.length === 0 ? 0 : ranks.reduce<number>((s, r) => s + (r ? 1 / r : 0), 0) / ranks.length,
  };
}
