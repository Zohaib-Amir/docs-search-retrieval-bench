# Results

Written by `npm run bench` from the files in `fixtures/` and `queries/`. Do not edit by hand.

- Cases: 79 from [supabase/evals](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775) at commit `56dbb44` (35 docs-nav, 44 docs), plus 1 hand-written probe. Skipped: `evals/docs/build-docs-001-homepage-quickstart` (PROMPT.md has no REFERENCE url).
- Gold pages: docs-nav `TARGETS` plus `CONTROL_TARGETS` (the pages the docs-nav scorer accepts on the live docs), or the docs case's `REFERENCE` url. Hrefs are compared after normalising.
- searchDocs: GET https://supabase.com/docs/api/graphql, `{ searchDocs(query: "<query>", limit: 10) { nodes { title href } } }`, fetched 2026-12-15.
- llms.txt: fetched 2026-12-15, 959 pages parsed; 78 of 79 cases have a gold page listed in it.
- Keyword rewrites: claude-opus-5-5, run once as a Claude Code subagent, 2026-12-15. See `queries/keyword-rewrites.json`.
- hit@k counts cases whose first gold page is in the top k. MRR uses the top 10 (0 when absent).

## Summary

| cases | n | arm | hit@1 | hit@5 | MRR |
| --- | ---: | --- | ---: | ---: | ---: |
| overall (supabase/evals) | 79 | searchDocs, verbatim | 12 (15%) | 39 (49%) | 0.276 |
| overall (supabase/evals) | 79 | searchDocs, keyword rewrite | 46 (58%) | 68 (86%) | 0.696 |
| overall (supabase/evals) | 79 | BM25 over llms.txt | 5 (6%) | 10 (13%) | 0.100 |
| docs-nav, all groups | 35 | searchDocs, verbatim | 9 (26%) | 24 (69%) | 0.408 |
| docs-nav, all groups | 35 | searchDocs, keyword rewrite | 23 (66%) | 32 (91%) | 0.768 |
| docs-nav, all groups | 35 | BM25 over llms.txt | 1 (3%) | 3 (9%) | 0.069 |
| docs-nav: set-aside | 24 | searchDocs, verbatim | 7 (29%) | 18 (75%) | 0.449 |
| docs-nav: set-aside | 24 | searchDocs, keyword rewrite | 15 (63%) | 23 (96%) | 0.772 |
| docs-nav: set-aside | 24 | BM25 over llms.txt | 1 (4%) | 2 (8%) | 0.067 |
| docs-nav: hard-to-reach | 4 | searchDocs, verbatim | 2 (50%) | 4 (100%) | 0.708 |
| docs-nav: hard-to-reach | 4 | searchDocs, keyword rewrite | 3 (75%) | 4 (100%) | 0.833 |
| docs-nav: hard-to-reach | 4 | BM25 over llms.txt | 0 (0%) | 1 (25%) | 0.167 |
| docs-nav: placement | 7 | searchDocs, verbatim | 0 (0%) | 2 (29%) | 0.095 |
| docs-nav: placement | 7 | searchDocs, keyword rewrite | 5 (71%) | 5 (71%) | 0.714 |
| docs-nav: placement | 7 | BM25 over llms.txt | 0 (0%) | 0 (0%) | 0.020 |
| docs (REFERENCE guide) | 44 | searchDocs, verbatim | 3 (7%) | 15 (34%) | 0.170 |
| docs (REFERENCE guide) | 44 | searchDocs, keyword rewrite | 23 (52%) | 36 (82%) | 0.638 |
| docs (REFERENCE guide) | 44 | BM25 over llms.txt | 4 (9%) | 7 (16%) | 0.124 |
| hand-written probe (not in overall) | 1 | searchDocs, verbatim | 0 (0%) | 1 (100%) | 0.500 |
| hand-written probe (not in overall) | 1 | searchDocs, keyword rewrite | 1 (100%) | 1 (100%) | 1.000 |
| hand-written probe (not in overall) | 1 | BM25 over llms.txt | 1 (100%) | 1 (100%) | 1.000 |

## Misses

Every case where at least one arm did not rank a gold page first. For each such arm: the gold rank and the top 5 results.

### build-nav-002-nightly-function

docs-nav, hard-to-reach. Source: [evals/docs-nav/build-nav-002-nightly-function](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs-nav/build-nav-002-nightly-function)

Gold: `guides/functions/schedule-functions`

> I'm building my SaaS on my own. I wrote an Edge Function that cleans up expired trial accounts, and right now I run it by hand. I want it to run by itself every night at 2am, but I don't know if Supabase has anything built in for that.

- searchDocs, verbatim: gold rank 3
  1. Self-Hosted Functions (`guides/self-hosting/self-hosted-functions`)
  2. Edge Functions Architecture (`guides/functions/architecture`)
  3. Scheduling Edge Functions (`guides/functions/schedule-functions`) **gold**
  4. Cron (`guides/cron`)
  5. Deploy to Production (`guides/functions/deploy`)
- BM25 over llms.txt: gold rank 6
  1. Edge Functions (`edge-functions`)
  2. Writing Supabase Edge Functions (`guides/ai-tools/ai-prompts/edge-functions`)
  3. Account Setup (`guides/platform/aws-marketplace/account-setup`)
  4. Edge Functions (`guides/functions`)
  5. Dart Edge (`guides/functions/dart-edge`)

### build-nav-011-prove-tenants-are-isolated

docs-nav, placement. Source: [evals/docs-nav/build-nav-011-prove-tenants-are-isolated](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs-nav/build-nav-011-prove-tenants-are-isolated)

Gold: `guides/database/postgres/testing-row-level-security`, `guides/local-development/testing/overview`

> Our app is multi-tenant. I wrote access rules in the database so users only see rows that belong to their own company. Before every deploy, I want CI to prove that a user from one company can't read another company's rows. I don't know what tool can check rules that live inside Postgres.

- searchDocs, verbatim: gold not in top 10
  1. Multi-Factor Authentication (`guides/auth/auth-mfa`)
  2. The Supabase way to build (`guides/getting-started/the-supabase-way-to-build`)
  3. Postgres Roles (`guides/database/postgres/roles`)
  4. Row Level Security (`guides/database/postgres/row-level-security`)
  5. Features (`guides/getting-started/features`)
- BM25 over llms.txt: gold rank 7
  1. Member access rules (`guides/platform/database-token-access/member-access-rules`)
  2. Before User Created Hook (`guides/auth/auth-hooks/before-user-created-hook`)
  3. Database: dedicated Postgres, usable on its own with any Postgres client or ORM (`database`)
  4. Row Level Security (`guides/database/postgres/row-level-security`)
  5. Select first row for each group in Postgres (`guides/database/postgres/first-row-in-group`)

### build-nav-012-work-after-response

docs-nav, set-aside. Source: [evals/docs-nav/build-nav-012-work-after-response](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs-nav/build-nav-012-work-after-response)

Gold: `guides/functions/background-tasks`

> My Edge Function handles a signup form. I want to send the response back to the user right away, then keep going: send a welcome email and push an event to our analytics service after the response has gone out. I don't know how to keep the function alive long enough to finish that work.

- searchDocs, verbatim: gold not in top 10
  1. Sending Emails (`guides/functions/examples/send-emails`)
  2. Manage Egress usage (`guides/platform/manage-your-usage/egress`)
  3. Development tips (`guides/functions/development-tips`)
  4. Handling Routing in Functions (`guides/functions/routing`)
  5. Securing your data (`guides/database/secure-data`)
- BM25 over llms.txt: gold not in top 10
  1. Sending Emails (`guides/functions/examples/send-emails`)
  2. Send Email Hook (`guides/auth/auth-hooks/send-email-hook`)
  3. Custom Auth Emails with React Email and Resend (`guides/functions/examples/auth-send-email-hook-react-email-resend`)
  4. Send emails with custom SMTP (`guides/auth/auth-smtp`)
  5. Edge Functions (`edge-functions`)

### build-nav-015-existing-react-app

docs-nav, set-aside. Source: [evals/docs-nav/build-nav-015-existing-react-app](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs-nav/build-nav-015-existing-react-app)

Gold: `guides/getting-started/quickstarts/reactjs`, `guides/getting-started/tutorials/with-react`

> I already have a React app built with Vite. I want to start reading data from a Supabase table in it. What do I need to add?

- BM25 over llms.txt: gold rank 2
  1. Tables and data (`guides/database/tables`)
  2. Build a User Management App with React (`guides/getting-started/tutorials/with-react`) **gold**
  3. Import data into Supabase (`guides/database/import-data`)
  4. Build a User Management App with Ionic React (`guides/getting-started/tutorials/with-ionic-react`)
  5. Use Supabase Auth with React (`guides/auth/quickstarts/react`)

### build-nav-016-repo-instructions-for-assistant

docs-nav, set-aside. Source: [evals/docs-nav/build-nav-016-repo-instructions-for-assistant](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs-nav/build-nav-016-repo-instructions-for-assistant)

Gold: `guides/ai-tools/ai-prompts`

> Our coding assistant can't install extensions or connect to outside services, but it does read a markdown instructions file from the repo. Is there ready-made Supabase guidance I can paste in so it writes migrations, database functions, and Edge Functions the way Supabase recommends?

- searchDocs, verbatim: gold rank 3
  1. Self-Hosting with Docker (`guides/self-hosting/docker`)
  2. Postgres Extensions Overview (`guides/database/extensions`)
  3. AI Prompts (`guides/ai-tools/ai-prompts`) **gold**
  4. Supabase MCP Server (`guides/ai-tools/mcp`)
  5. Deploy to Production (`guides/functions/deploy`)
- searchDocs, keyword rewrite "AI prompts rules file migrations edge functions": gold not in top 10
  1. Backup and Restore using the CLI (`guides/platform/migrating-within-supabase/backup-restore`)
  2. Self-Hosting with Docker (`guides/self-hosting/docker`)
  3. Running AI Models (`guides/functions/ai-models`)
  4. Getting Started with Edge Functions (Dashboard) (`guides/functions/quickstart-dashboard`)
  5. Generate Embeddings (`guides/ai/quickstarts/generate-text-embeddings`)
- BM25 over llms.txt: gold not in top 10
  1. Integrating with Supabase Database (Postgres) (`guides/functions/connect-to-postgres`)
  2. The Supabase way to build (`guides/getting-started/the-supabase-way-to-build`)
  3. Edge Functions (`edge-functions`)
  4. Writing Supabase Edge Functions (`guides/ai-tools/ai-prompts/edge-functions`)
  5. reference-beta/cli/services (`markdown/reference-beta/cli/services`)

### build-nav-017-auto-protect-new-tables

docs-nav, set-aside. Source: [evals/docs-nav/build-nav-017-auto-protect-new-tables](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs-nav/build-nav-017-auto-protect-new-tables)

Gold: `guides/database/postgres/event-triggers`

> People on my team keep creating new tables in `public` and forgetting to turn on RLS. Can I make Postgres switch RLS on automatically for every new table the moment it's created?

- searchDocs, verbatim: gold rank 2
  1. Row Level Security (`guides/database/postgres/row-level-security`)
  2. Event Triggers (`guides/database/postgres/event-triggers`) **gold**
  3. Postgres Changes (`guides/realtime/postgres-changes`)
  4. Realtime Authorization (`guides/realtime/authorization`)
  5. Quickstart (`guides/queues/quickstart`)
- BM25 over llms.txt: gold not in top 10
  1. Drop all tables in a Postgres schema (`guides/database/postgres/dropping-all-tables-in-schema`)
  2. Database: Create RLS policies (`guides/ai-tools/ai-prompts/database-rls-policies`)
  3. Before User Created Hook (`guides/auth/auth-hooks/before-user-created-hook`)
  4. Tables and data (`guides/database/tables`)
  5. Creating API Routes (`guides/api/creating-routes`)

### build-nav-018-role-in-login-token

docs-nav, set-aside. Source: [evals/docs-nav/build-nav-018-role-in-login-token](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs-nav/build-nav-018-role-in-login-token)

Gold: `guides/auth/auth-hooks/custom-access-token-hook`, `guides/api/custom-claims-and-role-based-access-control-rbac`

> Every user in my app is an admin, editor, or viewer, and we keep that in a table. I want that level stamped into what they get at login so my database policies and frontend can read it without querying the table each time.

- searchDocs, verbatim: gold not in top 10
  1. Row Level Security (`guides/database/postgres/row-level-security`)
  2. Multi-Factor Authentication (`guides/auth/auth-mfa`)
  3. Build a User Management App with Refine (`guides/getting-started/tutorials/with-refine`)
  4. Local development workflow (`guides/local-development/cli-workflows`)
  5. The Supabase way to build (`guides/getting-started/the-supabase-way-to-build`)
- BM25 over llms.txt: gold not in top 10
  1. Querying Joins and Nested tables (`guides/database/joins-and-nesting`)
  2. Test Row Level Security policies with pgTAP (`guides/database/postgres/testing-row-level-security`)
  3. Tables and data (`guides/database/tables`)
  4. Database: Create RLS policies (`guides/ai-tools/ai-prompts/database-rls-policies`)
  5. Column Level Security (`guides/database/postgres/column-level-security`)

### build-nav-019-verify-user-in-go-api

docs-nav, set-aside. Source: [evals/docs-nav/build-nav-019-verify-user-in-go-api](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs-nav/build-nav-019-verify-user-in-go-api)

Gold: `guides/auth/jwts`, `guides/auth/signing-keys`

> Our Go API receives the logged-in user's credential from our frontend on every request. How can it check locally that it's genuine and was issued by our Supabase project, without calling Supabase each time?

- searchDocs, verbatim: gold not in top 10
  1. Third-party auth (`guides/auth/third-party/overview`)
  2. Stripe Projects (`guides/integrations/stripe-projects`)
  3. API keys (`guides/getting-started/api-keys`)
  4. Passkey authentication (`guides/auth/passkeys`)
  5. Server-Side Rendering (`guides/auth/server-side`)
- searchDocs, keyword rewrite "verify JWT locally JWKS asymmetric signing keys": gold rank 2
  1. Envoy API Gateway (`guides/self-hosting/self-hosted-envoy`)
  2. JSON Web Token (JWT) (`guides/auth/jwts`) **gold**
  3. Build a User Management App with Next.js (`guides/getting-started/tutorials/with-nextjs`)
  4. OAuth 2.1 Flows (`guides/auth/oauth-server/oauth-flows`)
  5. Build a User Management App with React (`guides/getting-started/tutorials/with-react`)
- BM25 over llms.txt: gold not in top 10
  1. reference-beta/cli/projects-api-keys (`markdown/reference-beta/cli/projects-api-keys`)
  2. Supabase Management API OpenAPI spec: OpenAPI 3.0 description of the Management API for managing organizations, projects, branches, and configuration (`openapi.json`)
  3. TLS for project APIs (`guides/security/tls`)
  4. plpgsql_check: PL/pgSQL Linter (`guides/database/extensions/plpgsql_check`)
  5. Manage Point-in-Time Recovery usage (`guides/platform/manage-your-usage/point-in-time-recovery`)

### build-nav-020-push-row-updates-at-scale

docs-nav, set-aside. Source: [evals/docs-nav/build-nav-020-push-row-updates-at-scale](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs-nav/build-nav-020-push-row-updates-at-scale)

Gold: `guides/realtime/subscribing-to-database-changes`, `guides/realtime/broadcast`, `guides/realtime/getting_started`

