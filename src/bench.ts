// npm run bench            re-scores the committed fixtures (no network) and writes results.md
// npm run bench -- --live  refetches llms.txt and every searchDocs query first, 1 request/second
import { writeFileSync } from 'node:fs';
import { ENDPOINT, USER_AGENT, graphqlFor, rateLimit, searchDocs } from './searchdocs.ts';
import type { SearchFixtures } from './score.ts';
import { ROOT, fixturesExist, loadCases, renderResults, score, summaryTable } from './score.ts';

async function refresh() {
  const { cases, queryFor } = loadCases();
  const slot = rateLimit(async () => {}, 1000);
  await slot();
  const res = await fetch('https://supabase.com/llms.txt', { headers: { 'User-Agent': USER_AGENT } });
  if (!res.ok) throw new Error(`llms.txt: HTTP ${res.status}`);
  const llms = await res.text();
  const results: SearchFixtures['results'] = { verbatim: {}, keywords: {} };
  let errors = 0;
  for (const c of cases) {
    for (const arm of ['verbatim', 'keywords'] as const) {
      await slot();
      let r = await searchDocs(queryFor(arm, c));
      if (r.error) {
        // One retry: a 500 seen on a first run did not reproduce when re-sent.
        await new Promise((ok) => setTimeout(ok, 5000));
        r = await searchDocs(queryFor(arm, c));
        if (r.error) errors++;
      }
      results[arm][c.id] = r;
    }
    process.stdout.write('.');
  }
  const fixtures: SearchFixtures = {
    fetchedAt: new Date().toLocaleDateString('en-CA'), // local YYYY-MM-DD
    endpoint: ENDPOINT,
    request: graphqlFor('<query>'),
    userAgent: USER_AGENT,
    results,
  };
  writeFileSync(new URL('fixtures/llms.txt', ROOT), llms);
  writeFileSync(new URL('fixtures/searchdocs.json', ROOT), JSON.stringify(fixtures, null, 2) + '\n');
  console.log(`\nrefetched ${cases.length * 2} searchDocs queries (${errors} errors) and llms.txt`);
}

const started = performance.now();
if (process.argv.includes('--live')) await refresh();
else if (!fixturesExist()) throw new Error('fixtures/searchdocs.json is missing; run: npm run bench -- --live');
const rows = score();
writeFileSync(new URL('results.md', ROOT), renderResults(rows));
console.log(summaryTable(rows));
console.log(`\nwrote results.md (${rows.length} case x arm rows) in ${Math.round(performance.now() - started)} ms`);
