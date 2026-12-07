# 03 · Project 3: A Full Product With Login and Billing

**In one sentence:** Ship a small tool a studio or agency would pay for, with sign-up, payment, usage limits, monitoring, and a public write-up of what broke.

**Before this file:** [00-foundation.md](00-foundation.md), and at least one of Projects 1 and 2. You will reuse their pieces (retrieval, the job queue, tracing, evals).

**Time:** About 8 weeks at 10 to 15 hours a week.

**The smallest real version:** one feature, one kind of user, one price. A stranger can sign up, pay, use the feature within a limit, and get an email when their job is done. You can see errors and costs without being told.

---

## WORDS YOU'LL MEET IN THIS FILE

| Word | In plain words |
|---|---|
| SaaS | Software people pay for monthly instead of buying once. |
| Tenant | One customer's walled-off space inside your app. Multi-tenancy means many customers share one database safely. |
| Auth (authentication) | Proving who you are. Log in. |
| Authorization | What you are allowed to do once logged in. |
| Session / JWT | The thing that keeps you logged in between requests. A session is stored server-side; a JWT is a signed token the browser carries. |
| OAuth | "Log in with Google." Someone else proves who the user is. |
| Magic link | Log in by clicking a link in your email. No password. |
| RLS (row-level security) | Postgres rules that stop one tenant's rows from being read by another, even if your code has a bug. |
| Subscription | A recurring payment for a plan. |
| Usage-based billing / metering | Charging by how much they used: clips generated, minutes, tokens. |
| Credits | Prepaid units a user spends. |
| Proration | Charging a partial month when someone changes plan mid-month. |
| Dunning | What happens when a card fails: retries, emails, eventually cut-off. |
| Webhook | The payment provider calls your URL when something happens: paid, cancelled, failed. |
| Merchant of record (MoR) | A company that sells your product on your behalf and handles sales tax and VAT. You get a payout. |
| Payment processor | Moves card money to your account. You remain the seller and handle tax yourself. |
| Idempotent | Doing the same thing twice has the same result as doing it once. |
| Migration | A versioned change to the database schema. |
| CI/CD | Automatic checks on every change, and automatic deploys when checks pass. |
| SLO | A promise about reliability you measure, like "99.5% of jobs finish within 10 minutes." |
| Feature flag | A switch to turn a feature on for some users without redeploying. |

---

## PICKING THE PRODUCT

Rules: it must use something from Project 1 or 2, it must have a buyer you can name, and the first version must be buildable in six weeks.

Ideas from your own world (pick one, or something like it):
- **Script to storyboard pack.** A studio pastes a script, gets scenes, prompts, voice lines, and a timing sheet. Project 2's planner, sold as a tool.
- **Channel brain.** A creator connects their channel and gets a chat over their own transcripts for writing sequels, FAQs, and community replies. Project 1 as a product.
- **Clip checker.** Upload clips and a style guide, get a pass/fail report with fixes. Project 2's checking step on its own.

**Done when:** You have written one page: who buys it, what job it does for them, what it costs, and what the first version does NOT do.

---

## THE ARCHITECTURE IN ONE PICTURE

```
 browser ──► Next.js app (pages, API routes, server actions)
                 │              │
                 │              ├──► auth provider (Auth.js / Clerk / Supabase / Better Auth)
                 │              ├──► billing provider (Paddle / Paystack) ◄── webhooks
                 ▼              ▼
             Postgres ◄──── worker process (queue: pg-boss / BullMQ)
             (users, orgs,       │
              jobs, usage,       ├──► model providers (tracing → Langfuse)
              subscriptions)     ├──► ElevenLabs / video API
                                 └──► object storage (S3 / R2)
             monitoring: Sentry + logs + uptime check + cost dashboard
```

---

## LEVEL 1: BASICS

### 1.1 What makes it a product

**What it is:** A stranger can pay and get value without you in the loop. Sign-up works at 3 a.m. Errors are seen by you, not reported by them. Limits stop one user from spending your money.

**Done when:** You can list the five things that break when you are asleep and have a plan for each.

### 1.2 Scope: one feature, one user, one price

**What it is:** Version one has one feature, one user type, one paid plan plus a free trial or free tier. No teams, no roles, no API, no marketplace. Those come after a paying user asks.

**Done when:** Your scope page from "Picking the product" has a "Not in v1" list longer than the "In v1" list.

### 1.3 Next.js App Router essentials

**What it is:** Server components for pages, client components for interactivity, route handlers for APIs and webhooks, server actions for form submits, middleware for auth checks, environment variables per environment. Streaming UI for long outputs.

**Done when:** A page lists a user's jobs from the database, with a form that creates a job and a streaming status view.

### 1.4 A SaaS database schema