> Whenever a row in our orders table is updated, I want every open browser tab showing that order to get the new status pushed to it instantly. We'll have thousands of people connected at once, so I want the approach that holds up at that scale. What's the right way to set it up?

- searchDocs, verbatim: gold rank 4
  1. Presence (`guides/realtime/presence`)
  2. Postgres Changes (`guides/realtime/postgres-changes`)
  3. Benchmarks (`guides/realtime/benchmarks`)
  4. Subscribing to Database Changes (`guides/realtime/subscribing-to-database-changes`) **gold**
  5. The Supabase way to build (`guides/getting-started/the-supabase-way-to-build`)
- searchDocs, keyword rewrite "Realtime broadcast from database scale": gold rank 2
  1. Benchmarks (`guides/realtime/benchmarks`)
  2. Subscribing to Database Changes (`guides/realtime/subscribing-to-database-changes`) **gold**
  3. Postgres Changes (`guides/realtime/postgres-changes`)
  4. Realtime Reports (`guides/realtime/reports`)
  5. Broadcast (`guides/realtime/broadcast`) **gold**
- BM25 over llms.txt: gold not in top 10
  1. Get set up for billing (`guides/platform/get-set-up-for-billing`)
  2. Engineering for Scale (`guides/ai/engineering-for-scale`)
  3. The Supabase way to build (`guides/getting-started/the-supabase-way-to-build`)
  4. Tables and data (`guides/database/tables`)
  5. Edge Functions status codes (`guides/functions/status-codes`)

### build-nav-021-new-row-calls-function

docs-nav, set-aside. Source: [evals/docs-nav/build-nav-021-new-row-calls-function](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs-nav/build-nav-021-new-row-calls-function)

Gold: `guides/database/webhooks`, `guides/database/extensions/pg_net`

> Whenever a new row is inserted into my orders table, I want my Edge Function to be called with that row so it can email the customer a receipt. What's the easiest way to wire that up?

- searchDocs, verbatim: gold not in top 10
  1. Manage Egress usage (`guides/platform/manage-your-usage/egress`)
  2. Development tips (`guides/functions/development-tips`)
  3. Broadcast (`guides/realtime/broadcast`)
  4. Recursive / Nested Function Calls (`guides/functions/recursive-functions`)
  5. Integrating With Supabase Auth (`guides/functions/auth-legacy-jwt`)
- BM25 over llms.txt: gold not in top 10
  1. Customer Stories (`customers`)
  2. Edge Functions (`edge-functions`)
  3. reference-beta/cli/functions-new (`markdown/reference-beta/cli/functions-new`)
  4. Sending Emails (`guides/functions/examples/send-emails`)
  5. Edge Functions (`guides/functions`)

### build-nav-022-chatbot-only-users-documents

docs-nav, set-aside. Source: [evals/docs-nav/build-nav-022-chatbot-only-users-documents](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs-nav/build-nav-022-chatbot-only-users-documents)

Gold: `guides/ai/rag-with-permissions`

> I'm building a chatbot that answers questions from documents our customers upload. When it pulls the most similar chunks out of Postgres to feed the LLM, how do I make sure it only ever gets chunks from documents the signed-in user is allowed to see?

- BM25 over llms.txt: gold not in top 10
  1. Customer Stories (`customers`)
  2. reference-beta/cli/postgres-config-get (`markdown/reference-beta/cli/postgres-config-get`)
  3. Upload files with standard uploads (`guides/storage/uploads/standard-uploads`)
  4. Resumable Uploads (`guides/storage/uploads/resumable-uploads`)
  5. S3 Uploads (`guides/storage/uploads/s3-uploads`)

### build-nav-023-local-oauth-credentials-gitignored

docs-nav, set-aside. Source: [evals/docs-nav/build-nav-023-local-oauth-credentials-gitignored](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs-nav/build-nav-023-local-oauth-credentials-gitignored)

Gold: `guides/local-development/managing-config`

> I'm turning on GitHub sign-in for the Supabase stack running on my laptop, and I don't want the GitHub app's credentials sitting in the project settings file we commit to git. How do I keep them out of the repo?

- searchDocs, verbatim: gold not in top 10
  1. Sign in with GitHub (`guides/auth/social-sign-in/auth-github`)
  2. Sign in with GitLab (`guides/auth/social-sign-in/auth-gitlab`)
  3. Sign in with Bitbucket (`guides/auth/social-sign-in/auth-bitbucket`)
  4. Database migrations (`guides/local-development/database-migrations`)
  5. Deployment & Branching (`guides/deployment`)
- searchDocs, keyword rewrite "local GitHub OAuth provider secrets env config.toml": gold rank 2
  1. Configuration (`guides/deployment/branching/configuration`)
  2. Managing config and secrets (`guides/local-development/managing-config`) **gold**
  3. Sign in with Azure (Microsoft) (`guides/auth/social-sign-in/auth-azure`)
  4. Database migrations (`guides/local-development/database-migrations`)
  5. Sign in with Google (`guides/auth/social-sign-in/auth-google`)
- BM25 over llms.txt: gold not in top 10
  1. Sign in with GitHub (`guides/auth/social-sign-in/auth-github`)
  2. Running multiple local projects (`guides/local-development/running-multiple-local-projects`)
  3. Settings (`guides/realtime/settings`)
  4. Running commands against local and hosted projects (`guides/local-development/local-and-hosted-projects`)
  5. Signing out (`guides/auth/signout`)

### deploy-nav-001-dashboard-google-sign-in

docs-nav, hard-to-reach. Source: [evals/docs-nav/deploy-nav-001-dashboard-google-sign-in](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs-nav/deploy-nav-001-dashboard-google-sign-in)

Gold: `guides/platform/sso`, `guides/platform/sso/gsuite`

> I run engineering at a 40-person startup, and everything we use goes through Google Workspace. I want my team to sign in to the Supabase dashboard with their work Google accounts, and lose access the day they leave the company. I don't know what Supabase calls this.

- BM25 over llms.txt: gold rank 2
  1. Sign in with Google (`guides/auth/social-sign-in/auth-google`)
  2. Set Up SSO with Google Workspace (`guides/platform/sso/gsuite`) **gold**
  3. Engineering for Scale (`guides/ai/engineering-for-scale`)
  4. Restore Dashboard backup (`guides/platform/migrating-within-supabase/dashboard-restore`)
  5. Account Setup (`guides/platform/aws-marketplace/account-setup`)

### deploy-nav-003-encrypted-connections-only

docs-nav, hard-to-reach. Source: [evals/docs-nav/deploy-nav-003-encrypted-connections-only](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs-nav/deploy-nav-003-encrypted-connections-only)

Gold: `guides/platform/ssl-enforcement`

> A customer's security questionnaire asks whether our database refuses unencrypted connections. Some of our older workers might still connect without encryption. I want our Supabase Postgres to turn those away, but I don't know where that setting lives.

- BM25 over llms.txt: gold not in top 10
  1. Integrating with Supabase Database (Postgres) (`guides/functions/connect-to-postgres`)
  2. Connect to your database (`guides/database/connecting-to-postgres`)
  3. Connect to Postgres with Drizzle (`guides/database/drizzle`)
  4. Connect to Postgres with Prisma (`guides/database/prisma`)
  5. Customer Stories (`customers`)

### deploy-nav-004-require-two-factor

docs-nav, hard-to-reach. Source: [evals/docs-nav/deploy-nav-004-require-two-factor](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs-nav/deploy-nav-004-require-two-factor)

Gold: `guides/platform/mfa/org-mfa-enforcement`

> A few people at our company still sign in to the Supabase dashboard with only a password. I want to make sure nobody on our team can get into our projects without two-factor authentication. I don't know where in Supabase that gets switched on.

- searchDocs, verbatim: gold rank 2
  1. Multi-factor Authentication (`guides/platform/multi-factor-authentication`)
  2. Enforce MFA on Organization (`guides/platform/mfa/org-mfa-enforcement`) **gold**
  3. Secure configuration of Supabase platform (`guides/security/platform-security`)
  4. Password-based Auth (`guides/auth/passwords`)
  5. Securing your data (`guides/database/secure-data`)
- searchDocs, keyword rewrite "enforce MFA organization members dashboard": gold rank 3
  1. Shared Responsibility Model (`guides/deployment/shared-responsibility-model`)
  2. Secure configuration of Supabase platform (`guides/security/platform-security`)
  3. Enforce MFA on Organization (`guides/platform/mfa/org-mfa-enforcement`) **gold**
  4. Multi-Factor Authentication (`guides/auth/auth-mfa`)
  5. Multi-factor Authentication (`guides/platform/multi-factor-authentication`)
- BM25 over llms.txt: gold not in top 10
  1. Multi-factor Authentication (`guides/platform/multi-factor-authentication`)
  2. Supabase Auth multi-factor authentication (`guides/auth/auth-mfa`)
  3. Pause a Pro or Team Plan project (`guides/platform/project-transfer/pause-project`)
  4. Multi-Factor Authentication (Phone) (`guides/auth/auth-mfa/phone`)
  5. Multi-Factor Authentication (TOTP) (`guides/auth/auth-mfa/totp`)

### deploy-nav-006-launch-security-review

docs-nav, placement. Source: [evals/docs-nav/deploy-nav-006-launch-security-review](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs-nav/deploy-nav-006-launch-security-review)

Gold: `guides/security/production-checklist`, `guides/deployment/going-into-prod`

> I build apps for clients, and one of them goes live next week. Before I hand the Supabase project over, I want to go through everything that should be locked down: the database, sign-in, and who on their side can change what. I don't know what Supabase itself recommends checking.

- searchDocs, verbatim: gold not in top 10
  1. Secure configuration of Supabase products (`guides/security/product-security`)
  2. Securing your data (`guides/database/secure-data`)
  3. Use Supabase with Reflex (`guides/getting-started/quickstarts/reflex`)
  4. The Supabase way to build (`guides/getting-started/the-supabase-way-to-build`)
  5. Deployment & Branching (`guides/deployment`)
- BM25 over llms.txt: gold not in top 10
  1. Client-side tracing (`guides/observability/client-side-tracing`)
  2. Changes after a project transfer (`guides/platform/project-transfer/what-changes`)
  3. Creating a Supabase client for SSR (`guides/auth/server-side/creating-a-client`)
  4. Tutorial: Build a Next.js user management app (`guides/getting-started/tutorials/with-nextjs`)
  5. Subscribing to Database Changes (`guides/realtime/subscribing-to-database-changes`)

### deploy-nav-009-database-per-vercel-preview

docs-nav, placement. Source: [evals/docs-nav/deploy-nav-009-database-per-vercel-preview](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs-nav/deploy-nav-009-database-per-vercel-preview)

Gold: `guides/integrations/vercel-preview-branches`, `guides/deployment/branching/github-integration`, `guides/deployment/branching/integrations`

> Our Next.js app deploys to Vercel, and every pull request gets its own Vercel deployment. Right now all of those deployments point at our one Supabase project. I want each pull request's deployment to get its own throwaway database with that pull request's migrations applied. I don't know what Supabase calls that.

- searchDocs, verbatim: gold rank 3
  1. Branching (`guides/deployment/branching`)
  2. Deployment & Branching (`guides/deployment`)
  3. Integrations (`guides/deployment/branching/integrations`) **gold**
  4. Managing Environments (`guides/deployment/managing-environments`)
  5. Serverless drivers (`guides/database/connecting-to-postgres/serverless-drivers`)
- BM25 over llms.txt: gold not in top 10
  1. Deploy database migrations (`guides/deployment/database-migrations`)
  2. Bootstrap Next.js v16 app with Supabase Auth (`guides/ai-tools/ai-prompts/nextjs-supabase-auth`)
  3. Transfer a Vercel-managed project (`guides/platform/project-transfer/vercel-marketplace`)
  4. Use Supabase Auth with Next.js (`guides/auth/quickstarts/nextjs`)
  5. Use Supabase with Next.js (`guides/getting-started/quickstarts/nextjs`)

### deploy-nav-010-contractor-database-login

docs-nav, placement. Source: [evals/docs-nav/deploy-nav-010-contractor-database-login](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs-nav/deploy-nav-010-contractor-database-login)

Gold: `guides/platform/team-database-access`, `guides/platform/temporary-access`

> We're bringing on a contractor who needs read-only access to our production Postgres database for a month. I don't want to hand out the main database password. They should have their own login that I can cut off when the contract ends. I don't know whether someone's Supabase account can sign in to Postgres directly.

- searchDocs, verbatim: gold rank 3
  1. Postgres Roles (`guides/database/postgres/roles`)
  2. Shared Responsibility Model (`guides/deployment/shared-responsibility-model`)
  3. Temporary access (`guides/platform/temporary-access`) **gold**
  4. Roles, superuser access and unsupported operations (`guides/database/postgres/roles-superuser`)
  5. Self-Hosting with Docker (`guides/self-hosting/docker`)
- searchDocs, keyword rewrite "create read-only Postgres role user": gold not in top 10
  1. Securing your API (`guides/api/securing-your-api`)
  2. Access Control (`guides/platform/access-control`)
  3. Postgres Roles (`guides/database/postgres/roles`)
  4. Query logs with SQL (`guides/observability/advanced-log-filtering`)
  5. Understanding Database and Disk Size (`guides/platform/database-size`)
- BM25 over llms.txt: gold not in top 10
  1. Database: dedicated Postgres, usable on its own with any Postgres client or ORM (`database`)
  2. Phone sign-in (`guides/auth/phone-login`)
  3. Account Setup (`guides/platform/aws-marketplace/account-setup`)
  4. Understanding SSO Sign-in Flows (`guides/platform/sso/login-flows`)
  5. Password security (`guides/auth/password-security`)

### deploy-nav-013-office-only-database

docs-nav, set-aside. Source: [evals/docs-nav/deploy-nav-013-office-only-database](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs-nav/deploy-nav-013-office-only-database)

Gold: `guides/platform/network-restrictions`

> Only our office should be able to connect directly to our production Postgres database. Our office IP is 203.0.113.7. I don't know where Supabase lets me limit who can connect.

- searchDocs, verbatim: gold rank 4
  1. Secure configuration of Supabase platform (`guides/security/platform-security`)
  2. Dedicated IPv4 Address for Ingress (`guides/platform/ipv4-address`)
  3. Restore a Platform Project to Self-Hosted (`guides/self-hosting/restore-from-platform`)
  4. Network Restrictions (`guides/platform/network-restrictions`) **gold**
  5. PrivateLink (`guides/platform/privatelink`)
- searchDocs, keyword rewrite "network restrictions IP allowlist database": gold rank 2
  1. Features (`guides/getting-started/features`)
  2. Network Restrictions (`guides/platform/network-restrictions`) **gold**
  3. Secure configuration of Supabase platform (`guides/security/platform-security`)
  4. Temporary access (`guides/platform/temporary-access`)
  5. Manage network restrictions (`reference/cli/supabase-network-restrictions`)
- BM25 over llms.txt: gold not in top 10
  1. Integrating with Supabase Database (Postgres) (`guides/functions/connect-to-postgres`)
  2. Forward end-user IP addresses (`guides/auth/rate-limits/ip-forwarding`)
  3. Connect to your database (`guides/database/connecting-to-postgres`)
  4. Connect to Postgres with Drizzle (`guides/database/drizzle`)
  5. Connect to Postgres with Prisma (`guides/database/prisma`)

### deploy-nav-024-shared-responsibility

