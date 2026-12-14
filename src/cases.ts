// Builds fixtures/cases.json from the docs-nav and docs suites in supabase/evals
// at a pinned commit. Run with `npm run cases`; the benchmark only reads the output.
import { writeFileSync } from 'node:fs';
import { USER_AGENT } from './searchdocs.ts';

const EVALS_REPO = 'https://github.com/supabase/evals';
const EVALS_COMMIT = '56dbb44b4a0c3750fd47c9747d3677fb9e11f775';

export type Case = {
  id: string;
  suite: 'docs-nav' | 'docs' | 'probe';
  group: string;
  source: string; // folder in supabase/evals, or a note for hand-written probes
  query: string; // the user's situation text, verbatim apart from whitespace
  targets: string[]; // TARGETS (docs-nav) or the REFERENCE url (docs)
  controlTargets: string[]; // CONTROL_TARGETS (docs-nav only)
};

const squash = (text: string) => text.replace(/\s+/g, ' ').trim();
const body = (prompt: string) => prompt.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '').trim();

function stringArray(evalTs: string, name: string): string[] {
  const m = evalTs.match(new RegExp(`export const ${name} = \\[([\\s\\S]*?)\\]`));
  return m ? [...m[1].matchAll(/'([^']+)'/g)].map((x) => x[1]) : [];
}

// docs-nav PROMPT.md: persona frame, then the situation, then "Find the answer in
// the Supabase docs, then explain what to do." The situation is what we search with.
export function parseNavCase(dir: string, prompt: string, evalTs: string): Case {
  const situation = body(prompt)
    .split('Here is your situation, in your own words.')[1]
    ?.split('Find the answer in the Supabase docs')[0];
  const group = evalTs.match(/export const GROUP = '([^']+)'/)?.[1];
  const targets = stringArray(evalTs, 'TARGETS');
  if (!situation || !group || targets.length === 0) throw new Error(`cannot parse ${dir}`);
  return {
    id: dir.split('/').pop()!,
    suite: 'docs-nav',
    group,
    source: dir,
    query: squash(situation),
    targets,
    controlTargets: stringArray(evalTs, 'CONTROL_TARGETS'),
  };
}

// docs PROMPT.md: a product request, a "Read the guide ..." instruction, then
// REFERENCE and the guide url. Returns null when there is no REFERENCE.
export function parseDocsCase(dir: string, prompt: string): Case | null {
  const [request, reference] = body(prompt).split(/^REFERENCE\s*$/m);
  const url = reference?.match(/https:\/\/\S+/)?.[0];
  if (!url) return null;
  const query = squash(request).replace(/\s*Read (this|the) guide[^.]*\./g, '').trim();
  return { id: dir.split('/').pop()!, suite: 'docs', group: 'docs', source: dir, query, targets: [url], controlTargets: [] };
}

async function get(url: string): Promise<Response> {
  const res = await fetch(url, { headers: { 'User-Agent': USER_AGENT } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res;
}

async function main() {
  const raw = (path: string) =>
    get(`https://raw.githubusercontent.com/supabase/evals/${EVALS_COMMIT}/${path}`).then((r) => r.text());
  const tree = (await (
    await get(`https://api.github.com/repos/supabase/evals/git/trees/${EVALS_COMMIT}?recursive=1`)
  ).json()) as { tree: { path: string }[] };
  const prompts = tree.tree.map((t) => t.path).filter((p) => /^evals\/docs(-nav)?\/[^/]+\/PROMPT\.md$/.test(p));
  const cases: Case[] = [];
  const skipped: { source: string; reason: string }[] = [];
  for (const path of prompts.sort()) {
    const dir = path.replace(/\/PROMPT\.md$/, '');
    if (dir.startsWith('evals/docs-nav/')) {
      cases.push(parseNavCase(dir, await raw(path), await raw(`${dir}/EVAL.ts`)));
    } else {
      const c = parseDocsCase(dir, await raw(path));
      if (c) cases.push(c);
      else skipped.push({ source: dir, reason: 'PROMPT.md has no REFERENCE url' });
    }
  }
  const out = { repo: EVALS_REPO, commit: EVALS_COMMIT, license: 'Apache-2.0', cases, skipped };
  writeFileSync('fixtures/cases.json', JSON.stringify(out, null, 2) + '\n');
  console.log(`wrote fixtures/cases.json: ${cases.length} cases, ${skipped.length} skipped`);
}

if (process.argv[1]?.replace(/\\/g, '/').endsWith('src/cases.ts')) await main();
