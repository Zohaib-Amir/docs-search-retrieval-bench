# docs-search-retrieval-bench

Checks whether the public Supabase docs search returns the right page for a task described in the user's own words.

The `search_docs` tool in [supabase/mcp](https://github.com/supabase/mcp) sends a GraphQL `searchDocs` query to https://supabase.com/docs/api/graphql. This script sends the same GET (`limit: 10`) for 79 cases from [supabase/evals](https://github.com/supabase/evals) (Apache-2.0, see NOTICE). Those cases were written for other evals: `docs-nav` tests link-following with no search, `docs` tests whether a handed guide leads to working code. Their `TARGETS`, `CONTROL_TARGETS` and `REFERENCE` urls are the gold pages. searchDocs ranking is treated as a black box.

Arms: searchDocs with the situation text verbatim; searchDocs with a keyword rewrite written once by claude-opus-5-5 from the situation text alone (`queries/keyword-rewrites.json` records how; the benchmark never calls a model); BM25 over the titles and paths in https://supabase.com/llms.txt.

## Run

Node 22.6+, no dependencies, no keys.

```
npm i && npm run bench     # offline: re-scores fixtures/, writes results.md
npm test                   # normalisation, metrics, parsing; results.md must reproduce
npm run bench -- --live    # refetches llms.txt and searchDocs, 1 request/second
npm run cases              # rebuilds fixtures/cases.json from the pinned evals commit
```

## Output

`results.md`: hit@1, hit@5 and MRR per arm, overall and per group, with n; then each miss with its query, gold pages and top 5 results. On the 2026-12-15 fixtures, hit@5 is 39/79 verbatim, 68/79 rewritten, 10/79 for BM25. A hand-written probe, scored separately, shows the error "new row violates row-level security policy for table" ranking "Advanced pgTAP Testing" above "Row Level Security".

## Rough edges

- Many tasks have several good pages, so hit rates are approximate.
- Small groups; one model's rewrites.
- BM25 only sees the verbatim text.
- Live results shift as docs change.
- Next, with access: score real agent queries from search logs; gate on hit@5 drops.
