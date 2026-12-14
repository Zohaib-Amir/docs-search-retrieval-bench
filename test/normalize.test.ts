import assert from 'node:assert/strict';
import { test } from 'node:test';
import { normalizeHref } from '../src/normalize.ts';

test('drops https://supabase.com/docs/', () => {
  assert.equal(normalizeHref('https://supabase.com/docs/guides/functions/schedule-functions'), 'guides/functions/schedule-functions');
});

test('drops a .md suffix', () => {
  assert.equal(normalizeHref('https://supabase.com/docs/guides/database/tables.md'), 'guides/database/tables');
});

test('drops the query string', () => {
  assert.equal(
    normalizeHref('https://supabase.com/docs/guides/observability/advisors?queryGroups=lint&lint=0007_policy_exists_rls_disabled'),
    'guides/observability/advisors',
  );
});

test('drops the anchor', () => {
  assert.equal(normalizeHref('https://supabase.com/docs/guides/auth/jwts#verifying-a-jwt'), 'guides/auth/jwts');
});

test('drops .md, query and anchor together', () => {
  assert.equal(normalizeHref('https://supabase.com/docs/guides/auth/jwts.md?x=1#top'), 'guides/auth/jwts');
});

test('leaves a docs-nav TARGETS path unchanged', () => {
  assert.equal(normalizeHref('guides/cron/quickstart'), 'guides/cron/quickstart');
});

test('accepts a site-relative /docs/ path and a trailing slash', () => {
  assert.equal(normalizeHref('/docs/guides/cron/'), 'guides/cron');
});

test('keeps non-docs pages distinct from docs pages', () => {
  assert.equal(normalizeHref('https://supabase.com/kb/troubleshooting/x-1d5783'), 'kb/troubleshooting/x-1d5783');
  assert.equal(normalizeHref('https://example.com/docs/guides/cron'), 'example.com/guides/cron');
});