**What it is:** The tables almost every product needs. Design them once, properly.

**Example:**
```
users          id, email, name, created_at
orgs           id, name, owner_user_id, plan, created_at
memberships    user_id, org_id, role
projects       id, org_id, name
jobs           id, org_id, project_id, status, cost_cents, created_at
usage_events   id, org_id, kind (clip|token|minute), quantity, cost_cents, job_id, created_at
subscriptions  id, org_id, provider, provider_sub_id, plan, status, period_end
webhook_events id, provider, event_id, received_at, processed_at, payload
```
Every business row has an `org_id`. Even for single users, create an org per user from day one; adding teams later becomes a feature instead of a migration nightmare.

**Done when:** The schema exists as migrations and every table that holds customer data has `org_id`.

### 1.5 ORM and migrations

**What it is:** Drizzle or Prisma for typed queries and migration files. Migrations run in CI and on deploy, never by hand on production. Each migration is small and reversible where possible.

**Done when:** A schema change goes from your laptop to production through a migration file and a deploy, with no manual SQL.

### 1.6 Authentication: concepts and options

**What it is:** Passwords (hashed with a strong algorithm, never stored plain), OAuth login, magic links, sessions or JWTs, email verification, password reset. Options that do this for you: Auth.js (open source, you own the data), Better Auth (TypeScript-first, open source), Clerk (hosted, fast to add, paid at scale), Supabase Auth (if you use Supabase for Postgres).

**Why you need it:** Getting auth wrong is a security hole and a support nightmare. Use a library.

**Done when:** A user can sign up with Google and with a magic link, on phone and desktop, and sign out everywhere.

### 1.7 Authorization and multi-tenancy

**What it is:** Every query that touches customer data filters by the caller's org. Put that in one place (a repository layer or a helper that every query goes through) so it cannot be forgotten. Add Postgres row-level security as a second lock. Roles: owner, member. That is enough for v1.

**Example test:** Create two orgs. Log in as org A. Try to fetch a job id that belongs to org B through every route. Expect 404 every time.

**Done when:** That test exists and passes in CI.

### 1.8 Environments, config, and secrets

**What it is:** Local, preview, production. Separate database, separate API keys, separate billing sandbox for each. Secrets live in the host's secret store, not in files you deploy.

**Done when:** You can point at the three environments and show that no key is shared between them.

### 1.9 Reusing Projects 1 and 2

**What it is:** Pull in the retrieval module, the job queue, the tracing setup, and the eval scripts as packages or folders. Do not rewrite them. Adapt them to run per org with per-org limits.

**Done when:** The product's core feature is a Project 1 or 2 piece behind a login.

---

## LEVEL 2: INTERMEDIATE

### 2.1 Billing vocabulary

**What it is:** Plans, trials, subscriptions, usage metering, credits, invoices, proration, dunning, refunds, chargebacks, VAT and sales tax, payouts. Read your provider's docs once end to end.

**Done when:** You can explain the difference between a subscription and a credit pack, and what proration means, in plain words.

### 2.2 Payment processor vs merchant of record

**What it is:** A processor (Stripe, Paystack) moves money; you are the seller and you owe the tax paperwork in every country you sell to. A merchant of record (Paddle and similar) is the seller; it collects tax, issues invoices, and pays you out, for a higher fee. For a solo founder selling to foreign customers, a merchant of record removes a huge headache.

**Done when:** You can say which model you are using and why.

### 2.3 The Nigeria constraint

**What it is:** As of 2026, Stripe does not open accounts for Nigeria-registered businesses. Your realistic options:
- **Paddle (merchant of record).** Handles tax; payouts by wire or Payoneer; fee reported around 5% plus 50 cents. Nigeria eligibility is not confirmed in public sources. Ask Paddle support in writing before building.
- **Paystack.** Straightforward for naira from Nigerian customers. Not a fit for USD subscriptions from abroad.
- **Lemon Squeezy.** Owned by Stripe and being migrated into Stripe's own product; reviewers report frozen payouts and terminated accounts. Avoid.
- **A US company via Stripe Atlas.** Works, but adds US filings, fees, and a bank account to manage. Only when the product is earning.

For the portfolio version: build billing against Paddle's sandbox or Paystack's test keys. Whether Stripe allows a Nigerian to use test mode without an activated account was not verified; check before planning on it.

**Done when:** You have a written answer from your chosen provider that a Nigeria-based seller can be paid out, or you have chosen the sandbox-only route for the portfolio and said so in the write-up.

### 2.4 Usage metering for AI features

**What it is:** Every paid action writes a `usage_events` row with quantity and cost. A plan has limits (clips per month, tokens per month). Before running a job, check remaining allowance. Show usage in the UI with a progress bar. Reset per billing period.

