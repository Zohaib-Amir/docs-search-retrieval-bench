// Lexical baseline: BM25 over the page titles and paths listed in llms.txt.
// A stand-in for an agent that picks pages from the index without a search tool.
import { normalizeHref } from './normalize.ts';

export type Page = { title: string; href: string };

const STOPWORDS = new Set(
  ('a an and are as at be but by can do does for from has have how i if in into is it its me my no not of on ' +
    'or our so that the their them then there these they this to up us was we what when where which who why ' +
    'will with without you your just want need dont don t s m ll ve re')
    .split(' '),
);

export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length > 1 && !STOPWORDS.has(w))
    .map((w) => (w.length > 3 && w.endsWith('s') && !w.endsWith('ss') ? w.slice(0, -1) : w));
}

// Lines look like "- [Title](https://supabase.com/docs/guides/x.md)" with an optional ": description".
export function parseLlmsTxt(text: string): Page[] {
  const pages = new Map<string, Page>();
  for (const m of text.matchAll(/^- \[([^\]]+)\]\((https?:\/\/[^)\s]+)\)(?::\s*(.*))?$/gm)) {
    const title = m[3] ? `${m[1]}: ${m[3]}` : m[1];
    if (!pages.has(m[2])) pages.set(m[2], { title, href: m[2] });
  }
  return [...pages.values()];
}

export function bm25Search(pages: Page[], k1 = 1.2, b = 0.75) {
  const docs = pages.map((p) => tokenize(`${p.title} ${normalizeHref(p.href)}`));
  const avgLen = docs.reduce((s, d) => s + d.length, 0) / docs.length;
  const df = new Map<string, number>();
  for (const d of docs) for (const w of new Set(d)) df.set(w, (df.get(w) ?? 0) + 1);

  return (query: string, limit = 10): Page[] => {
    const terms = [...new Set(tokenize(query))].filter((w) => df.has(w));
    return docs
      .map((d, i) => {
        let score = 0;
        for (const w of terms) {
          const tf = d.filter((x) => x === w).length;
          if (tf === 0) continue;
          const idf = Math.log(1 + (docs.length - df.get(w)! + 0.5) / (df.get(w)! + 0.5));
          score += (idf * tf * (k1 + 1)) / (tf + k1 * (1 - b + (b * d.length) / avgLen));
        }
        return { i, score };
      })
      .filter((x) => x.score > 0)
      .sort((x, y) => y.score - x.score || x.i - y.i)
      .slice(0, limit)
      .map((x) => pages[x.i]);
  };
}
