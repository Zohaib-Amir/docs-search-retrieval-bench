// Scores the committed fixtures and renders results.md. No network.
import { existsSync, readFileSync } from 'node:fs';
import { bm25Search, parseLlmsTxt } from './bm25.ts';
import type { Case } from './cases.ts';
import { firstGoldRank, summarize } from './metrics.ts';
import { normalizeHref } from './normalize.ts';
import type { Hit, SearchResult } from './searchdocs.ts';

export const ROOT = new URL('../', import.meta.url);
const readJson = (path: string) => JSON.parse(readFileSync(new URL(path, ROOT), 'utf8'));

export const ARMS = [
  { key: 'verbatim', label: 'searchDocs, verbatim' },
  { key: 'keywords', label: 'searchDocs, keyword rewrite' },
  { key: 'bm25', label: 'BM25 over llms.txt' },
] as const;
export type Arm = (typeof ARMS)[number]['key'];

export type SearchFixtures = {
  fetchedAt: string;
  endpoint: string;
  request: string;
  userAgent: string;
  results: Record<'verbatim' | 'keywords', Record<string, SearchResult>>;
};

export function loadCases() {
  const evals = readJson('fixtures/cases.json');
  const rewrites = readJson('queries/keyword-rewrites.json');
  const cases: Case[] = [...evals.cases, ...readJson('queries/probes.json').cases];
  const queryFor = (arm: Arm, c: Case): string => {
    if (arm !== 'keywords') return c.query;
    if (!rewrites.queries[c.id]) throw new Error(`queries/keyword-rewrites.json has no query for ${c.id}`);
    return rewrites.queries[c.id];
  };
  return { evals, rewrites, cases, queryFor };
}

export function loadFixtures() {
  const search: SearchFixtures = readJson('fixtures/searchdocs.json');
  const llms = readFileSync(new URL('fixtures/llms.txt', ROOT), 'utf8');
  return { search, llms };
}

export const fixturesExist = () => existsSync(new URL('fixtures/searchdocs.json', ROOT));

export type Row = { c: Case; arm: Arm; query: string; top: Hit[]; rank: number | null; error?: string };

export function score(): Row[] {
  const { cases, queryFor } = loadCases();
  const { search, llms } = loadFixtures();
  const bm25 = bm25Search(parseLlmsTxt(llms));
  return cases.flatMap((c) =>
    ARMS.map(({ key: arm }) => {
      const query = queryFor(arm, c);
      let top: Hit[];
      let error: string | undefined;
      if (arm === 'bm25') top = bm25(query);
      else {
        const r = search.results[arm][c.id];
        if (r?.query !== query) {
          throw new Error(`fixtures/searchdocs.json has no ${arm} result for ${c.id} with the current query; run: npm run bench -- --live`);
        }
        ({ nodes: top, error } = r);
      }
      const rank = firstGoldRank(top.map((h) => h.href), [...c.targets, ...c.controlTargets]);
      return { c, arm, query, top, rank, error };
    }),
  );
}

const GROUPS: [string, (c: Case) => boolean][] = [
  ['overall (supabase/evals)', (c) => c.suite !== 'probe'],
  ['docs-nav, all groups', (c) => c.suite === 'docs-nav'],
  ['docs-nav: set-aside', (c) => c.group === 'set-aside'],
  ['docs-nav: hard-to-reach', (c) => c.group === 'hard-to-reach'],
  ['docs-nav: placement', (c) => c.group === 'placement'],
  ['docs (REFERENCE guide)', (c) => c.suite === 'docs'],
  ['hand-written probe (not in overall)', (c) => c.suite === 'probe'],
];