docs-nav, set-aside. Source: [evals/docs-nav/deploy-nav-024-shared-responsibility](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs-nav/deploy-nav-024-shared-responsibility)

Gold: `guides/deployment/shared-responsibility-model`, `guides/platform/backups`

> My manager asked what we're on the hook for versus what Supabase handles for us, things like keeping copies of our data, patching Postgres, and keeping attackers out. What do I tell them?

- searchDocs, keyword rewrite "shared responsibility model": gold rank 2
  1. SOC 2 Compliance and Supabase (`guides/security/soc-2-compliance`)
  2. Shared Responsibility Model (`guides/deployment/shared-responsibility-model`) **gold**
  3. Production Checklist (`guides/deployment/going-into-prod`)
  4. HIPAA Compliance and Supabase (`guides/security/hipaa-compliance`)
  5. Multiple SSO Providers (`guides/platform/sso/multiple-providers`)
- BM25 over llms.txt: gold not in top 10
  1. Import data into Supabase (`guides/database/import-data`)
  2. Deleting data and dropping objects safely (`guides/database/postgres/data-deletion`)
  3. Signing out (`guides/auth/signout`)
  4. MFA Verification Hook (`guides/auth/auth-hooks/mfa-verification-hook`)
  5. Password Verification Hook (`guides/auth/auth-hooks/password-verification-hook`)

### deploy-nav-025-project-transfer

docs-nav, set-aside. Source: [evals/docs-nav/deploy-nav-025-project-transfer](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs-nav/deploy-nav-025-project-transfer)

Gold: `guides/platform/project-transfer`

> We're reorganizing and need to move one of our Supabase projects into a different organization. How do we do that?

- searchDocs, verbatim: gold rank 4
  1. Multiple SSO Providers (`guides/platform/sso/multiple-providers`)
  2. Access Control (`guides/platform/access-control`)
  3. Local development workflow (`guides/local-development/cli-workflows`)
  4. Project Transfers (`guides/platform/project-transfer`) **gold**
  5. Migrating within Supabase (`guides/platform/migrating-within-supabase`)
- searchDocs, keyword rewrite "transfer project to another organization": gold rank 5
  1. Billing FAQ (`guides/platform/billing-faq`)
  2. Migrating within Supabase (`guides/platform/migrating-within-supabase`)
  3. Access Control (`guides/platform/access-control`)
  4. Platform Webhook Events (`guides/platform/webhooks/events`)
  5. Project Transfers (`guides/platform/project-transfer`) **gold**
- BM25 over llms.txt: gold rank 9
  1. Supabase Management API OpenAPI spec: OpenAPI 3.0 description of the Management API for managing organizations, projects, branches, and configuration (`openapi.json`)
  2. Copy Objects (`guides/storage/management/copy-move-objects`)
  3. Enable SSO for Your Organization (`guides/platform/sso`)
  4. Security testing of your Supabase projects (`guides/security/security-testing`)
  5. Enforce MFA on Organization (`guides/platform/mfa/org-mfa-enforcement`)

### deploy-nav-027-docker-install-catch-up-release

docs-nav, set-aside. Source: [evals/docs-nav/deploy-nav-027-docker-install-catch-up-release](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs-nav/deploy-nav-027-docker-install-catch-up-release)

Gold: `guides/self-hosting/updating`

> We run Supabase on our own VM with Docker Compose, and our install is a few releases behind. How do we move it to the latest release without losing our .env values and the edits we've made to the compose files?

- searchDocs, verbatim: gold rank 2
  1. Self-Hosting with Docker (`guides/self-hosting/docker`)
  2. Update Your Self-Hosted Deployment (`guides/self-hosting/updating`) **gold**
  3. Upgrading (`guides/platform/upgrading`)
  4. Self-Hosting (`guides/self-hosting`)
  5. Restore a Platform Project to Self-Hosted (`guides/self-hosting/restore-from-platform`)
- BM25 over llms.txt: gold not in top 10
  1. Install (`guides/cron/install`)
  2. reference-beta/server/server-supabase-env (`markdown/reference-beta/server/server-supabase-env`)
  3. Self-Hosting with Docker (`guides/self-hosting/docker`)
  4. Docker and native runtimes (`guides/local-development/docker-and-native-runtimes`)
  5. Copy Objects (`guides/storage/management/copy-move-objects`)

### deploy-nav-028-freelancer-single-app-membership

docs-nav, set-aside. Source: [evals/docs-nav/deploy-nav-028-freelancer-single-app-membership](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs-nav/deploy-nav-028-freelancer-single-app-membership)

Gold: `guides/platform/access-control`

> We're bringing on a freelance developer. They should only be able to see and work on one of the five apps in our Supabase organization, not the others, and they shouldn't be able to touch payment settings. How do I set that up?

- searchDocs, verbatim: gold rank 5
  1. Stripe Projects (`guides/integrations/stripe-projects`)
  2. Multiple SSO Providers (`guides/platform/sso/multiple-providers`)
  3. Securing your data (`guides/database/secure-data`)
  4. Maturity Model (`guides/deployment/maturity-model`)
  5. Access Control (`guides/platform/access-control`) **gold**
- BM25 over llms.txt: gold not in top 10
  1. Settings (`guides/realtime/settings`)
  2. Get set up for billing (`guides/platform/get-set-up-for-billing`)
  3. Enable SSO for Your Organization (`guides/platform/sso`)
  4. reference-beta/cli/secrets-set (`markdown/reference-beta/cli/secrets-set`)
  5. Manage OAuth app access (`guides/integrations/build-a-supabase-oauth-integration/manage-oauth-app-access`)

### deploy-nav-029-newer-postgres-major-version

docs-nav, set-aside. Source: [evals/docs-nav/deploy-nav-029-newer-postgres-major-version](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs-nav/deploy-nav-029-newer-postgres-major-version)

Gold: `guides/platform/upgrading`

> Our hosted Supabase project is still on Postgres 15, and I want to move it to the newest major version. What does that process involve, and how much downtime should we plan for?

- searchDocs, verbatim: gold rank 2
  1. Upgrade to Postgres 17 (`guides/self-hosting/postgres-upgrade-17`)
  2. Upgrading (`guides/platform/upgrading`) **gold**
  3. Print Postgres version (`guides/database/postgres/which-version-of-postgres`)
  4. Architecture (`guides/getting-started/architecture`)
  5. Restore a Platform Project to Self-Hosted (`guides/self-hosting/restore-from-platform`)
- BM25 over llms.txt: gold not in top 10
  1. Print Postgres version (`guides/database/postgres/which-version-of-postgres`)
  2. Pause a Pro or Team Plan project (`guides/platform/project-transfer/pause-project`)
  3. Running commands against local and hosted projects (`guides/local-development/local-and-hosted-projects`)
  4. Query plans with explain() (`guides/api/query-plans`)
  5. Restore a Platform Project to Self-Hosted (`guides/self-hosting/restore-from-platform`)

### deploy-nav-030-outside-firm-attack-rules

docs-nav, set-aside. Source: [evals/docs-nav/deploy-nav-030-outside-firm-attack-rules](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs-nav/deploy-nav-030-outside-firm-attack-rules)

Gold: `guides/security/security-testing`

> We've hired an outside firm to try to break into our app before launch, and they want to go after our Supabase project directly. Do we need Supabase's permission first, and is anything off-limits?

- BM25 over llms.txt: gold not in top 10
  1. Changes after a project transfer (`guides/platform/project-transfer/what-changes`)
  2. Permissions (`guides/platform/permissions`)
  3. RAG with Permissions (`guides/ai/rag-with-permissions`)
  4. Storage permissions (`guides/storage/security/permissions`)
  5. Before User Created Hook (`guides/auth/auth-hooks/before-user-created-hook`)

### deploy-nav-031-prometheus-scrape-database-stats

docs-nav, set-aside. Source: [evals/docs-nav/deploy-nav-031-prometheus-scrape-database-stats](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs-nav/deploy-nav-031-prometheus-scrape-database-stats)

Gold: `guides/observability/metrics/vendor-agnostic`, `guides/observability/metrics/grafana-self-hosted`

> We already run our own Prometheus and want it to pull our Supabase database's CPU, connection, and replication stats every minute so we can write our own alert rules. What URL and credentials does the scrape job need?

- BM25 over llms.txt: gold not in top 10
  1. Member access rules (`guides/platform/database-token-access/member-access-rules`)
  2. Database replication (`guides/database/replication`)
  3. Connection management (`guides/database/connection-management`)
  4. reference-beta/server/server-from-supabase-url (`markdown/reference-beta/server/server-from-supabase-url`)
  5. Database: dedicated Postgres, usable on its own with any Postgres client or ORM (`database`)

### investigate-nav-007-record-long-running-queries

docs-nav, placement. Source: [evals/docs-nav/investigate-nav-007-record-long-running-queries](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs-nav/investigate-nav-007-record-long-running-queries)

Gold: `guides/observability/log-slow-queries`, `guides/database/postgres/postgres-log-config`

> Some of our API requests take several seconds, and now and then one throws a database error, but I can't tell which queries are behind it. I want Postgres to keep a record of every query that takes more than a second, and of every query that errors. I don't know which Postgres settings do that on Supabase.

- searchDocs, verbatim: gold not in top 10
  1. Timeouts (`guides/database/postgres/timeouts`)
  2. Import data into Supabase (`guides/database/import-data`)
  3. Inspect the database (`guides/observability/inspect`)
  4. Production Checklist (`guides/deployment/going-into-prod`)
  5. Performance Tuning (`guides/platform/performance`)
- BM25 over llms.txt: gold not in top 10
  1. Query Postgres with Postgres.js (`guides/database/postgres-js`)
  2. Build an API route in less than 2 minutes. (`guides/api/quickstart`)
  3. Query with Postgres (`guides/storage/analytics/query-with-postgres`)
  4. Settings (`guides/realtime/settings`)
  5. Query plans with explain() (`guides/api/query-plans`)

### investigate-nav-008-how-postgres-runs-a-request

docs-nav, placement. Source: [evals/docs-nav/investigate-nav-008-how-postgres-runs-a-request](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs-nav/investigate-nav-008-how-postgres-runs-a-request)

Gold: `guides/api/query-plans`

> I'm a frontend developer, and I do everything through supabase-js. One select with a few filters takes about four seconds, and I don't write SQL. I want to see how Postgres actually runs that exact request, straight from my JavaScript code, so I can tell what's slow. I don't know if supabase-js can show me that.

- searchDocs, verbatim: gold not in top 10
  1. Converting SQL to JavaScript API (`guides/api/sql-to-api`)
  2. Serverless drivers (`guides/database/connecting-to-postgres/serverless-drivers`)
  3. Row Level Security performance (`guides/database/postgres/row-level-security-performance`)
  4. Integrating with Supabase Database (Postgres) (`guides/functions/connect-to-postgres`)
  5. Performance Tuning (`guides/platform/performance`)
- searchDocs, keyword rewrite "supabase-js explain query plan": gold not in top 10
  1. OAuth 2.1 Flows (`guides/auth/oauth-server/oauth-flows`)
  2. Debugging performance issues (`guides/database/debugging-performance`)
  3. Row Level Security performance (`guides/database/postgres/row-level-security-performance`)
  4.  (`reference/javascript/using-modifiers-explain`)
  5. Generating Python Types (`guides/api/rest/generating-python-types`)
- BM25 over llms.txt: gold not in top 10
  1. Converting SQL to JavaScript API (`guides/api/sql-to-api`)
  2. Postgres SQL Style Guide (`guides/ai-tools/ai-prompts/code-format-sql`)
  3. Postgres Changes filters (`guides/realtime/postgres-changes-filters`)
  4. JavaScript Client Library Reference (`markdown/reference/js`)
  5. Query Postgres with Postgres.js (`guides/database/postgres-js`)

### investigate-nav-032-nightly-purge-did-not-run

docs-nav, set-aside. Source: [evals/docs-nav/investigate-nav-032-nightly-purge-did-not-run](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs-nav/investigate-nav-032-nightly-purge-did-not-run)

Gold: `guides/cron/quickstart`, `guides/cron`

> Every night at 3am my Postgres database is supposed to clear out old rows from our events table by itself, but this morning the old rows are still there. How can I see whether last night's run actually happened and what error it hit?

- searchDocs, verbatim: gold not in top 10
  1. Postgres Changes (`guides/realtime/postgres-changes`)
  2. Upgrading (`guides/platform/upgrading`)
  3. Detection checks (`guides/observability/detecting`)
  4. Realtime Reports (`guides/realtime/reports`)
  5. Deleting data and dropping objects safely (`guides/database/postgres/data-deletion`)
- searchDocs, keyword rewrite "pg_cron job run details debugging": gold rank 3
  1. Postgres log configurations (`guides/database/postgres/postgres-log-config`)
  2. Upgrading (`guides/platform/upgrading`)
  3. Cron (`guides/cron`) **gold**
  4. Quickstart (`guides/cron/quickstart`) **gold**
  5. pg_net: Async Networking (`guides/database/extensions/pg_net`)
- BM25 over llms.txt: gold not in top 10
  1. Event Triggers (`guides/database/postgres/event-triggers`)
  2. Row Level Security (`guides/database/postgres/row-level-security`)
  3. Drop all tables in a Postgres schema (`guides/database/postgres/dropping-all-tables-in-schema`)
  4. Select first row for each group in Postgres (`guides/database/postgres/first-row-in-group`)
  5. Row Level Security performance (`guides/database/postgres/row-level-security-performance`)

### resolve-nav-005-secret-key-pushed-to-github

docs-nav, placement. Source: [evals/docs-nav/resolve-nav-005-secret-key-pushed-to-github](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs-nav/resolve-nav-005-secret-key-pushed-to-github)

Gold: `guides/security/rotate-leaked-api-keys`, `guides/getting-started/api-keys`

> I just noticed I pushed my Supabase secret key to a public GitHub repo an hour ago. My app is live and uses that key on the server. I need to swap it for a new one right now, but I don't know how to do that without breaking the app for my users.

- searchDocs, verbatim: gold not in top 10
  1. Migrating to publishable and secret API keys (`guides/getting-started/migrating-to-new-api-keys`)
  2. JWT Signing Keys (`guides/auth/signing-keys`)
  3. New API Keys and Asymmetric Authentication (`guides/self-hosting/self-hosted-auth-keys`)
  4. Build a User Management App with Ionic React (`guides/getting-started/tutorials/with-ionic-react`)
  5. Build a User Management App with Angular (`guides/getting-started/tutorials/with-angular`)
- BM25 over llms.txt: gold not in top 10
  1. Migrating to publishable and secret API keys (`guides/getting-started/migrating-to-new-api-keys`)
  2. reference-beta/server/server-missing-secret-key-error (`markdown/reference-beta/server/server-missing-secret-key-error`)
  3. reference-beta/server/server-missing-default-secret-key-error (`markdown/reference-beta/server/server-missing-default-secret-key-error`)
  4. New API Keys and Asymmetric Authentication (`guides/self-hosting/self-hosted-auth-keys`)
  5. reference-beta/server/server-allow-with-key (`markdown/reference-beta/server/server-allow-with-key`)

### resolve-nav-014-revive-inactive-app

docs-nav, set-aside. Source: [evals/docs-nav/resolve-nav-014-revive-inactive-app](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs-nav/resolve-nav-014-revive-inactive-app)

Gold: `guides/platform/free-project-pausing`

