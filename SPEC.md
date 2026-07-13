# SPEC — URL Shortener (demo)

> Demo project to exercise an **autonomous-with-guardrails** dev flow.
> The product is deliberately small; the point is that every behavior is a
> **clear invariant** that tests + CI can prove, so review happens at the
> level of intent (spec) and guarantees (tests), not line-by-line code.

## 1. Objective

A minimal URL shortener: turn a long URL into a short code, and redirect the
short code back to the original URL. Ships with a tiny web UI to create and
list links.

**Target user:** the developer (Chúa công) evaluating the flow. Not a public
product — no auth, no accounts, single shared namespace.

**Success = the flow is trustworthy:** a growing codebase stays reviewable
because behavior is pinned by tests and gated by CI, not by reading every line.

## 2. Core features & acceptance criteria

### F1 — Create short link
- `POST /api/links` with `{ url: string }` → `201 { code, shortUrl, url }`.
- **Invariant (validation):** only `http`/`https` URLs accepted; anything else
  → `400`, nothing written to storage.
- **Invariant (idempotent):** submitting a URL that already exists returns the
  **same** existing code (no duplicate rows, `200` not `201`).
- **Invariant (code format):** code is base62, length 7, `^[0-9A-Za-z]{7}$`.

### F2 — Redirect
- `GET /:code` → `302` redirect to the exact stored URL.
- **Invariant (round-trip):** for any created link, `GET /:code` Location header
  equals the URL originally submitted, byte-for-byte.
- **Invariant (unknown):** unknown code → `404`, no redirect.

### F3 — Minimal UI (`/`)
- A form (input + button) to submit a URL; on success shows the short link.
- A list of previously created links (code → url), newest first.
- Reads through the same API/storage as F1/F2 (no separate path).

### Cross-cutting invariants (the CI "điểm tựa")
- **Uniqueness:** no two distinct URLs share a code (collision-safe generation).
- **No secrets in repo;** storage file is git-ignored.

## 3. Tech stack & constraints

- **Framework:** Next.js (App Router) + TypeScript in **strict** mode.
- **Storage:** SQLite via `better-sqlite3`, single file `data/links.db`
  (git-ignored). Simple, real persistence, no external service.
- **Tests:** Vitest — unit (code generation, validation) + route/integration
  (create → redirect round-trip, 404, idempotency).
- **Lint/format:** ESLint (next config) + Prettier.
- **CI:** GitHub Actions — `typecheck`, `lint`, `test` must all pass; red = no merge.
- **No** external deps beyond the above without asking first.

## 4. Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Local dev server |
| `npm run build` | Production build (also a CI gate) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint |
| `npm run test` | Vitest run (CI mode) |
| `npm run test:watch` | Vitest watch (local) |

## 5. Project structure (target)

```
url-shortener/
  app/
    page.tsx                 # UI: create form + list
    [code]/route.ts          # F2 redirect
    api/links/route.ts       # F1 create (+ list for UI)
  lib/
    code.ts                  # base62 short-code generation (pure, unit-tested)
    validate.ts              # URL validation (pure, unit-tested)
    db.ts                    # SQLite access
  test/
    code.test.ts
    validate.test.ts
    links.route.test.ts
  .github/workflows/ci.yml
  CLAUDE.md                  # the repo's working conventions (the flow)
  .claude/settings.json      # hooks that enforce gates
  SPEC.md
```

## 6. Code style

- Pure logic (`lib/code.ts`, `lib/validate.ts`) has **no I/O** → trivially unit-testable.
- Route handlers stay thin: validate → call lib → touch db → respond.
- Prefer explicit return types on exported functions.
- Comments only where intent isn't obvious from the code.

## 7. Testing strategy

- **Unit** the pure logic first (TDD): code format/uniqueness, URL validation.
- **Integration** the routes: create→redirect round-trip, idempotency, 404, 400.
- A test is the reviewable artifact: its **name states the guaranteed behavior**.
- Target: every acceptance-criteria invariant above has at least one test.

## 8. Boundaries

**Always**
- Run `typecheck` + `lint` + `test` before every commit.
- Work on a branch; land via **draft PR** → review → **squash merge**.
- Keep commits small and scoped to one step.

**Ask first**
- Adding any dependency beyond the agreed stack.
- Changing an invariant in this spec (spec is the contract).
- Anything touching a real external service.

**Never**
- Commit secrets, `.env`, or the SQLite data file.
- Push directly to `main` / merge a red PR.