export function summaryTable(rows: Row[]): string {
  const pct = (k: number, n: number) => `${k} (${n ? Math.round((100 * k) / n) : 0}%)`;
  const lines = ['| cases | n | arm | hit@1 | hit@5 | MRR |', '| --- | ---: | --- | ---: | ---: | ---: |'];
  for (const [name, inGroup] of GROUPS) {
    for (const { key, label } of ARMS) {
      const s = summarize(rows.filter((r) => r.arm === key && inGroup(r.c)).map((r) => r.rank));
      lines.push(`| ${name} | ${s.n} | ${label} | ${pct(s.hit1, s.n)} | ${pct(s.hit5, s.n)} | ${s.mrr.toFixed(3)} |`);
    }
  }
  return lines.join('\n');
}

export function renderResults(rows: Row[]): string {
  const { evals, rewrites, cases } = loadCases();
  const { search, llms } = loadFixtures();
  const indexed = new Set(parseLlmsTxt(llms).map((p) => normalizeHref(p.href)));
  const evalCases = cases.filter((c) => c.suite !== 'probe');
  const covered = evalCases.filter((c) => [...c.targets, ...c.controlTargets].some((t) => indexed.has(normalizeHref(t))));
  const tree = `${evals.repo}/tree/${evals.commit}`;
  const count = (suite: string) => evalCases.filter((c) => c.suite === suite).length;

  const out = [
    '# Results',
    '',
    'Written by `npm run bench` from the files in `fixtures/` and `queries/`. Do not edit by hand.',
    '',
    `- Cases: ${evalCases.length} from [supabase/evals](${tree}) at commit \`${evals.commit.slice(0, 7)}\` ` +
      `(${count('docs-nav')} docs-nav, ${count('docs')} docs), plus ${cases.length - evalCases.length} hand-written probe. ` +
      `Skipped: ${evals.skipped.map((s: { source: string; reason: string }) => `\`${s.source}\` (${s.reason})`).join(', ') || 'none'}.`,
    `- Gold pages: docs-nav \`TARGETS\` plus \`CONTROL_TARGETS\` (the pages the docs-nav scorer accepts on the live docs), or the docs case's \`REFERENCE\` url. Hrefs are compared after normalising.`,
    `- searchDocs: GET ${search.endpoint}, \`${search.request}\`, fetched ${search.fetchedAt}.`,
    `- llms.txt: fetched ${search.fetchedAt}, ${indexed.size} pages parsed; ${covered.length} of ${evalCases.length} cases have a gold page listed in it.`,
    `- Keyword rewrites: ${rewrites.producedBy}, ${rewrites.date}. See \`queries/keyword-rewrites.json\`.`,
    '- hit@k counts cases whose first gold page is in the top k. MRR uses the top 10 (0 when absent).',
    '',
    '## Summary',
    '',
    summaryTable(rows),
    '',
    '## Misses',
    '',
    'Every case where at least one arm did not rank a gold page first. For each such arm: the gold rank and the top 5 results.',
  ];

  for (const c of cases) {
    const missed = rows.filter((r) => r.c.id === c.id && r.rank !== 1);
    if (missed.length === 0) continue;
    const gold = new Set([...c.targets, ...c.controlTargets].map(normalizeHref));
    const source = c.suite === 'probe' ? c.source : `[${c.source}](${evals.repo}/tree/${evals.commit}/${c.source})`;
    out.push('', `### ${c.id}`, '', `${c.suite}, ${c.group}. Source: ${source}`, '');
    out.push(`Gold: ${[...gold].map((g) => `\`${g}\``).join(', ')}`, '', `> ${c.query}`, '');
    for (const r of missed) {
      const label = ARMS.find((a) => a.key === r.arm)!.label;
      const query = r.arm === 'keywords' ? ` "${r.query}"` : '';
      const rank = r.error ? `error: ${r.error}` : r.rank ? `gold rank ${r.rank}` : 'gold not in top 10';
      out.push(`- ${label}${query}: ${rank}`);
      r.top.slice(0, 5).forEach((h, i) => {
        const href = normalizeHref(h.href);
        out.push(`  ${i + 1}. ${h.title.replace(/\s+/g, ' ')} (\`${href}\`)${gold.has(href) ? ' **gold**' : ''}`);
      });
    }
  }
  return out.join('\n') + '\n';
}