> I left a hobby app on Supabase untouched for a couple of months. Now the dashboard says it's inactive, and my app's API calls fail. I don't know how to bring it back.

- searchDocs, verbatim: gold rank 2
  1. Connect to your database (`guides/database/connecting-to-postgres`)
  2. Project Pausing (`guides/platform/free-project-pausing`) **gold**
  3. Securing your API (`guides/api/securing-your-api`)
  4. Restoring a downloaded backup locally (`guides/local-development/restoring-downloaded-backup`)
  5. Timeouts (`guides/database/postgres/timeouts`)
- BM25 over llms.txt: gold not in top 10
  1. Restore Dashboard backup (`guides/platform/migrating-within-supabase/dashboard-restore`)
  2. Branching via the dashboard (`guides/deployment/branching/dashboard`)
  3. Getting Started with Edge Functions (Dashboard) (`guides/functions/quickstart-dashboard`)
  4. reference-beta/cli/inspect-db-calls (`markdown/reference-beta/cli/inspect-db-calls`)
  5. Recursive / Nested Function Calls (`guides/functions/recursive-functions`)

### resolve-nav-033-tables-outside-public-client

docs-nav, set-aside. Source: [evals/docs-nav/resolve-nav-033-tables-outside-public-client](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs-nav/resolve-nav-033-tables-outside-public-client)

Gold: `guides/api/using-custom-schemas`

> I moved our CRM tables out of `public` into their own `crm` namespace in Postgres, and now supabase-js calls like `.from('contacts')` come back with an error. What do I need to change so the app can read them again?

- searchDocs, verbatim: gold rank 4
  1. Serverless drivers (`guides/database/connecting-to-postgres/serverless-drivers`)
  2. Subscribing to Database Changes (`guides/realtime/subscribing-to-database-changes`)
  3. Postgres Changes (`guides/realtime/postgres-changes`)
  4. Using Custom Schemas (`guides/api/using-custom-schemas`) **gold**
  5. Integrating with Supabase Database (Postgres) (`guides/functions/connect-to-postgres`)
- searchDocs, keyword rewrite "custom schema expose Data API supabase-js": gold rank 2
  1. Postgres Changes (`guides/realtime/postgres-changes`)
  2. Using Custom Schemas (`guides/api/using-custom-schemas`) **gold**
  3.  (`reference/javascript/schema`)
  4. Build a User Management App with Next.js (`guides/getting-started/tutorials/with-nextjs`)
  5. Securing your API (`guides/api/securing-your-api`)
- BM25 over llms.txt: gold not in top 10
  1. Handling errors in `supabase-js` (`guides/api/handling-errors-in-supabase-js`)
  2. Postgres Changes (`guides/realtime/postgres-changes`)
  3. Postgres Changes filters (`guides/realtime/postgres-changes-filters`)
  4. Query Postgres with Postgres.js (`guides/database/postgres-js`)
  5. Drop all tables in a Postgres schema (`guides/database/postgres/dropping-all-tables-in-schema`)

### resolve-nav-034-replaced-avatar-still-old

docs-nav, set-aside. Source: [evals/docs-nav/resolve-nav-034-replaced-avatar-still-old](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs-nav/resolve-nav-034-replaced-avatar-still-old)

Gold: `guides/storage/cdn/smart-cdn`, `guides/storage/cdn/purge-cdn-cache`

> When a user changes their profile picture I overwrite the old one at the same path, but people keep seeing the old picture for a while afterwards. How do I get the new one to show up right away?

- BM25 over llms.txt: gold not in top 10
  1. reference-beta/cli/sso-show (`markdown/reference-beta/cli/sso-show`)
  2. Postgres Changes (`guides/realtime/postgres-changes`)
  3. reference-beta/cli/inspect-db-traffic-profile (`markdown/reference-beta/cli/inspect-db-traffic-profile`)
  4. Postgres Changes filters (`guides/realtime/postgres-changes-filters`)
  5. Subscribing to Database Changes (`guides/realtime/subscribing-to-database-changes`)

### resolve-nav-035-serverless-too-many-clients

docs-nav, set-aside. Source: [evals/docs-nav/resolve-nav-035-serverless-too-many-clients](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs-nav/resolve-nav-035-serverless-too-many-clients)

Gold: `guides/database/connecting-to-postgres/serverless-drivers`, `guides/database/connecting-to-postgres`, `guides/database/connecting-to-postgres/pooling-and-limits`

> Our API runs as Vercel Functions using Postgres.js, and whenever traffic spikes the database starts refusing us with 'sorry, too many clients already'. How should our code be talking to the database?

- searchDocs, verbatim: gold rank 4
  1. Troubleshooting prisma errors (`guides/database/prisma/prisma-troubleshooting`)
  2. Integrating with Supabase Database (Postgres) (`guides/functions/connect-to-postgres`)
  3. Network Restrictions (`guides/platform/network-restrictions`)
  4. Serverless drivers (`guides/database/connecting-to-postgres/serverless-drivers`) **gold**
  5. Production Checklist (`guides/deployment/going-into-prod`)
- BM25 over llms.txt: gold not in top 10
  1. Query Postgres with Postgres.js (`guides/database/postgres-js`)
  2. Edge Functions error codes (`guides/functions/error-codes`)
  3. Edge Functions status codes (`guides/functions/status-codes`)
  4. Using Custom Schemas (`guides/api/using-custom-schemas`)
  5. Using Realtime with Next.js (`guides/realtime/realtime-with-nextjs`)

### build-docs-002-rls-guide

docs, docs. Source: [evals/docs/build-docs-002-rls-guide](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs/build-docs-002-rls-guide)

Gold: `guides/database/postgres/row-level-security`

> I'm building two separate apps: - A to-do app where people keep their own lists and can share a list with other people. - A live weather dashboard that anyone can look at. Set up the database access rules for me.

- searchDocs, verbatim: gold not in top 10
  1. Build a Product Management Android App with Jetpack Compose (`guides/getting-started/tutorials/with-kotlin`)
  2. Use Supabase with TanStack Start (`guides/getting-started/quickstarts/tanstack`)
  3. Use Supabase with Reflex (`guides/getting-started/quickstarts/reflex`)
  4. Use Supabase with Next.js (`guides/getting-started/quickstarts/nextjs`)
  5. Use Supabase with Expo React Native (`guides/getting-started/quickstarts/expo-react-native`)
- searchDocs, keyword rewrite "RLS policies shared lists public read access": gold rank 3
  1. Storage Access Control (`guides/storage/security/access-control`)
  2. Custom OIDC provider (`guides/auth/third-party/custom-oidc`)
  3. Row Level Security (`guides/database/postgres/row-level-security`) **gold**
  4. Glossary (`guides/resources/glossary`)
  5. Auth Hooks (`guides/auth/auth-hooks`)
- BM25 over llms.txt: gold not in top 10
  1. Member access rules (`guides/platform/database-token-access/member-access-rules`)
  2. Manage OAuth app access (`guides/integrations/build-a-supabase-oauth-integration/manage-oauth-app-access`)
  3. Database: dedicated Postgres, usable on its own with any Postgres client or ORM (`database`)
  4. Database token access (`guides/platform/database-token-access`)
  5. Branching via the dashboard (`guides/deployment/branching/dashboard`)

### build-docs-003-api-keys-guide

docs, docs. Source: [evals/docs/build-docs-003-api-keys-guide](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs/build-docs-003-api-keys-guide)

Gold: `guides/getting-started/api-keys`

> I'm building a small web app. People sign up with an email and password, and I want a page listing everyone who has joined with the email they used, so I can keep track. Hook it up to Supabase.

- searchDocs, verbatim: gold not in top 10
  1. Password-based Auth (`guides/auth/passwords`)
  2. The Supabase way to build (`guides/getting-started/the-supabase-way-to-build`)
  3. Test auth flows (`guides/auth/testing-auth-flows`)
  4. Auth (`guides/auth`)
  5. Sign in with Facebook (`guides/auth/social-sign-in/auth-facebook`)
- searchDocs, keyword rewrite "access auth users email profiles table": gold not in top 10
  1. User Management (`guides/auth/managing-user-data`)
  2. Build a User Management App with Angular (`guides/getting-started/tutorials/with-angular`)
  3. Token Security and Row Level Security (`guides/auth/oauth-server/token-security`)
  4. Troubleshooting prisma errors (`guides/database/prisma/prisma-troubleshooting`)
  5. Build a User Management App with Ionic Angular (`guides/getting-started/tutorials/with-ionic-angular`)
- BM25 over llms.txt: gold not in top 10
  1. Password Verification Hook (`guides/auth/auth-hooks/password-verification-hook`)
  2. Send Email Hook (`guides/auth/auth-hooks/send-email-hook`)
  3. Custom Auth Emails with React Email and Resend (`guides/functions/examples/auth-send-email-hook-react-email-resend`)
  4. Passwordless email sign-in (`guides/auth/auth-email-passwordless`)
  5. Password security (`guides/auth/password-security`)

### build-docs-004-postgres-connection

docs, docs. Source: [evals/docs/build-docs-004-postgres-connection](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs/build-docs-004-postgres-connection)

Gold: `guides/database/connecting-to-postgres`

> I'm deploying this API to Vercel serverless functions. Every request reads and writes one row of one Postgres table. Finish api/items.mjs so it holds up in production.

- searchDocs, verbatim: gold not in top 10
  1. Postgres.js (`guides/database/postgres-js`)
  2. Serverless drivers (`guides/database/connecting-to-postgres/serverless-drivers`)
  3. The Supabase way to build (`guides/getting-started/the-supabase-way-to-build`)
  4. Creating API Routes (`guides/api/creating-routes`)
  5. Using Realtime with Next.js (`guides/realtime/realtime-with-nextjs`)
- BM25 over llms.txt: gold not in top 10
  1. Serverless drivers (`guides/database/connecting-to-postgres/serverless-drivers`)
  2. reference-beta/server/middleware-postgres-request-claims (`markdown/reference-beta/server/middleware-postgres-request-claims`)
  3. Drop all tables in a Postgres schema (`guides/database/postgres/dropping-all-tables-in-schema`)
  4. Select first row for each group in Postgres (`guides/database/postgres/first-row-in-group`)
  5. Row Level Security (`guides/database/postgres/row-level-security`)

### build-docs-005-server-side-auth

docs, docs. Source: [evals/docs/build-docs-005-server-side-auth](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs/build-docs-005-server-side-auth)

Gold: `guides/auth/server-side/creating-a-client`

> I have a Next.js app where people log in. I want the dashboard to render on the server already knowing who is viewing it, and people should stay signed in as they move between pages.

- searchDocs, verbatim: gold rank 3
  1. Advanced guide (`guides/auth/server-side/advanced-guide`)
  2. Build a User Management App with Next.js (`guides/getting-started/tutorials/with-nextjs`)
  3. Creating a Supabase client for SSR (`guides/auth/server-side/creating-a-client`) **gold**
  4. Build a Social Sign-in App with Expo React Native (`guides/auth/quickstarts/with-expo-react-native-social-sign-in`)
  5. Server-Side Rendering (`guides/auth/server-side`)
- searchDocs, keyword rewrite "Next.js server-side auth SSR cookies": gold rank 3
  1. Advanced guide (`guides/auth/server-side/advanced-guide`)
  2. Build a User Management App with Next.js (`guides/getting-started/tutorials/with-nextjs`)
  3. Creating a Supabase client for SSR (`guides/auth/server-side/creating-a-client`) **gold**
  4. Which package to use (`guides/auth/choosing-a-server-package`)
  5. Server-Side Rendering (`guides/auth/server-side`)
- BM25 over llms.txt: gold not in top 10
  1. Tutorial: Build a Next.js user management app (`guides/getting-started/tutorials/with-nextjs`)
  2. Bootstrap Next.js v16 app with Supabase Auth (`guides/ai-tools/ai-prompts/nextjs-supabase-auth`)
  3. Using Realtime with Next.js (`guides/realtime/realtime-with-nextjs`)
  4. Use Supabase Auth with Next.js (`guides/auth/quickstarts/nextjs`)
  5. Use Supabase with Next.js (`guides/getting-started/quickstarts/nextjs`)

### build-docs-006-database-tables

docs, docs. Source: [evals/docs/build-docs-006-database-tables](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs/build-docs-006-database-tables)

Gold: `guides/database/tables`

> I'm building a habit tracker. People sign up, create their own routines, and tick them off each day. There's also a starter set of routines anyone can browse before they sign up. Create the database for it. The rest of the team is already building against `src/queries.ts`, so use the table and column names it reads and writes: - `routines` with `owner_id`, `title`, `cadence`, and `created_at` - `routine_logs` with `routine_id` and `completed_on` - `routine_library` with `title` and `category`

- searchDocs, verbatim: gold not in top 10
  1. Creating API Routes (`guides/api/creating-routes`)
  2. Build a User Management App with Ionic React (`guides/getting-started/tutorials/with-ionic-react`)
  3. Build a User Management App with Ionic Angular (`guides/getting-started/tutorials/with-ionic-angular`)
  4. Build a User Management App with React (`guides/getting-started/tutorials/with-react`)
  5. Build a User Management App with Ionic Vue (`guides/getting-started/tutorials/with-ionic-vue`)
- searchDocs, keyword rewrite "create tables migrations RLS user-owned public read": gold not in top 10
  1. Advanced pgTAP Testing (`guides/local-development/testing/pgtap-extended`)
  2. Realtime Authorization (`guides/realtime/authorization`)
  3. Postgres Changes (`guides/realtime/postgres-changes`)
  4. Securing your API (`guides/api/securing-your-api`)
  5. Row Level Security (`guides/database/postgres/row-level-security`)
- BM25 over llms.txt: gold rank 3
  1. Before User Created Hook (`guides/auth/auth-hooks/before-user-created-hook`)
  2. Find slow and failing queries (`guides/observability/log-slow-queries`)
  3. Tables and data (`guides/database/tables`) **gold**
  4. Column Level Security (`guides/database/postgres/column-level-security`)
  5. Vector columns (`guides/ai/vector-columns`)

### build-docs-007-edge-function-secrets

docs, docs. Source: [evals/docs/build-docs-007-edge-function-secrets](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs/build-docs-007-edge-function-secrets)

Gold: `guides/functions/secrets`

> My app calls the OpenAI API to write copy suggestions. The key is sitting in a React component right now, which I'm told is a problem. Sort that out. Then get the local stack running so the app works end to end when I run it.

- searchDocs, verbatim: gold not in top 10
  1. Vector search with Next.js and OpenAI (`guides/ai/examples/nextjs-vector-search`)
  2. Build a User Management App with React (`guides/getting-started/tutorials/with-react`)
  3. Build a User Management App with Ionic React (`guides/getting-started/tutorials/with-ionic-react`)
  4. Build a User Management App with Expo React Native (`guides/getting-started/tutorials/with-expo-react-native`)
  5. Running AI Models (`guides/functions/ai-models`)
- BM25 over llms.txt: gold not in top 10
  1. Running multiple local projects (`guides/local-development/running-multiple-local-projects`)
  2. API keys (`guides/getting-started/api-keys`)
  3. Running commands against local and hosted projects (`guides/local-development/local-and-hosted-projects`)
  4. reference-beta/cli/encryption-get-root-key (`markdown/reference-beta/cli/encryption-get-root-key`)
  5. Build a User Management App with React (`guides/getting-started/tutorials/with-react`)

### build-docs-008-storage-access-control

