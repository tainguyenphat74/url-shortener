# TODO — URL Shortener

Legend: [ ] todo · [~] in progress · [x] done

## Phase 0 — Guardrails
- [ ] T1 Scaffold (Next.js + TS strict, scripts, Vitest, ESLint+Prettier, .gitignore)
- [ ] T2 CI (.github/workflows/ci.yml: typecheck+lint+test)
- [ ] T3 Conventions (CLAUDE.md + .claude/settings.json commit hook)
- [ ] ⛳ Checkpoint A: gates green on empty scaffold, draft-PR flow verified

## Phase 1 — Pure logic (TDD)
- [ ] T4 lib/validate.ts (+ tests) — http/https only
- [ ] T5 lib/code.ts (+ tests) — base62 len7, collision-safe
- [ ] ⛳ Checkpoint B: pure logic covered

## Phase 2 — Storage + routes
- [ ] T6 lib/db.ts — SQLite, idempotent insert/get/list
- [ ] T7 app/api/links/route.ts — POST create + GET list (201/200/400)
- [ ] T8 app/[code]/route.ts — 302 redirect / 404
- [ ] ⛳ Checkpoint C: create→redirect round-trip proven

## Phase 3 — UI
- [ ] T9 app/page.tsx — form + list (screenshot on PR)
- [ ] ⛳ Checkpoint D: UI verified, screenshot reviewed

## Phase 4 — Polish
- [ ] T10 README + template note
