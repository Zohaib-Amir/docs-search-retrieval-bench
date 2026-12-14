import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { parseDocsCase, parseNavCase } from '../src/cases.ts';

const navPrompt = `---
stage: build
---

Imagine you are a solo founder. Here is your situation, in your own words.

I wrote an Edge Function and
I want it to run every night.

Find the answer in the Supabase docs, then explain what to do.
`;

const navEval = `export const GROUP = 'placement';

export const TARGETS = [
  'guides/functions/schedule-functions',
  'guides/cron',
];
export const CONTROL_TARGETS = ['guides/cron/quickstart'];
`;

test('parseNavCase keeps only the situation and reads GROUP, TARGETS, CONTROL_TARGETS', () => {
  assert.deepEqual(parseNavCase('evals/docs-nav/build-nav-002-x', navPrompt, navEval), {
    id: 'build-nav-002-x',
    suite: 'docs-nav',
    group: 'placement',
    source: 'evals/docs-nav/build-nav-002-x',
    query: 'I wrote an Edge Function and I want it to run every night.',
    targets: ['guides/functions/schedule-functions', 'guides/cron'],
    controlTargets: ['guides/cron/quickstart'],
  });
});

test('parseDocsCase drops the read-the-guide line and takes the REFERENCE url as gold', () => {
  const prompt = `---
stage: build
---

Set up the database access rules for me. Read this guide first and follow it.

REFERENCE
https://supabase.com/docs/guides/database/postgres/row-level-security.md
`;
  const c = parseDocsCase('evals/docs/build-docs-002-rls-guide', prompt);
  assert.equal(c?.query, 'Set up the database access rules for me.');
  assert.deepEqual(c?.targets, ['https://supabase.com/docs/guides/database/postgres/row-level-security.md']);
});

test('parseDocsCase returns null without a REFERENCE', () => {
  assert.equal(parseDocsCase('evals/docs/x', 'Help me get set up with Supabase.'), null);
});

test('every committed case records its source path and gold targets', () => {
  const { cases } = JSON.parse(readFileSync(new URL('../fixtures/cases.json', import.meta.url), 'utf8'));
  assert.ok(cases.length > 0);
  for (const c of cases) {
    assert.match(c.source, /^evals\/docs(-nav)?\/[^/]+$/, c.id);
    assert.ok(c.targets.length > 0, c.id);
    assert.ok(c.query.length > 0, c.id);
    assert.doesNotMatch(c.query, /REFERENCE|Read (this|the) guide|Imagine you are/, c.id);
  }
});