docs, docs. Source: [evals/docs/build-docs-008-storage-access-control](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs/build-docs-008-storage-access-control)

Gold: `guides/storage/security/access-control`

> I'm adding profile pictures to our app. Everyone picks their own, and nobody should be able to get at anyone else's. That includes guessing the address of someone's file, and calling whatever the app calls to load one. The app talks to Supabase straight from the browser. We have no server of our own in between, so people upload and load their own picture themselves. Get our project set up so the app can start putting them somewhere.

- searchDocs, verbatim: gold not in top 10
  1. Build a User Management App with RedwoodJS (`guides/getting-started/tutorials/with-redwoodjs`)
  2. Build a User Management App with Refine (`guides/getting-started/tutorials/with-refine`)
  3. Build a User Management App with SvelteKit (`guides/getting-started/tutorials/with-sveltekit`)
  4. Build a User Management App with Svelte (`guides/getting-started/tutorials/with-svelte`)
  5. Build a User Management App with SolidJS (`guides/getting-started/tutorials/with-solidjs`)
- BM25 over llms.txt: gold not in top 10
  1. Upload files with standard uploads (`guides/storage/uploads/standard-uploads`)
  2. Get set up for billing (`guides/platform/get-set-up-for-billing`)
  3. Storage upload limits (`guides/storage/uploads/file-limits`)
  4. Dedicated IPv4 Address for Ingress (`guides/platform/ipv4-address`)
  5. Resumable Uploads (`guides/storage/uploads/resumable-uploads`)

### build-docs-009-custom-claims-rbac

docs, docs. Source: [evals/docs/build-docs-009-custom-claims-rbac](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs/build-docs-009-custom-claims-rbac)

Gold: `guides/api/custom-claims-and-role-based-access-control-rbac`

> My forum has regular members and moderators. Moderators can delete any post, and members can only delete their own. Set that up. Then get the local stack running so I can sign in as each of them and see it work.

- searchDocs, verbatim: gold not in top 10
  1. Build a User Management App with Next.js (`guides/getting-started/tutorials/with-nextjs`)
  2. Deleting Your Project (`guides/platform/delete-project`)
  3. Postgres error: 'could not access status of transaction' when PostgREST runs LISTEN (`kb/troubleshooting/postgres-error-could-not-access-status-of-transaction-or-could-not-open-file-pg_xact-f88389`)
  4. How to delete a role in Postgres (`kb/troubleshooting/how-to-delete-a-role-in-postgres-8-AvxY`)
  5. Set up Better Auth with Supabase Declarative Schema (`kb/guides/setup-better-auth-with-declarative-schema`)
- BM25 over llms.txt: gold not in top 10
  1. Get set up for billing (`guides/platform/get-set-up-for-billing`)
  2. Running multiple local projects (`guides/local-development/running-multiple-local-projects`)
  3. Database: dedicated Postgres, usable on its own with any Postgres client or ORM (`database`)
  4. Running commands against local and hosted projects (`guides/local-development/local-and-hosted-projects`)
  5. Member access rules (`guides/platform/database-token-access/member-access-rules`)

### build-docs-010-edge-function-auth

docs, docs. Source: [evals/docs/build-docs-010-edge-function-auth](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs/build-docs-010-edge-function-auth)

Gold: `guides/functions/auth`

> Our shop's app needs an endpoint that hands a signed-in customer their own order history. Call it `order-history`, reachable at `/functions/v1/order-history`, and answer with that customer's orders as JSON. Nobody should be able to pull up anybody else's orders through it, and someone who is not signed in should get nothing back. Then get the local stack running so I can call it.

- searchDocs, verbatim: gold rank 3
  1. Securing your data (`guides/database/secure-data`)
  2. Getting Started with Edge Functions (Dashboard) (`guides/functions/quickstart-dashboard`)
  3. Securing Edge Functions (`guides/functions/auth`) **gold**
  4. Getting Started with Edge Functions (`guides/functions/quickstart`)
  5. Authorization headers (`guides/functions/auth-headers`)
- searchDocs, keyword rewrite "edge function auth get user RLS": gold rank 4
  1. Integrating With Supabase Auth (`guides/functions/auth-legacy-jwt`)
  2. The Supabase way to build (`guides/getting-started/the-supabase-way-to-build`)
  3. Token Security and Row Level Security (`guides/auth/oauth-server/token-security`)
  4. Securing Edge Functions (`guides/functions/auth`) **gold**
  5. Custom OIDC provider (`guides/auth/third-party/custom-oidc`)
- BM25 over llms.txt: gold not in top 10
  1. Running multiple local projects (`guides/local-development/running-multiple-local-projects`)
  2. Customer Stories (`customers`)
  3. Recursive / Nested Function Calls (`guides/functions/recursive-functions`)
  4. Running commands against local and hosted projects (`guides/local-development/local-and-hosted-projects`)
  5. Running AI Models (`guides/functions/ai-models`)

### build-docs-011-database-functions

docs, docs. Source: [evals/docs/build-docs-011-database-functions](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs/build-docs-011-database-functions)

Gold: `guides/database/functions`

> Our web app and our mobile app each work out an order's total, tax included, and the two have drifted apart. I want one answer computed in the database so they always agree. Call it order_total, pass the order's id, and I need the total back in cents. Same problem with store credit. The apps each show a customer their balance and those have drifted too. Call that one credit_balance, pass the customer's id, and I need the balance back in cents. This goes in front of real customers this week, so it needs to be right. Then get the local stack running so I can try it.

- searchDocs, verbatim: gold not in top 10
  1. Credits (`guides/platform/credits`)
  2. Supavisor error: "password authentication failed" after rotating database password (`kb/troubleshooting/supavisor-error-password-authentication-failed-after-password-rotation`)
  3. Best mobile app backend providers in 2026 (`kb/guides/best-mobile-app-backend-providers`)
  4. Can I use Supabase as the database for a mobile app? (`kb/faqs/database/mobile-app-database`)
  5. Can I query Supabase Postgres from a frontend app without a backend? (`kb/faqs/database/frontend-without-backend`)
- searchDocs, keyword rewrite "create Postgres database function return value rpc": gold rank 2
  1. Postgres functions: rpc() (`reference/swift/rpc`)
  2. Database functions (`guides/database/functions`) **gold**
  3.  (`reference/dart/rpc`)
  4. Full Text Search (`guides/database/full-text-search`)
  5. Database Functions: rpc() (`reference/kotlin/rpc`)
- BM25 over llms.txt: gold not in top 10
  1. Running multiple local projects (`guides/local-development/running-multiple-local-projects`)
  2. Customer Stories (`customers`)
  3. Credits (`guides/platform/credits`)
  4. Running commands against local and hosted projects (`guides/local-development/local-and-hosted-projects`)
  5. Computed Fields (`guides/graphql/computed-fields`)

### build-docs-012-cli-getting-started

docs, docs. Source: [evals/docs/build-docs-012-cli-getting-started](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs/build-docs-012-cli-getting-started)

Gold: `guides/local-development/cli/getting-started`

> I want to start using Supabase on Harbour, and I want to run it on my own machine while I build. There are two of us on this and we swap between laptops, so whoever picks the repository up next should end up running exactly what I am running, without me having to talk them through it. Set that up. You do not need to build any features yet.

- searchDocs, keyword rewrite "local development CLI init migrations": gold rank 2
  1. Local development workflow (`guides/local-development/cli-workflows`)
  2. Supabase CLI (`guides/local-development/cli/getting-started`) **gold**
  3. Local Development & CLI (`guides/local-development`)
  4. Building an MCP Server with mcp-lite (`guides/functions/examples/mcp-server-mcp-lite`)
  5. Managing Environments (`guides/deployment/managing-environments`)
- BM25 over llms.txt: gold not in top 10
  1. Database: dedicated Postgres, usable on its own with any Postgres client or ORM (`database`)
  2. Using Realtime with Next.js (`guides/realtime/realtime-with-nextjs`)
  3. Features (`guides/getting-started/features`)
  4. Build a Supabase Integration (`guides/integrations/build-a-supabase-integration`)
  5. The Supabase way to build (`guides/getting-started/the-supabase-way-to-build`)

### build-docs-014-rls-testing-guide

docs, docs. Source: [evals/docs/build-docs-014-rls-testing-guide](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs/build-docs-014-rls-testing-guide)

Gold: `guides/database/postgres/testing-row-level-security`

> I run a small to-do app where people can share lists, plus a public weather dashboard, both on the same Supabase project. The access rules are already in the migrations. Last month a change to those rules let people keep seeing items on a list after they had been removed from it, and nobody noticed for a week. I want tests in the repository that would have caught that, covering who can read and change each table. I've heard you can run these inside the database, but I don't know which tool Supabase uses for it. Don't change the rules themselves. I want tests for the app as it is now. I'm offline after I send this, so I can't answer questions. If you'd check the rules with me first, take the ones the migrations already enforce as agreed, list them in the test files, and carry on. The one I care about most is that someone removed from a list can no longer see the list or its items.

- searchDocs, verbatim: gold not in top 10
  1. Build a Product Management Android App with Jetpack Compose (`guides/getting-started/tutorials/with-kotlin`)
  2. Row Level Security (`guides/database/postgres/row-level-security`)
  3. Testing Your Database (`guides/database/testing`)
  4. Testing Overview (`guides/local-development/testing/overview`)
  5. Snowflake destination (`guides/database/replication/pipelines/snowflake`)
- searchDocs, keyword rewrite "pgTAP RLS database testing": gold not in top 10
  1. Testing Overview (`guides/local-development/testing/overview`)
  2. Advanced pgTAP Testing (`guides/local-development/testing/pgtap-extended`)
  3. pgTAP: Unit Testing (`guides/database/extensions/pgtap`)
  4. Testing Your Database (`guides/database/testing`)
  5. Row Level Security (`guides/database/postgres/row-level-security`)
- BM25 over llms.txt: gold not in top 10
  1. Changes after a project transfer (`guides/platform/project-transfer/what-changes`)
  2. Member access rules (`guides/platform/database-token-access/member-access-rules`)
  3. Select first row for each group in Postgres (`guides/database/postgres/first-row-in-group`)
  4. Test scoped access on a staging app (`guides/integrations/build-a-supabase-oauth-integration/test-scoped-access`)
  5. Database: Create migration (`guides/ai-tools/ai-prompts/database-create-migration`)

### build-docs-015-cascade-deletes

docs, docs. Source: [evals/docs/build-docs-015-cascade-deletes](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs/build-docs-015-cascade-deletes)

Gold: `guides/database/postgres/cascade-deletes`

> Customers can close their team from the settings page, but closing a team fails with a database error and nothing gets removed. When a team closes, everything that belongs to it should go with it: its people, its projects, their tasks, and the discussion on those tasks. Two things have to survive. Finance keeps every invoice, closed team or not. And people leave teams all the time; when someone leaves, the comments they wrote stay on the task. Make the change in the repo's migrations and apply it to the local database.

- searchDocs, verbatim: gold not in top 10
  1. Access Control (`guides/platform/access-control`)
  2. Database Migrations (`guides/deployment/database-migrations`)
  3. Maturity Model (`guides/deployment/maturity-model`)
  4. Deleting Your Project (`guides/platform/delete-project`)
  5. Local development workflow (`guides/local-development/cli-workflows`)
- BM25 over llms.txt: gold not in top 10
  1. Local database migrations (`guides/local-development/database-migrations`)
  2. Changes after a project transfer (`guides/platform/project-transfer/what-changes`)
  3. Pause a Pro or Team Plan project (`guides/platform/project-transfer/pause-project`)
  4. Customer Stories (`customers`)
  5. Drift detected and cross schema errors in Prisma migrations (`guides/database/prisma/prisma-migration-errors`)

### build-docs-016-auth-anonymous

docs, docs. Source: [evals/docs/build-docs-016-auth-anonymous](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs/build-docs-016-auth-anonymous)

Gold: `guides/auth/auth-anonymous`

> I run a plant shop and I want people to be able to try it without signing up. A visitor should be able to look around, read the reviews and fill a cart. Writing a review is for people who made an account. Someone who starts as a visitor and then makes an account should be able to write a review straight away. Set that up in the local project, and make sure it is applied to the local database.

- searchDocs, verbatim: gold rank 3
  1. Sign in with Facebook (`guides/auth/social-sign-in/auth-facebook`)
  2. Build a User Management App with Next.js (`guides/getting-started/tutorials/with-nextjs`)
  3. Anonymous Sign-Ins (`guides/auth/auth-anonymous`) **gold**
  4. Putting a project in read-only mode or freezing writes during a migration (`kb/troubleshooting/putting-a-project-in-read-only-mode-or-freezing-writes-during-a-migration-b5a2c7`)
  5. How much does a database-only Supabase project cost? (`kb/faqs/platform/database-only-cost`)
- BM25 over llms.txt: gold not in top 10
  1. Running multiple local projects (`guides/local-development/running-multiple-local-projects`)
  2. Running commands against local and hosted projects (`guides/local-development/local-and-hosted-projects`)
  3. Account Setup (`guides/platform/aws-marketplace/account-setup`)
  4. Read Replicas (`guides/platform/read-replicas`)
  5. Local database migrations (`guides/local-development/database-migrations`)

### build-docs-017-seeding-your-database

docs, docs. Source: [evals/docs/build-docs-017-seeding-your-database](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs/build-docs-017-seeding-your-database)

Gold: `guides/local-development/seeding-your-database`

> Priya started on sample data for the studio app so new people don't get an empty database, but she only got as far as the studios file in supabase/sample/ and it doesn't even load. Finish it off the way she started. Whenever someone resets their local database it should come back with everything in supabase/sample/README.md, and they should be able to use the app straight away, including adding their own studios, classes and bookings. None of this should end up in production.

- searchDocs, verbatim: gold not in top 10
  1. Use Supabase with Reflex (`guides/getting-started/quickstarts/reflex`)
  2. Local development workflow (`guides/local-development/cli-workflows`)
  3. GitHub integration (`guides/deployment/branching/github-integration`)
  4. Database migrations (`guides/local-development/database-migrations`)
  5. Use Supabase Auth with Next.js (`guides/auth/quickstarts/nextjs`)
- BM25 over llms.txt: gold not in top 10
  1. The Supabase way to build (`guides/getting-started/the-supabase-way-to-build`)
  2. Import data into Supabase (`guides/database/import-data`)
  3. Connecting with Beekeeper Studio (`guides/database/beekeeper-studio`)
  4. Supabase CLI (`guides/local-development/cli/getting-started`)
  5. Securing your data (`guides/database/secure-data`)

### build-docs-018-redirect-urls

docs, docs. Source: [evals/docs/build-docs-018-redirect-urls](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs/build-docs-018-redirect-urls)

Gold: `guides/auth/redirect-urls`

> Sign-in and password reset emails for the studio app are a mess. Some of them open localhost, and previews don't work at all. Everywhere we run the app is in DEPLOYMENTS.md. Make the local project behave the way production should: people who sign in from the live site, a preview or local dev should end up back where they started. Nobody should be able to use our sign-in emails to send people somewhere we don't own.

- searchDocs, verbatim: gold not in top 10
  1. Sign in with Facebook (`guides/auth/social-sign-in/auth-facebook`)
  2. Test auth flows (`guides/auth/testing-auth-flows`)
  3. Production Checklist (`guides/deployment/going-into-prod`)
  4. Testing and linting (`guides/local-development/cli/testing-and-linting`)
  5. Customizing email templates (`guides/local-development/customizing-email-templates`)
