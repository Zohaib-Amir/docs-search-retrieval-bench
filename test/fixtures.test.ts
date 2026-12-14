import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { ROOT, loadCases, renderResults, score } from '../src/score.ts';

test('re-scoring the committed fixtures reproduces results.md exactly', () => {
  const committed = readFileSync(new URL('results.md', ROOT), 'utf8');
  assert.equal(renderResults(score()), committed);
});

test('every case has a keyword rewrite and the rewrites record how they were made', () => {
  const { cases, rewrites, queryFor } = loadCases();
  assert.ok(rewrites.producedBy && rewrites.date && rewrites.prompt);
  for (const c of cases) assert.ok(queryFor('keywords', c).length > 0, c.id);
});