**Example:** Free: 5 clips a month. Starter at $19: 60 clips. Over the limit: block, or charge per clip if the plan allows.

**Done when:** A test customer hits their limit and is blocked with a clear message, and their usage bar shows why.

### 2.5 Webhooks done right

**What it is:** The provider sends events (paid, cancelled, payment failed). Your handler must: verify the signature, store the event id and ignore duplicates, return 200 fast, and do the real work in the queue. Never trust the browser to tell you someone paid; only trust the webhook.

**Done when:** Replaying the same webhook event five times changes nothing after the first.

### 2.6 Background jobs and live status

**What it is:** The queue from Project 2, now per org with concurrency limits per plan. The UI shows job status via polling or server-sent events, and a job list with history.

**Done when:** A paying user can start a job, close the tab, and come back to a finished result and an email.

### 2.7 Files: uploads, storage, retention

**What it is:** Browser uploads go straight to object storage with a presigned URL (not through your server). Files are stored under the org id. Outputs expire after a period you state in the terms. Downloads use short-lived signed URLs.

**Done when:** A 200 MB upload works on a slow connection, and files from org A cannot be downloaded with org B's session.

### 2.8 Rate limiting, abuse, and cost guardrails

**What it is:** Limits per user and per IP on expensive routes. A daily spend cap per org and a global cap. Bot protection on sign-up. Alerts when spend jumps.

**Done when:** A script hammering the job endpoint gets 429s, and a runaway loop cannot exceed the daily cap.

### 2.9 Transactional email

**What it is:** Verification, magic links, "your job is done", "your payment failed". A provider such as Resend or Postmark, templates in code, a test inbox in development.

**Done when:** Every email in the product has been received on a real phone and looks right.

### 2.10 Deployment

**What it is:** A Dockerfile for the app and one for the worker. A host that runs both plus Postgres (Railway, Fly.io, Render, or Vercel for the app with the worker elsewhere). Migrations run on deploy. A rollback is one click. Health check endpoints.

**Done when:** A fresh clone deploys from the README alone, and you have rolled back once on purpose.

### 2.11 Monitoring and alerting

**What it is:** Sentry (or similar) for exceptions in app and worker. Structured logs with request and org ids. An uptime check that pings you. A cost dashboard: model spend per day, per org. LLM traces in Langfuse. Alerts go to your phone.

**Done when:** You break something on purpose in production and get the alert before a user could email you.

### 2.12 CI/CD with evals

**What it is:** GitHub Actions on every pull request: lint, type-check, unit tests, the tenant-isolation test, and the eval suite from Projects 1 and 2 with a minimum score. Preview deploys per branch. Deploy on merge to main.

**Done when:** A pull request that drops the eval score below the threshold cannot be merged.

### 2.13 Testing strategy

**What it is:** Vitest for units (billing maths, limit checks). Playwright for the critical path: sign up, pay in sandbox, run a job, see the result. For AI features, mock the provider in unit tests, and keep real-model evals as a separate CI job with a budget.

**Done when:** The critical path test runs green in CI.

---

## LEVEL 3: ADVANCED

### 3.1 Web security

**What it is:** The OWASP Top 10 for web apps: injection, broken access control, misconfiguration, outdated dependencies, and the rest. Security headers. CSRF protection on forms. Secrets rotation. Automated dependency scanning. Audit log of sensitive actions. And the AI-specific one: user uploads and prompts are untrusted text that must never become instructions.

**Done when:** You have run a dependency scanner, fixed what it found, and written up one attack you blocked.

### 3.2 Data protection

**What it is:** Nigeria's Data Protection Act 2023 applies to you. EU customers bring GDPR duties: lawful basis, data minimisation, the right to delete, a data processing agreement if you process their data. Practical steps: a privacy page that is true, a delete-my-account button that works, a retention period for files, a list of sub-processors (your model and storage providers).

**Done when:** Account deletion removes the user's data and files, and your privacy page lists your sub-processors.

### 3.3 Performance