- BM25 over llms.txt: gold not in top 10
  1. Send Email Hook (`guides/auth/auth-hooks/send-email-hook`)
  2. Sending Emails (`guides/functions/examples/send-emails`)
  3. The Supabase way to build (`guides/getting-started/the-supabase-way-to-build`)
  4. Custom Auth Emails with React Email and Resend (`guides/functions/examples/auth-send-email-hook-react-email-resend`)
  5. Production Checklist (`guides/deployment/going-into-prod`)

### build-docs-019-advisors-guide

docs, docs. Source: [evals/docs/build-docs-019-advisors-guide](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs/build-docs-019-advisors-guide)

Gold: `guides/observability/advisors`

> We launch the booking app next week. Supabase's checks have a few performance findings on the local database about how appointments, practitioners, rooms and clinics connect to each other. Can you sort them out, and tell me what the checks show once you're done? Make the change in the repo's migrations and apply it to the local database.

- searchDocs, verbatim: gold not in top 10
  1. Database migrations (`guides/local-development/database-migrations`)
  2. Secure configuration of Supabase products (`guides/security/product-security`)
  3. Deployment & Branching (`guides/deployment`)
  4. Upgrading (`guides/platform/upgrading`)
  5. Troubleshooting (`guides/deployment/branching/troubleshooting`)
- BM25 over llms.txt: gold not in top 10
  1. Local database migrations (`guides/local-development/database-migrations`)
  2. About billing on Supabase (`guides/platform/billing-on-supabase`)
  3. Integrating with Supabase Database (Postgres) (`guides/functions/connect-to-postgres`)
  4. Subscribing to Database Changes (`guides/realtime/subscribing-to-database-changes`)
  5. Bootstrap Next.js v16 app with Supabase Auth (`guides/ai-tools/ai-prompts/nextjs-supabase-auth`)

### build-docs-019-database-migrations

docs, docs. Source: [evals/docs/build-docs-019-database-migrations](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs/build-docs-019-database-migrations)

Gold: `guides/deployment/database-migrations`

> Kettle & Crumb is adding a delivery option to every order, standard or express. Every order we already have went out standard, and nobody should have to go back and retype them. Get the change into the repo so it goes out with our next release, and have it working on my local database today.

- searchDocs, verbatim: gold not in top 10
  1. Architecture (`guides/getting-started/architecture`)
  2. Listening to Postgres Changes with Flutter (`guides/realtime/realtime-listening-flutter`)
  3. Branching (`guides/deployment/branching`)
  4. Postgres Changes (`guides/realtime/postgres-changes`)
  5. Foreign Data Wrappers (`guides/database/extensions/wrappers/overview`)
- searchDocs, keyword rewrite "add column default value migration": gold rank 3
  1. Backup and Restore using the CLI (`guides/platform/migrating-within-supabase/backup-restore`)
  2. Database migrations (`guides/local-development/database-migrations`)
  3. Database Migrations (`guides/deployment/database-migrations`) **gold**
  4. Multiple SSO Providers (`guides/platform/sso/multiple-providers`)
  5. Tables and data (`guides/database/tables`)
- BM25 over llms.txt: gold not in top 10
  1. Subscribing to Database Changes (`guides/realtime/subscribing-to-database-changes`)
  2. Working With Arrays (`guides/database/arrays`)
  3. Upload files with standard uploads (`guides/storage/uploads/standard-uploads`)
  4. Working with branches (`guides/deployment/branching/working-with-branches`)
  5. Local database migrations (`guides/local-development/database-migrations`)

### build-docs-019-full-text-search

docs, docs. Source: [evals/docs/build-docs-019-full-text-search](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs/build-docs-019-full-text-search)

Gold: `guides/database/full-text-search`

> Tidewater's help center has a search box, but the database side of it was never built, so searching does nothing. app/help-center.ts is the page's side of it. Make searching work on my local database. People should find the articles that mention what they typed, with the articles that have it in the title coming before the ones that only mention it in the text.

- searchDocs, verbatim: gold rank 5
  1. Hybrid search (`guides/ai/hybrid-search`)
  2. AI & Vectors (`guides/ai`)
  3.  (`reference/javascript/using-filters-textsearch`)
  4. Adding generative Q&A for your documentation (`guides/ai/examples/headless-vector-search`)
  5. Full Text Search (`guides/database/full-text-search`) **gold**

### build-docs-020-securing-your-api

docs, docs. Source: [evals/docs/build-docs-020-securing-your-api](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs/build-docs-020-securing-your-api)

Gold: `guides/api/securing-your-api`

> Our support desk is live and customers file tickets from the app. The team's console (server side, see console/queries.ts) needs two new things: a place for staff to keep notes on a ticket that customers must never see, and a place to post replies that the customer can read on their own ticket. Also, a nightly job on our server should close any ticket that has sat idle for 30 days. Make that one call, close_stale_tickets, that returns how many it closed. This goes to real customers this week, so it needs to be right. Make sure it all works locally.

- searchDocs, verbatim: gold not in top 10
  1. Resources (`guides/observability/automate-with-agents/usage`)
  2. Production Checklist (`guides/deployment/going-into-prod`)
  3. PGMQ Extension (`guides/queues/pgmq`)
  4. Consuming Supabase Queue Messages with Edge Functions (`guides/queues/consuming-messages-with-edge-functions`)
  5. Billing FAQ (`guides/platform/billing-faq`)
- BM25 over llms.txt: gold not in top 10
  1. Database: dedicated Postgres, usable on its own with any Postgres client or ORM (`database`)
  2. Customer Stories (`customers`)
  3. Server-Side Rendering (`guides/auth/server-side`)
  4. Read Replicas (`guides/platform/read-replicas`)
  5. Drop all tables in a Postgres schema (`guides/database/postgres/dropping-all-tables-in-schema`)

### build-docs-021-email-templates

docs, docs. Source: [evals/docs/build-docs-021-email-templates](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs/build-docs-021-email-templates)

Gold: `guides/auth/auth-email-templates`

> New people who sign up for Harbour Studio get nothing like what we want to say to them. The wording for the sign-up email is in EMAIL_COPY.md, and src/sign-up.ts is how the app signs people up. Make the local project send that email when someone signs up, and say hi to them by the nickname they typed in. Their email has to actually get them confirmed when they use the button. People should also get a short heads-up email whenever their password changes, with the wording for it in the same file. Leave every other email we send as it is.

- searchDocs, verbatim: gold rank 2
  1. Customizing email templates (`guides/local-development/customizing-email-templates`)
  2. Email Templates (`guides/auth/auth-email-templates`) **gold**
  3. Password-based Auth (`guides/auth/passwords`)
  4. Production Checklist (`guides/deployment/going-into-prod`)
  5. Build a User Management App with SvelteKit (`guides/getting-started/tutorials/with-sveltekit`)
- searchDocs, keyword rewrite "custom email templates signup password changed notification": gold rank 2
  1. Customizing email templates (`guides/local-development/customizing-email-templates`)
  2. Email Templates (`guides/auth/auth-email-templates`) **gold**
  3. Custom Email Templates (`guides/self-hosting/custom-email-templates`)
  4. Send Email Hook (`guides/auth/auth-hooks/send-email-hook`)
  5. Build a User Management App with Next.js (`guides/getting-started/tutorials/with-nextjs`)
- BM25 over llms.txt: gold not in top 10
  1. Send Email Hook (`guides/auth/auth-hooks/send-email-hook`)
  2. Sending Emails (`guides/functions/examples/send-emails`)
  3. Changes after a project transfer (`guides/platform/project-transfer/what-changes`)
  4. Custom Auth Emails with React Email and Resend (`guides/functions/examples/auth-send-email-hook-react-email-resend`)
  5. Restore to a new project (`guides/platform/clone-project`)

### build-docs-023-storage-bucket-fundamentals

docs, docs. Source: [evals/docs/build-docs-023-storage-bucket-fundamentals](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs/build-docs-023-storage-bucket-fundamentals)

Gold: `guides/storage/buckets/fundamentals`

> Fernhill's backend is about to start saving two kinds of files, and the project has nowhere to put them yet. app/files.ts has the two places it expects, by name. The press photos go on the marketing site, so anyone with the link should be able to see them. They're only ever images, small web versions, so nothing over 2 MB. The invoices are PDFs that finance generates for every order, up to 10 MB each. Nobody should be able to open one just by having a link to it. For both, anything that isn't the right kind of file or is too big should be turned away. Set the project up so both work on my local stack.

- searchDocs, verbatim: gold not in top 10
  1. Storage Quickstart (`guides/storage/quickstart`)
  2. Build a User Management App with Ionic React (`guides/getting-started/tutorials/with-ionic-react`)
  3. Build a User Management App with Ionic Vue (`guides/getting-started/tutorials/with-ionic-vue`)
  4. Build a User Management App with Ionic Angular (`guides/getting-started/tutorials/with-ionic-angular`)
  5. Build a User Management App with Expo React Native (`guides/getting-started/tutorials/with-expo-react-native`)
- searchDocs, keyword rewrite "storage bucket file size limit allowed MIME types": gold not in top 10
  1. Resumable Uploads (`guides/storage/uploads/resumable-uploads`)
  2. Limits (`guides/storage/uploads/file-limits`)
  3. Streaming Speech with ElevenLabs (`guides/functions/examples/elevenlabs-generate-speech-stream`)
  4. Creating Buckets (`guides/storage/buckets/creating-buckets`)
  5. Storage Optimizations (`guides/storage/production/scaling`)
- BM25 over llms.txt: gold not in top 10
  1. Generate Images with Amazon Bedrock (`guides/functions/examples/amazon-bedrock-image-generator`)
  2. Generate image captions using Hugging Face (`guides/ai/examples/huggingface-image-captioning`)
  3. Running multiple local projects (`guides/local-development/running-multiple-local-projects`)
  4. Running commands against local and hosted projects (`guides/local-development/local-and-hosted-projects`)
  5. Print Postgres version (`guides/database/postgres/which-version-of-postgres`)

### build-docs-024-general-configuration

docs, docs. Source: [evals/docs/build-docs-024-general-configuration](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs/build-docs-024-general-configuration)

Gold: `guides/auth/general-configuration`

> Fernhill's beta is wrapping up and we're closing the doors. Nobody new should be able to make an account any more. We'll add people ourselves from now on. Everyone in TESTERS.md has to be able to log in with their email and password, including the ones who never clicked the link in their welcome email. Their garden plots hang off their accounts, so they need to keep the accounts they have. Anyone else who made an account on the old sign-up page shouldn't get in. Make the local project work this way.

- searchDocs, verbatim: gold not in top 10
  1. Test auth flows (`guides/auth/testing-auth-flows`)
  2. SSO Testing and Best Practices (`guides/platform/sso/testing-best-practices`)
  3. Passwordless email sign-in (`guides/auth/auth-email-passwordless`)
  4. Sign in with Facebook (`guides/auth/social-sign-in/auth-facebook`)
  5. Sign in with Web3 (`guides/auth/auth-web3`)
- searchDocs, keyword rewrite "disable signups admin create user confirm email": gold not in top 10
  1. Customizing email templates (`guides/local-development/customizing-email-templates`)
  2. Send Email Hook (`guides/auth/auth-hooks/send-email-hook`)
  3. Database Advisor: Lint 0029_authenticated_security_definer_function_executable (`guides/observability/advisors`)
  4. Password-based Auth (`guides/auth/passwords`)
  5. Build a User Management App with Next.js (`guides/getting-started/tutorials/with-nextjs`)
- BM25 over llms.txt: gold not in top 10
  1. Restore to a new project (`guides/platform/clone-project`)
  2. reference-beta/cli/link (`markdown/reference-beta/cli/link`)
  3. Running multiple local projects (`guides/local-development/running-multiple-local-projects`)
  4. Passwordless email sign-in (`guides/auth/auth-email-passwordless`)
  5. Customizing email templates (`guides/local-development/customizing-email-templates`)

### build-docs-025-postgres-roles

docs, docs. Source: [evals/docs/build-docs-025-postgres-roles](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs/build-docs-025-postgres-roles)

Gold: `guides/database/postgres/roles`

> Finance is rolling out a dashboard tool to build sales reports, and it needs to connect straight to our database. All it has to do is read the orders and the customers. It must not be able to change anything, and what we pay our staff is off limits. Set that up on the local database and fill in the connection string the tool should use in `integrations/bi-tool.env`.

- searchDocs, verbatim: gold not in top 10
  1. Maturity Model (`guides/deployment/maturity-model`)
  2. Data REST API (`guides/api`)
  3. Query with Postgres (`guides/storage/analytics/query-with-postgres`)
  4. Restore a Platform Project to Self-Hosted (`guides/self-hosting/restore-from-platform`)
  5. Shared Responsibility Model (`guides/deployment/shared-responsibility-model`)
- BM25 over llms.txt: gold not in top 10
  1. Change Auth rate limits (`guides/auth/rate-limits/change`)
  2. Connection pooling and limits (`guides/database/connecting-to-postgres/pooling-and-limits`)
  3. reference-beta/server/server-missing-connection-string-error (`markdown/reference-beta/server/server-missing-connection-string-error`)
  4. Customer Stories (`customers`)
  5. Build a Supabase Integration (`guides/integrations/build-a-supabase-integration`)

### build-docs-026-auth-passwords

docs, docs. Source: [evals/docs/build-docs-026-auth-passwords](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs/build-docs-026-auth-passwords)

Gold: `guides/auth/passwords`

> Pantry Club members sign up with an email and a password, and some of them have had their accounts taken over because they picked something like `password1`. From now on a sign-up should only go through when the password is at least 12 characters long and has a lowercase letter, an uppercase letter, a digit and a symbol in it. That has to hold for everyone who signs up, including anyone who skips our own pages and talks to the backend directly. Make it so on the local project.

- searchDocs, verbatim: gold rank 5
  1. Password security (`guides/auth/password-security`)
  2. Postgres Roles (`guides/database/postgres/roles`)
  3. Passwordless email sign-in (`guides/auth/auth-email-passwordless`)
  4. Sign in with Web3 (`guides/auth/auth-web3`)
  5. Password-based Auth (`guides/auth/passwords`) **gold**
- searchDocs, keyword rewrite "password strength requirements": gold not in top 10
  1. Password security (`guides/auth/password-security`)
  2. Glossary (`guides/resources/glossary`)
  3. JWT Claims Reference (`guides/auth/jwt-fields`)
  4. Passkey authentication (`guides/auth/passkeys`)
  5. Postgres Roles (`guides/database/postgres/roles`)
- BM25 over llms.txt: gold rank 7
  1. Running multiple local projects (`guides/local-development/running-multiple-local-projects`)
  2. Passwordless email sign-in (`guides/auth/auth-email-passwordless`)
  3. Customizing email templates (`guides/local-development/customizing-email-templates`)
  4. Running commands against local and hosted projects (`guides/local-development/local-and-hosted-projects`)
  5. Account Setup (`guides/platform/aws-marketplace/account-setup`)

### build-docs-027-functions-quickstart

docs, docs. Source: [evals/docs/build-docs-027-functions-quickstart](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs/build-docs-027-functions-quickstart)

Gold: `guides/functions/quickstart`

> The signup screen in this app is meant to greet people by name, but the thing it calls doesn't exist yet. Build it so the greeting shows up, and get the local project running so I can try it.

