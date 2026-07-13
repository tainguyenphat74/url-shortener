# Implementation Plan — URL Shortener

Guardrail-first: the harness (scaffold + CI + conventions) lands **before** any
feature code, so every feature PR is already gated. Then each feature is sliced
vertically — pure lib (TDD) → route → UI — and landed as its own small draft PR.

## Dependency graph

```
Phase 0 (harness)  ─┐
  scaffold ── CI ── conventions
                     │  (gates exist)
Phase 1 (pure logic) ▼
  validate ─┐
  code ─────┤
            ▼
Phase 2 (storage + routes)
  db ── api/links ── [code] redirect
            ▼
Phase 3 (UI)
  page.tsx
            ▼
Phase 4  README / template polish
```

## Phases & checkpoints

### Phase 0 — Guardrails (do first)
- **T1 Scaffold** — Next.js App Router + TS strict; scripts dev/build/typecheck/lint/test; Vitest; ESLint+Prettier; `.gitignore` (node_modules, .env*, `data/*.db`).
- **T2 CI** — `.github/workflows/ci.yml`: typecheck + lint + test on every PR; red = no merge.
- **T3 Conventions** — `CLAUDE.md` (the flow) + `.claude/settings.json` hook running typecheck/lint/test before commit.
- ⛳ **Checkpoint A:** empty scaffold, all gates green, draft-PR flow verified end-to-end.

### Phase 1 — Pure logic (TDD, no I/O)
- **T4 validate** — `lib/validate.ts`: accept http/https only. *Tests first.*
- **T5 code** — `lib/code.ts`: base62, length 7, `^[0-9A-Za-z]{7}$`, collision-safe. *Tests first.*
- ⛳ **Checkpoint B:** pure logic fully covered by unit tests.

### Phase 2 — Storage + routes
- **T6 db** — `lib/db.ts`: SQLite `links(code PK, url UNIQUE, created_at)`; insert/get/list; idempotent (same url → same code).
- **T7 create API** — `app/api/links/route.ts`: POST create (validate→code→db), GET list. 201/200 idempotent, 400 invalid.
- **T8 redirect** — `app/[code]/route.ts`: 302 to exact stored URL (byte-for-byte), 404 unknown.
- ⛳ **Checkpoint C:** full create→redirect round-trip proven by integration tests.

### Phase 3 — UI
- **T9 page** — `app/page.tsx`: create form + newest-first list. Screenshot attached to PR.
- ⛳ **Checkpoint D:** UI works against real API; screenshot reviewed.

### Phase 4 — Polish
- **T10 README + template** — usage docs; note that CLAUDE.md/settings/CI form a reusable template.

## PR strategy
One draft PR per task (or per small pair). Each PR: green CI + tests naming the
guaranteed behavior. Review the **tests + spec diff**, not every line. Squash merge.
