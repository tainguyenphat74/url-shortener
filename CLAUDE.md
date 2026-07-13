# CLAUDE.md — working conventions for this repo

This repo is a demo of an **autonomous-with-guardrails** flow. The product is
small on purpose; the value is the process. Any agent (or human) working here
follows the conventions below. These conventions travel with the repo — clone it
anywhere and they still apply.

## The flow (never skip a step)

1. **Spec is the contract.** Behavior is defined in `SPEC.md`. Changing an
   invariant means changing the spec first, with the owner's approval.
2. **Plan before code.** Break work into small tasks (`tasks/plan.md`,
   `tasks/todo.md`). Get approval before writing code.
3. **TDD for logic.** Pure logic (`lib/*`) gets tests first. A test's name
   states the behavior it guarantees — the test is the reviewable artifact.
4. **Small, scoped commits.** One step per commit.
5. **Land via draft PR.** One PR per task (or small pair). CI must be green.
   Review the **tests + spec diff**, not every line. **Squash merge.**
6. **Never push to `main` directly. Never merge a red PR.**

## Gates (must pass before commit and before merge)

| Gate | Command | Enforced by |
|---|---|---|
| Types | `npm run typecheck` | pre-commit hook + CI |
| Lint | `npm run lint` | pre-commit hook + CI |
| Tests | `npm run test` | pre-commit hook + CI |
| Build | `npm run build` | CI |

- **Mechanical enforcement lives in the repo:** `.githooks/pre-commit` (universal
  git hook, auto-enabled by the `prepare` npm script) and `.claude/settings.json`
  (Claude-Code PreToolUse hook). CI (`.github/workflows/ci.yml`) is the hard gate:
  a red PR cannot merge.

## Boundaries

**Always:** run the gates before committing; work on a branch; open a draft PR.
**Ask first:** adding any dependency; changing a spec invariant; touching a real
external service.
**Never:** commit secrets, `.env`, or the SQLite data file (`data/`, `*.db`).

## Known follow-ups

- `next lint` is deprecated (removed in Next 16). Migrate to the ESLint flat-config
  CLI when convenient.
- Two `moderate` npm-audit findings remain (postcss XSS via next, transitive). No
  non-breaking fix; not exploitable in this app (we never stringify untrusted CSS).
  Revisit when next ships a patched postcss.

## Layout

See `SPEC.md` §5. Pure logic in `lib/` has no I/O and is unit-tested; route
handlers stay thin; the UI reads through the same API as everything else.
