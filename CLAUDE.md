# CLAUDE.md

Short rule set for working safely with Claude Code. Edit freely; replace the `<<FILL: ...>>` markers.

## Purpose
- <<FILL: what this project builds, in one sentence>>

## Start and end of a session
- **Start**: read the "Current position" in `docs/tasks.md` and resume from it (`/resume`).
- **At a break or near the usage limit**: update `docs/tasks.md` first (`/checkpoint`), then `/clear`.
- `docs/tasks.md` holds only work that remains. Move finished items to `docs/history.md`.

## Hard rules
1. **Never publish, deploy or push by yourself** (`git push`, `wrangler deploy`, `apify push`, `npm publish`). Show the user the exact command and let them run it. These are blocked by `deny` in `.claude/settings.json` and by `.claude/hooks/guard-bash.mjs`.
2. **Never read, print or commit secrets** (`.env`, `.dev.vars`, API tokens). Write only key names in `.env.example`.
3. **Respect scraping boundaries**: no login-only pages, no personal data, no sites whose terms forbid automated access; respect robots.txt; never bypass CAPTCHAs.
4. **Never say "done" without running the tests.**
5. Changes to this file need the user's approval.

## Language
- Report language: <<FILL: English / Japanese / ...>>
