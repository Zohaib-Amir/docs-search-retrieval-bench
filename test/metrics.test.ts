import assert from 'node:assert/strict';
import { test } from 'node:test';
import { bm25Search, parseLlmsTxt, tokenize } from '../src/bm25.ts';
import { firstGoldRank, summarize } from '../src/metrics.ts';
import { rateLimit } from '../src/searchdocs.ts';

const returned = [
  'https://supabase.com/docs/guides/local-development/testing/pgtap-extended',
  'https://supabase.com/docs/guides/database/postgres/row-level-security',
  'https://supabase.com/docs/guides/auth/auth-hooks',
];

test('firstGoldRank is 1-based and compares normalised hrefs', () => {
  assert.equal(firstGoldRank(returned, ['guides/database/postgres/row-level-security']), 2);
  assert.equal(firstGoldRank(returned, ['https://supabase.com/docs/guides/auth/auth-hooks.md']), 3);
});

test('firstGoldRank takes the best of several gold pages', () => {
  assert.equal(firstGoldRank(returned, ['guides/auth/auth-hooks', 'guides/local-development/testing/pgtap-extended']), 1);
});

test('firstGoldRank is null when no gold page is returned', () => {
  assert.equal(firstGoldRank(returned, ['guides/cron']), null);
  assert.equal(firstGoldRank([], ['guides/cron']), null);
});

test('summarize counts hit@1 and hit@5 and averages reciprocal rank', () => {
  const s = summarize([1, 2, 5, 6, null]);
  assert.deepEqual({ n: s.n, hit1: s.hit1, hit5: s.hit5 }, { n: 5, hit1: 1, hit5: 3 });
  assert.ok(Math.abs(s.mrr - (1 + 1 / 2 + 1 / 5 + 1 / 6) / 5) < 1e-12);
});

test('summarize of no cases is all zeros', () => {
  assert.deepEqual(summarize([]), { n: 0, hit1: 0, hit5: 0, mrr: 0 });
});

test('parseLlmsTxt reads "- [Title](url)" lines and skips the rest', () => {
  const pages = parseLlmsTxt(
    '# Supabase Docs\n- [Cron](https://supabase.com/docs/guides/cron.md)\n' +
      '- [Database](https://supabase.com/database.md): dedicated Postgres\nplain text\n',
  );
  assert.deepEqual(pages, [
    { title: 'Cron', href: 'https://supabase.com/docs/guides/cron.md' },
    { title: 'Database: dedicated Postgres', href: 'https://supabase.com/database.md' },
  ]);
});

test('tokenize lowercases, drops stopwords and a plural s', () => {
  assert.deepEqual(tokenize('How do I schedule my Edge Functions?'), ['schedule', 'edge', 'function']);
});

test('bm25Search ranks the page whose title and path match the query', () => {
  const search = bm25Search(
    parseLlmsTxt(
      '- [Scheduling Edge Functions](https://supabase.com/docs/guides/functions/schedule-functions.md)\n' +
        '- [Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security.md)\n' +
        '- [Cron](https://supabase.com/docs/guides/cron.md)\n',
    ),
  );
  assert.equal(search('run my edge function on a schedule')[0].title, 'Scheduling Edge Functions');
  assert.equal(search('row level security policy')[0].title, 'Row Level Security');
  assert.deepEqual(search('nothing matches here'), []);
});

test('rateLimit spaces calls at least the given interval apart', async () => {
  const times: number[] = [];
  const call = rateLimit(async () => void times.push(Date.now()), 100);
  await call();
  await call();
  await call();
  assert.ok(times[1] - times[0] >= 95 && times[2] - times[1] >= 95, String(times));
});