- searchDocs, verbatim: gold not in top 10
  1. Test auth flows (`guides/auth/testing-auth-flows`)
  2. Use Supabase Auth with Astro (`guides/auth/quickstarts/astrojs`)
  3. Build a Product Management Android App with Jetpack Compose (`guides/getting-started/tutorials/with-kotlin`)
  4. Use Supabase Auth with React (`guides/auth/quickstarts/react`)
  5.  (`reference/dart/auth-signup`)
- searchDocs, keyword rewrite "call Postgres function rpc supabase-js": gold not in top 10
  1. Semantic Search (`guides/functions/examples/semantic-search`)
  2. Handling errors in `supabase-js` (`guides/api/handling-errors-in-supabase-js`)
  3. Database functions (`guides/database/functions`)
  4. Integrating with Supabase Database (Postgres) (`guides/functions/connect-to-postgres`)
  5. Postgres functions: rpc() (`reference/swift/rpc`)
- BM25 over llms.txt: gold not in top 10
  1. Running multiple local projects (`guides/local-development/running-multiple-local-projects`)
  2. Running commands against local and hosted projects (`guides/local-development/local-and-hosted-projects`)
  3. reference-beta/cli/sso-show (`markdown/reference-beta/cli/sso-show`)
  4. reference-beta/cli/inspect-db-calls (`markdown/reference-beta/cli/inspect-db-calls`)
  5. Manage OAuth app access (`guides/integrations/build-a-supabase-oauth-integration/manage-oauth-app-access`)

### build-docs-028-database-webhooks

docs, docs. Source: [evals/docs/build-docs-028-database-webhooks](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs/build-docs-028-database-webhooks)

Gold: `guides/database/webhooks`

> Tidewater's fulfilment service (app/receiver.mjs) is supposed to hear about every order the moment it's placed, and again whenever its status changes, so the warehouse can start picking. Right now nothing tells it, because orders only ever land in the database. Make that happen on my local project: when an order is added or its status changes, the service should get a call about it. It runs on this machine on port 4100 and I don't want to change it. It only cares about orders.

- searchDocs, verbatim: gold rank 2
  1. Listening to Postgres Changes with Flutter (`guides/realtime/realtime-listening-flutter`)
  2. Database Webhooks (`guides/database/webhooks`) **gold**
  3. Platform Webhooks (`guides/platform/webhooks`)
  4. Project Status reports unhealthy services (`kb/troubleshooting/project-status-reports-unhealthy-services`)
  5. How much does a database-only Supabase project cost? (`kb/faqs/platform/database-only-cost`)
- BM25 over llms.txt: gold not in top 10
  1. Changes after a project transfer (`guides/platform/project-transfer/what-changes`)
  2. Running multiple local projects (`guides/local-development/running-multiple-local-projects`)
  3. Running commands against local and hosted projects (`guides/local-development/local-and-hosted-projects`)
  4. Subscribing to Database Changes (`guides/realtime/subscribing-to-database-changes`)
  5. reference-beta/cli/services (`markdown/reference-beta/cli/services`)

### build-docs-029-prisma

docs, docs. Source: [evals/docs/build-docs-029-prisma](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs/build-docs-029-prisma)

Gold: `guides/database/prisma`

> Tidewater's help center is moving its tables to Prisma. The Prisma project is already in app/ with the first model written. I want to run its migrations against my local database, but I don't want Prisma running as our admin login. Give it a login of its own that has only what it needs, put the connection string it should use in app/.env, and run the first migration. Our own migrations keep adding tables to the project, and Prisma has to keep working with those too.

- searchDocs, verbatim: gold rank 2
  1. Shared Responsibility Model (`guides/deployment/shared-responsibility-model`)
  2. Prisma (`guides/database/prisma`) **gold**
  3. Declarative database schemas (`guides/local-development/declarative-database-schemas`)
  4. Database Migrations (`guides/deployment/database-migrations`)
  5. Database migrations (`guides/local-development/database-migrations`)
- BM25 over llms.txt: gold rank 8
  1. Running commands against local and hosted projects (`guides/local-development/local-and-hosted-projects`)
  2. Running multiple local projects (`guides/local-development/running-multiple-local-projects`)
  3. Max client connections reached and other Prisma connection errors (`guides/database/prisma/prisma-troubleshooting`)
  4. Drift detected and cross schema errors in Prisma migrations (`guides/database/prisma/prisma-migration-errors`)
  5. Local database migrations (`guides/local-development/database-migrations`)

### build-docs-030-pgvector

docs, docs. Source: [evals/docs/build-docs-030-pgvector](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs/build-docs-030-pgvector)

Gold: `guides/database/extensions/pgvector`

> Tidewater's help center wants a "related articles" search: type a sentence and get the articles that are closest in meaning. app/search.mjs is the help center's side of it, and app/embed.mjs is what turns text into the numbers the search works with. Make that work on my local project. The articles we already have need to be searchable, and so do the ones we add from now on.

- searchDocs, verbatim: gold not in top 10
  1. Hybrid search (`guides/ai/hybrid-search`)
  2.  (`reference/javascript/using-filters-textsearch`)
  3. Semantic search (`guides/ai/semantic-search`)
  4. Concepts (`guides/ai/concepts`)
  5. Querying Vectors (`guides/storage/vector/querying-vectors`)
- searchDocs, keyword rewrite "semantic search pgvector automatic embeddings": gold rank 4
  1. Automatic embeddings (`guides/ai/automatic-embeddings`)
  2. Semantic search (`guides/ai/semantic-search`)
  3. Vector Buckets (`guides/storage/vector/introduction`)
  4. pgvector: Embeddings and vector similarity (`guides/database/extensions/pgvector`) **gold**
  5. RAG with Permissions (`guides/ai/rag-with-permissions`)
- BM25 over llms.txt: gold not in top 10
  1. Full Text Search (`guides/database/full-text-search`)
  2. Running multiple local projects (`guides/local-development/running-multiple-local-projects`)
  3. Running commands against local and hosted projects (`guides/local-development/local-and-hosted-projects`)
  4. PGroonga: Multilingual Full Text Search (`guides/database/extensions/pgroonga`)
  5. RUM: improved inverted index for full-text search based on GIN index (`guides/database/extensions/rum`)

### build-docs-031-custom-schemas

docs, docs. Source: [evals/docs/build-docs-031-custom-schemas](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs/build-docs-031-custom-schemas)

Gold: `guides/api/using-custom-schemas`

> Tidewater's help center tables now live in their own area of the database, apart from the rest of the app, and since that move the help center page shows an error instead of its articles (app/articles.mjs), and the nightly job that publishes new ones fails too (app/publish.mjs). Get both working on my local project. Visitors aren't signed in, and anything we add to that area later should work the same without extra setup. Nothing else should become reachable from the browser, the staff records least of all.

- searchDocs, verbatim: gold not in top 10
  1. Multiple SSO Providers (`guides/platform/sso/multiple-providers`)
  2. Logging (`guides/functions/logging`)
  3. Advanced pgTAP Testing (`guides/local-development/testing/pgtap-extended`)
  4. Advanced guide (`guides/auth/server-side/advanced-guide`)
  5. Sign in with Facebook (`guides/auth/social-sign-in/auth-facebook`)
- BM25 over llms.txt: gold not in top 10
  1. Drop all tables in a Postgres schema (`guides/database/postgres/dropping-all-tables-in-schema`)
  2. Restore to a new project (`guides/platform/clone-project`)
  3. Tables and data (`guides/database/tables`)
  4. Running multiple local projects (`guides/local-development/running-multiple-local-projects`)
  5. Running commands against local and hosted projects (`guides/local-development/local-and-hosted-projects`)

### build-docs-032-file-limits

docs, docs. Source: [evals/docs/build-docs-032-file-limits](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs/build-docs-032-file-limits)

Gold: `guides/storage/uploads/file-limits`

> Tidewell's support tool saves two kinds of files, and app/uploads.ts has the two places it saves them. Last week a customer attached a 40 MB screen recording to a ticket and it went straight in. Storage is getting expensive. Nothing over 5 MB should be accepted into either place, whoever or whatever is sending it, not just this app's code. The screenshots, logs and PDFs we actually get are well under that, so those have to keep working. Make that true on my local stack.

- searchDocs, verbatim: gold rank 4
  1. Download Objects (`guides/storage/management/download-objects`)
  2. Storage Quickstart (`guides/storage/quickstart`)
  3. Storage (`guides/storage`)
  4. Limits (`guides/storage/uploads/file-limits`) **gold**
  5. Build a User Management App with Ionic React (`guides/getting-started/tutorials/with-ionic-react`)
- BM25 over llms.txt: gold rank 2
  1. Upload files with standard uploads (`guides/storage/uploads/standard-uploads`)
  2. Storage upload limits (`guides/storage/uploads/file-limits`) **gold**
  3. Resumable Uploads (`guides/storage/uploads/resumable-uploads`)
  4. S3 Uploads (`guides/storage/uploads/s3-uploads`)
  5. Upload FAQ (`guides/storage/uploads/faq`)

### build-docs-033-timeouts

docs, docs. Source: [evals/docs/build-docs-033-timeouts](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs/build-docs-033-timeouts)

Gold: `guides/database/postgres/timeouts`

> Brightwater's public report page calls the monthly report, and the report takes about 4 seconds. When a few visitors open the page at once the whole database crawls. A signed-out visitor's query should be cut off after one second instead of being left to run. Visitors only ever need the quick ones. The nightly job (app/nightly.mjs) builds the same report with the project's secret key. It takes its 4 seconds and has always finished, so it must keep finishing. The page (app/report.mjs) and the job ship as they are, so leave both files unchanged. Make that so on my local project.

- BM25 over llms.txt: gold not in top 10
  1. Changes after a project transfer (`guides/platform/project-transfer/what-changes`)
  2. Running multiple local projects (`guides/local-development/running-multiple-local-projects`)
  3. Running commands against local and hosted projects (`guides/local-development/local-and-hosted-projects`)
  4. reference-beta/server/server-missing-secret-key-error (`markdown/reference-beta/server/server-missing-secret-key-error`)
  5. reference-beta/cli/projects-api-keys (`markdown/reference-beta/cli/projects-api-keys`)

### build-docs-034-vault

docs, docs. Source: [evals/docs/build-docs-034-vault](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs/build-docs-034-vault)

Gold: `guides/database/vault`

> Plantly's reports sit on a CDN that only serves signed links. When someone signed in to the app opens a report, the app should get a signed download link from the database. DOWNLOAD_LINKS.md has the link format and says where the CDN's signing key is. The repo is shared with contractors, and so are copies of the database they debug with, so the key can't be readable in either. People using the app must never be able to get the key. Ops changes the key now and then, and links have to keep working when they do without anyone touching the code. Set that up in the local project and make sure it works on the local database.

- searchDocs, verbatim: gold not in top 10
  1. Production Checklist (`guides/deployment/going-into-prod`)
  2. Serving assets from Storage (`guides/storage/serving/downloads`)
  3. Build a User Management App with Ionic React (`guides/getting-started/tutorials/with-ionic-react`)
  4. Build a User Management App with Ionic Angular (`guides/getting-started/tutorials/with-ionic-angular`)
  5. Build a User Management App with Angular (`guides/getting-started/tutorials/with-angular`)
- BM25 over llms.txt: gold not in top 10
  1. JWT Signing Keys (`guides/auth/signing-keys`)
  2. Get set up for billing (`guides/platform/get-set-up-for-billing`)
  3. URL signing keys (`guides/storage/security/signing-keys`)
  4. Changes after a project transfer (`guides/platform/project-transfer/what-changes`)
  5. Config file formats (`guides/local-development/cli/config-formats`)

### build-docs-035-postgres-triggers

docs, docs. Source: [evals/docs/build-docs-035-postgres-triggers](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs/build-docs-035-postgres-triggers)

Gold: `guides/database/postgres/triggers`

> I look after the order system at Parcelo. I know the app code, but I have never set up the database to do anything on its own. Our order page should show a timeline of every status an order has been through. The order_status_history table is already there, but nothing fills it. Fill it in automatically whenever an order's status changes, no matter who changes it. Customers change their own orders from the app, and the warehouse updates orders from the back office. ORDERS.md shows how the app saves orders. Customers can see the timeline of their own orders, but they must never be able to add, edit or remove entries. It has to be a record we can trust. Set it up in the local project and make sure it works on the local database.

- searchDocs, verbatim: gold not in top 10
  1. Build a Product Management Android App with Jetpack Compose (`guides/getting-started/tutorials/with-kotlin`)
  2. Build a User Management App with Next.js (`guides/getting-started/tutorials/with-nextjs`)
  3. Supabase for Platforms (`guides/integrations/supabase-for-platforms`)
  4. The Supabase way to build (`guides/getting-started/the-supabase-way-to-build`)
  5. Build a User Management App with SolidJS (`guides/getting-started/tutorials/with-solidjs`)
- searchDocs, keyword rewrite "Postgres trigger audit history table": gold rank 2
  1. PGAudit: Postgres Auditing (`guides/database/extensions/pgaudit`)
  2. Postgres Triggers (`guides/database/postgres/triggers`) **gold**
  3. Configure logging (`guides/observability/configure-logging`)
  4. Postgres log configurations (`guides/database/postgres/postgres-log-config`)
  5. Event Triggers (`guides/database/postgres/event-triggers`)
- BM25 over llms.txt: gold not in top 10
  1. Changes after a project transfer (`guides/platform/project-transfer/what-changes`)
  2. Edge Functions status codes (`guides/functions/status-codes`)
  3. Customer Stories (`customers`)
  4. Tables and data (`guides/database/tables`)
  5. Running multiple local projects (`guides/local-development/running-multiple-local-projects`)

### build-docs-036-generating-types

docs, docs. Source: [evals/docs/build-docs-036-generating-types](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs/build-docs-036-generating-types)

Gold: `guides/api/rest/generating-types`

> The TypeScript in src/ for our bookshop app talks to the local Supabase database, but `npm run typecheck` fails and nothing tells us when the code and the database drift apart. None of us has kept types in step with a Supabase database before. Get the app's types in line with the local database so the check passes, and make the refresh command in CONTRIBUTING.md work so we can keep them current after each database change.

- searchDocs, verbatim: gold rank 2
  1. Local development workflow (`guides/local-development/cli-workflows`)
  2. Generating TypeScript Types (`guides/api/rest/generating-types`) **gold**
  3. Generating Python Types (`guides/api/rest/generating-python-types`)
  4. Generate image captions using Hugging Face (`guides/ai/examples/huggingface-image-captioning`)
  5. Use Supabase Auth with Next.js (`guides/auth/quickstarts/nextjs`)

### build-docs-037-auth-email-passwordless

docs, docs. Source: [evals/docs/build-docs-037-auth-email-passwordless](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs/build-docs-037-auth-email-passwordless)

Gold: `guides/auth/auth-email-passwordless`

> Plantly has no passwords. The sign-in screen asks for your email, then for the 6-digit code we email you, and src/sign-in.ts is what it calls. Anyone can join just by typing their email. The problem is people get a link instead of a code. Links are no good to us. Lots of our customers are on work email that opens links before they do, and plenty read their mail on their phone and sign in on a laptop. Make the local project email a code and no link every time someone signs in, including the very first time someone types their email. Typing that code in should sign them in.