**What it is:** Indexes on every foreign key and every column you filter by. Find and fix N+1 queries. Connection pooling (PgBouncer or your host's pooler) because serverless functions open too many connections. Cache what is read often and changes rarely. Measure before and after.

**Done when:** The slowest page loads in under one second at p95 with 10,000 jobs in the table.

### 3.4 Reliability

**What it is:** Nightly database backups, and a restore drill you have actually done. Feature flags for risky changes. Graceful degradation: if the video API is down, jobs queue with a clear status instead of failing. A second model provider configured as a fallback for the core feature.

**Done when:** You have restored a backup to a fresh database, and the app survives a provider outage test.

### 3.5 Cost engineering per customer

**What it is:** Know the gross margin per plan: price minus model, video, voice, storage, and email costs for a typical user. Route easy steps to cheaper models. Cache. Batch offline work. Raise prices or lower limits where margin is negative.

**Done when:** A spreadsheet shows margin per plan from real usage data.

### 3.6 Observability maturity

**What it is:** Pick two SLOs ("99% of jobs finish within 10 minutes", "99.5% uptime"). Measure them. When you miss one, write a short incident note: what happened, what you changed. Those notes become blog posts.

**Done when:** Two SLOs are on a dashboard and one incident note exists.

### 3.7 Product craft

**What it is:** Onboarding that gets a new user to their first result in under three minutes. Empty states that explain what to do. A pricing page that answers "what do I get". Short docs. A support email that you answer within a day. Product analytics (PostHog or similar) to see where people drop off. Every confused-user moment becomes an eval row or a UI fix.

**Done when:** Three strangers have used it while you watched, and you fixed the top three stumbles.

### 3.8 Legal and admin

**What it is:** Terms of service, privacy policy, refund policy. Invoices your customers can expense. Records of every payout for Nigerian tax filing (see the career analysis, Part 3). A business bank or domiciliary account for payouts.

**Done when:** The three policy pages exist, and every payout so far is in a ledger.

### 3.9 Launch and proof

**What it is:** The point of this project is evidence. Publish: the URL, number of sign-ups, uptime, cost per job, eval scores, the incident notes, and a two-minute demo video (your video skills are the differentiator here). Post it where your target buyers and target employers both look.

**Done when:** The write-up is live, the demo video is live, and the link is on your CV and profiles.

---

## PROJECT CHECKLIST

- [ ] One-page product scope with a "Not in v1" list
- [ ] Schema with `org_id` on every customer table, managed by migrations
- [ ] Sign-up with OAuth and magic link, on phone and desktop
- [ ] Tenant-isolation test in CI
- [ ] Billing provider chosen with written confirmation of payouts to Nigeria, or sandbox-only stated
- [ ] Usage metering with limits enforced and shown
- [ ] Webhooks verified, idempotent, processed through the queue
- [ ] Background jobs per org with live status and completion email
- [ ] Presigned uploads, signed downloads, retention period
- [ ] Rate limits and spend caps
- [ ] Docker deploy for app and worker; rollback tested
- [ ] Sentry, logs, uptime check, cost dashboard, LLM traces, phone alerts
- [ ] CI with lint, types, unit tests, isolation test, evals with a threshold
- [ ] Playwright critical-path test
- [ ] Account deletion works; privacy page lists sub-processors
- [ ] Backup restored once; provider-outage test passed
- [ ] Margin per plan calculated
- [ ] Three strangers tested it
- [ ] Public write-up and demo video

---

## WRITE-UP OUTLINE (two pages)

1. What it does, who it is for, the URL, the demo video
2. The architecture picture
3. Numbers: sign-ups, jobs run, uptime, cost per job, margin per plan
4. The three worst bugs (one must be a billing or webhook bug) and the fixes
5. One incident note
6. What I would build next, and what I refused to build
7. Stack list (only tools actually used)

---

## COMMON MISTAKES

| ❌ Mistake | ✅ Instead | 👀 How you will notice |
|---|---|---|
| Building teams, roles and an API before one paying user | One feature, one user type, one price | Six months in, nothing shipped |
| Trusting the browser that payment succeeded | Only the verified webhook grants access | Free users with paid plans |
| Webhook handler does the heavy work inline | Store, ack, process in the queue | Provider retries, duplicate side effects |
| Forgetting `org_id` on one query | Single data-access layer plus RLS | A user sees another user's job |
| Hand-editing production SQL | Migrations through CI | Schema drift between environments |
| No spend cap | Daily cap per org and global | A surprise provider bill |
| Choosing a billing provider before confirming Nigeria payouts | Written confirmation first | Revenue you cannot withdraw |
| Launching without monitoring | Alerts to your phone before launch | Users tell you it is down |
| Shipping without a delete-account path | Deletion that removes data and files | A GDPR request you cannot honour |

---

## RESOURCES

- Next.js docs: https://nextjs.org/docs
- Drizzle ORM: https://orm.drizzle.team/docs
- Auth.js: https://authjs.dev
- Paddle developer docs: https://developer.paddle.com
- Paystack docs: https://paystack.com/docs
- Playwright: https://playwright.dev
- Vitest: https://vitest.dev
- GitHub Actions: https://docs.github.com/actions
- Sentry: https://docs.sentry.io
- OWASP Top 10: https://owasp.org/www-project-top-ten/
- Nigeria Data Protection Commission: https://ndpc.gov.ng

Related files: [00-foundation.md](00-foundation.md), [01-rag-assistant.md](01-rag-assistant.md), [02-tool-using-agent.md](02-tool-using-agent.md)