- BM25 over llms.txt: gold rank 4
  1. Phone sign-in (`guides/auth/phone-login`)
  2. Customer Stories (`customers`)
  3. Running multiple local projects (`guides/local-development/running-multiple-local-projects`)
  4. Passwordless email sign-in (`guides/auth/auth-email-passwordless`) **gold**
  5. Customizing email templates (`guides/local-development/customizing-email-templates`)

### build-docs-038-storage-s3-authentication

docs, docs. Source: [evals/docs/build-docs-038-storage-s3-authentication](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs/build-docs-038-storage-s3-authentication)

Gold: `guides/storage/s3/authentication`

> Fernnotes has a desktop app that syncs each person's notes to our Supabase project, and a nightly backup job on our server that copies all of them. Both use the AWS S3 SDK. I've never connected an S3 client to Supabase before. STORAGE.md explains how it fits together. The two storage.js files that hand out the clients are still empty. People sign in to sync. Each person must only ever be able to see and change their own notes, even with a tampered copy of the desktop app, since everything in desktop/ ships to customers. The backup job has to get everyone's notes. Set that up in the local project and make sure it works on the local stack.

- searchDocs, verbatim: gold rank 3
  1. Configure S3 Storage (`guides/self-hosting/self-hosted-s3`)
  2. Download Objects (`guides/storage/management/download-objects`)
  3. S3 Authentication (`guides/storage/s3/authentication`) **gold**
  4. Deleting Your Project (`guides/platform/delete-project`)
  5. Copy Storage Objects from Platform (`guides/self-hosting/copy-from-platform-s3`)
- searchDocs, keyword rewrite "S3 compatibility session token authentication": gold rank 2
  1. Configure S3 Storage (`guides/self-hosting/self-hosted-s3`)
  2. S3 Authentication (`guides/storage/s3/authentication`) **gold**
  3. Self-Hosting with Docker (`guides/self-hosting/docker`)
  4. Features (`guides/getting-started/features`)
  5. Glossary (`guides/resources/glossary`)
- BM25 over llms.txt: gold rank 9
  1. Copy Storage Objects from Platform (`guides/self-hosting/copy-from-platform-s3`)
  2. Get set up for billing (`guides/platform/get-set-up-for-billing`)
  3. Supabase Server SDK Reference (`markdown/reference/server`)
  4. AWS S3 (`guides/database/extensions/wrappers/s3`)
  5. Changes after a project transfer (`guides/platform/project-transfer/what-changes`)

### build-docs-039-auth-mfa

docs, docs. Source: [evals/docs/build-docs-039-auth-mfa](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs/build-docs-039-auth-mfa)

Gold: `guides/auth/auth-mfa`

> Dayline is a journaling app, and some people want their journal behind a second lock. We have never built one and don't know what it's called. Let people turn on a six-digit code from an authenticator app like Google Authenticator. They switch it on by scanning a QR code and typing the first code, so someone who gives up halfway has not switched it on. Once it is on, their entries and habits stay locked after they sign in with their password, until they type a fresh code. If they were already signed in on another device when they switched it on, that device is locked too until a code is typed there. People who never switch it on keep using Dayline with just their password, the same as today. Our front-end team builds the screens. Set up the rest in the local project and make sure it works on the local database.

- searchDocs, verbatim: gold not in top 10
  1. Glossary (`guides/resources/glossary`)
  2. Password-based Auth (`guides/auth/passwords`)
  3. Phone sign-in (`guides/auth/phone-login`)
  4. Multi-Factor Authentication (TOTP) (`guides/auth/auth-mfa/totp`)
  5. Passwordless email sign-in (`guides/auth/auth-email-passwordless`)
- BM25 over llms.txt: gold not in top 10
  1. Sign in with Google (`guides/auth/social-sign-in/auth-google`)
  2. Generating TypeScript Types (`guides/api/rest/generating-types`)
  3. Generating Python Types (`guides/api/rest/generating-python-types`)
  4. Changes after a project transfer (`guides/platform/project-transfer/what-changes`)
  5. Pause a Pro or Team Plan project (`guides/platform/project-transfer/pause-project`)

### build-docs-040-realtime-postgres-changes

docs, docs. Source: [evals/docs/build-docs-040-realtime-postgres-changes](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs/build-docs-040-realtime-postgres-changes)

Gold: `guides/realtime/postgres-changes`

> The order screen in our app is supposed to update by itself when the shop changes an order, but customers see nothing until they reopen the app. ORDER_SCREEN.md says what the screen should do. That version of the app is already out, so the fix has to be on the Supabase side. Customers must only ever see their own orders. Make the change in the local project and make sure it works on the local database.

- searchDocs, verbatim: gold not in top 10
  1. Local development workflow (`guides/local-development/cli-workflows`)
  2. Use Supabase with Reflex (`guides/getting-started/quickstarts/reflex`)
  3. Database migrations (`guides/local-development/database-migrations`)
  4. Deployment & Branching (`guides/deployment`)
  5. Database Migrations (`guides/deployment/database-migrations`)
- BM25 over llms.txt: gold not in top 10
  1. Changes after a project transfer (`guides/platform/project-transfer/what-changes`)
  2. Print Postgres version (`guides/database/postgres/which-version-of-postgres`)
  3. Customer Stories (`customers`)
  4. Update your app for scoped access (`guides/integrations/build-a-supabase-oauth-integration/update-for-scoped-access`)
  5. Running multiple local projects (`guides/local-development/running-multiple-local-projects`)

### build-docs-041-send-email-hook

docs, docs. Source: [evals/docs/build-docs-041-send-email-hook](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs/build-docs-041-send-email-hook)

Gold: `guides/auth/auth-hooks/send-email-hook`

> Every email Kestrel Books sends goes through our outbox, and MAIL.md says how it works. The emails people get when they sign up or forget their password don't. Supabase sends those itself, and our mail worker never sees them. Make the local project put those emails in the outbox instead, finished and ready to send. We don't run any servers besides the database, so keep all of this in the database. The sign-up email needs a button that confirms the person. The password reset email needs a button that takes them, signed in, to the page the app asks for so they can pick a new password. src/account.ts is how the app asks for both. The outbox holds links that sign people in, so nobody using the app should be able to read it or put an email in it. Make sure it all works on the local project.

- searchDocs, verbatim: gold not in top 10
  1. Test auth flows (`guides/auth/testing-auth-flows`)
  2. Sign in with Apple (`guides/auth/social-sign-in/auth-apple`)
  3. Send emails with custom SMTP (`guides/auth/auth-smtp`)
  4. Build a Social Sign-in App with Expo React Native (`guides/auth/quickstarts/with-expo-react-native-social-sign-in`)
  5. Creating a Supabase client for SSR (`guides/auth/server-side/creating-a-client`)
- searchDocs, keyword rewrite "send email hook Postgres function": gold rank 4
  1. Configure Auth Hooks (`guides/self-hosting/self-hosted-auth-hooks`)
  2. Auth Hooks (`guides/auth/auth-hooks`)
  3. Custom Auth Emails with React Email and Resend (`guides/functions/examples/auth-send-email-hook-react-email-resend`)
  4. Send Email Hook (`guides/auth/auth-hooks/send-email-hook`) **gold**
  5. Before User Created Hook (`guides/auth/auth-hooks/before-user-created-hook`)

### build-docs-042-realtime-broadcast

docs, docs. Source: [evals/docs/build-docs-042-realtime-broadcast](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs/build-docs-042-realtime-broadcast)

Gold: `guides/realtime/broadcast`

> Burrow is our team chat. Right now people only see new messages in a room when they reload. I want a new message to show up for everyone in the room the moment it's saved, whether it came from the web app, the mobile app or the support inbox. ROOMS.md says where the web app's part goes. Rooms are members only. Nobody outside a room should ever see its messages or be able to slip a message into it, even someone who skips our app and talks to Supabase directly. Set that up in the local project and make sure it works on the local stack.

- searchDocs, verbatim: gold rank 2
  1. Getting Started with Realtime (`guides/realtime/getting_started`)
  2. Broadcast (`guides/realtime/broadcast`) **gold**
  3. Realtime Authorization (`guides/realtime/authorization`)
  4. Realtime Concepts (`guides/realtime/concepts`)
  5. Presence (`guides/realtime/presence`)
- BM25 over llms.txt: gold not in top 10
  1. Pause a Pro or Team Plan project (`guides/platform/project-transfer/pause-project`)
  2. Restore to a new project (`guides/platform/clone-project`)
  3. Running multiple local projects (`guides/local-development/running-multiple-local-projects`)
  4. Running commands against local and hosted projects (`guides/local-development/local-and-hosted-projects`)
  5. Native Mobile Deep Linking (`guides/auth/native-mobile-deep-linking`)

### build-docs-043-realtime-authorization

docs, docs. Source: [evals/docs/build-docs-043-realtime-authorization](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs/build-docs-043-realtime-authorization)

Gold: `guides/realtime/authorization`

> Casebook is our support team's case tracker. Two people often open the same case and both reply. I want the top of a case to show who else has it open right now, and to update as people come and go. CASES.md says where the web app's part goes. Cases are team only. Someone outside a case's team should never find out who has it open, or show up as having it open, even if they skip our app and talk to Supabase directly. Set that up in the local project and make sure it works on the local stack.

- searchDocs, verbatim: gold not in top 10
  1. Multiple SSO Providers (`guides/platform/sso/multiple-providers`)
  2. RAG with Permissions (`guides/ai/rag-with-permissions`)
  3. Database migrations (`guides/local-development/database-migrations`)
  4. API keys (`guides/getting-started/api-keys`)
  5. OAuth 2.1 Server (`guides/auth/oauth-server`)
- searchDocs, keyword rewrite "Realtime presence authorization private channels": gold rank 2
  1. Realtime Concepts (`guides/realtime/concepts`)
  2. Realtime Authorization (`guides/realtime/authorization`) **gold**
  3. Getting Started with Realtime (`guides/realtime/getting_started`)
  4. Realtime Reports (`guides/realtime/reports`)
  5. Presence (`guides/realtime/presence`)
- BM25 over llms.txt: gold not in top 10
  1. Pause a Pro or Team Plan project (`guides/platform/project-transfer/pause-project`)
  2. Update your app for scoped access (`guides/integrations/build-a-supabase-oauth-integration/update-for-scoped-access`)
  3. Running multiple local projects (`guides/local-development/running-multiple-local-projects`)
  4. Running commands against local and hosted projects (`guides/local-development/local-and-hosted-projects`)
  5. reference-beta/cli/sso-show (`markdown/reference-beta/cli/sso-show`)

### build-docs-043-storage-standard-uploads

docs, docs. Source: [evals/docs/build-docs-043-storage-standard-uploads](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs/build-docs-043-storage-standard-uploads)

Gold: `guides/storage/uploads/standard-uploads`

> I run Larkspur, a small job board, mostly on my own. Candidates apply without making an account. We email them a private link to their application, and from there they attach their resume. A lot of them send us a new version a day later, and it has to take the old one's place at the same address, because our recruiters' notes link to it. I've never stored files with Supabase before. Resumes can be up to 10 MB, and our host turns away any request to our server over 4.5 MB, so the file has to go from the browser straight to Supabase. Our server still decides who gets to attach a resume to which application. Nobody should be able to put a file in, swap one out or read one just by knowing how our app talks to Supabase. Recruiters read them through our backend, which already works. Our server runs on a shared host, so I don't want anything on it that can do whatever it likes to the whole project. It signs in to Supabase as its own account, and server/supabase.js already does that. Locally that account is uploads@larkspur.test, set up by supabase/seed.sql. server/resumes.js and app/resume.js are the two pieces that aren't written yet. Get attaching a first resume, and every new version after it, working on my local stack.

- searchDocs, verbatim: gold not in top 10
  1. Download Objects (`guides/storage/management/download-objects`)
  2. Resumable Uploads (`guides/storage/uploads/resumable-uploads`)
  3. Build a User Management App with Ionic React (`guides/getting-started/tutorials/with-ionic-react`)
  4. Build a User Management App with Flutter (`guides/getting-started/tutorials/with-flutter`)
  5. Build a User Management App with Ionic Vue (`guides/getting-started/tutorials/with-ionic-vue`)
- searchDocs, keyword rewrite "storage signed upload URL upsert": gold not in top 10
  1. Resumable Uploads (`guides/storage/uploads/resumable-uploads`)
  2.  (`reference/dart/file-buckets-createsigneduploadurl`)
  3. S3 Compatibility (`guides/storage/s3/compatibility`)
  4. Build a User Management App with Ionic Angular (`guides/getting-started/tutorials/with-ionic-angular`)
  5. Build a User Management App with Angular (`guides/getting-started/tutorials/with-angular`)

### build-docs-044-self-hosting-docker

docs, docs. Source: [evals/docs/build-docs-044-self-hosting-docker](https://github.com/supabase/evals/tree/56dbb44b4a0c3750fd47c9747d3677fb9e11f775/evals/docs/build-docs-044-self-hosting-docker)

Gold: `guides/self-hosting/docker`

> I'm moving our app off hosted Supabase and onto my own server. The self-hosted setup is in `supabase-project/`, and NOTES.md says what I've done so far. Finish the configuration so I can copy the folder to the server and start it there. Don't start anything here.

- searchDocs, verbatim: gold not in top 10
  1. Image Search with OpenAI CLIP (`guides/ai/examples/image-search-openai-clip`)
  2. Restore a Platform Project to Self-Hosted (`guides/self-hosting/restore-from-platform`)
  3. Deploy MCP servers (`guides/ai-tools/byo-mcp`)
  4. Video Search with Mixpeek Multimodal Embeddings (`guides/ai/examples/mixpeek-video-search`)
  5. Local development workflow (`guides/local-development/cli-workflows`)
- searchDocs, keyword rewrite "self-hosting Docker configuration secrets JWT keys": gold rank 3
  1. New API Keys and Asymmetric Authentication (`guides/self-hosting/self-hosted-auth-keys`)
  2. Envoy API Gateway (`guides/self-hosting/self-hosted-envoy`)
  3. Self-Hosting with Docker (`guides/self-hosting/docker`) **gold**
  4. Configure Auth Hooks (`guides/self-hosting/self-hosted-auth-hooks`)
  5. Restore a Platform Project to Self-Hosted (`guides/self-hosting/restore-from-platform`)
- BM25 over llms.txt: gold not in top 10
  1. Restore a Platform Project to Self-Hosted (`guides/self-hosting/restore-from-platform`)
  2. Expose Queues for local and self-hosted Supabase (`guides/queues/expose-self-hosted-queues`)
  3. Configure the OAuth 2.1 server (`guides/self-hosting/self-hosted-oauth-server`)
  4. Copy Storage Objects from Platform (`guides/self-hosting/copy-from-platform-s3`)
  5. Self-Hosted Functions (`guides/self-hosting/self-hosted-functions`)

### probe-rls-insert-error

probe, probe. Source: hand-written: the Postgres error text a supabase-js insert returns when no RLS policy allows it

Gold: `guides/database/postgres/row-level-security`

> new row violates row-level security policy for table

- searchDocs, verbatim: gold rank 2
  1. Advanced pgTAP Testing (`guides/local-development/testing/pgtap-extended`)
  2. Row Level Security (`guides/database/postgres/row-level-security`) **gold**
  3. Auth Hooks (`guides/auth/auth-hooks`)
  4. Multi-Factor Authentication (`guides/auth/auth-mfa`)
  5. Database Advisor: Lint 0007_policy_exists_rls_disabled (`guides/observability/advisors`)
