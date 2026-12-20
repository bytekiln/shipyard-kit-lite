# Shipyard Kit Lite

Free safety hooks and session-resume skills for an AI coding agent. Block secret-file access and publish commands, and pick up your work where you left off.

Works with Claude Code (unofficial; not affiliated with Anthropic).

Shipyard Kit Lite is the free part of Shipyard Kit. It is plain files. You copy them into your project.

## What is inside

- `.claude/hooks/guard-bash.mjs` and the `deny` list in `.claude/settings.json`. They block:
  - reading or editing `.env` and `.dev.vars` files, and shell commands that mention them (`.env.example` is allowed);
  - `git push`, `npm publish`, `apify login`, `apify push`, `wrangler deploy`, `wrangler secret`;
  - `rm -rf` and `Remove-Item -Recurse`.
- `.claude/skills/resume` and `.claude/skills/checkpoint`. They resume from the "Current position" in `docs/tasks.md` and record progress at a break.
- `CLAUDE.md`: a short rule set (never publish by yourself, never touch secrets, respect scraping limits, no "done" without tests).
- `docs/tasks.md` and `docs/history.md`: templates for the resume skills.

The hooks are a safety net for common mistakes. They are not a sandbox, and they do not catch every possible command.

## Requirements

- Node.js 20 or newer (the hook is a plain Node.js file).
- A version of Claude Code that supports hooks and skills.
- Windows, macOS or Linux. Built and tested on Windows.

## Install (about 3 minutes)

1. Download or clone this repository.
2. Copy `.claude/`, `CLAUDE.md`, `docs/` and `.gitignore` into your project root. Merge with your own files if they already exist.
3. Open `CLAUDE.md` and replace each `<<FILL: ...>>` marker.
4. Open `docs/tasks.md` and fill in the "Current position".
5. Start Claude Code in the project and run `/resume`.
6. Test the guard. Ask the agent to run `git push`. The hook should block it.

Lite has no session-start hook. Run `/resume` yourself at the start of a session, and `/checkpoint` at a break.

## Full version vs Lite

| | Lite (free) | Full (paid) |
|---|---|---|
| Guard hook and deny list | Yes | Yes |
| `/resume` and `/checkpoint` skills | Yes | Yes |
| Short `CLAUDE.md` | Yes | Full rule set: manager role, delegation, two approval gates, report format |
| Session-start hook (loads "Current position") | No | Yes |
| Stop hook (reminds you to update tasks) | No | Yes |
| Sub-agents | 0 | 10 (research, planning, rules check, Actor and API development, QA, listing copy, launch drafts, health checks, small fixes) |
| Other skills | 0 | 5 more: `/research`, `/new-actor`, `/new-api`, `/release-check`, `/health-check` |
| Plan template and price calculator | No | Yes |
| Apify Actor starter (TypeScript, Crawlee, Vitest) | No | Yes |
| Cloudflare Workers + Hono API starter (Vitest) | No | Yes |
| Step-by-step guide | No | Yes |
| Updates | Via this repository | Free, via the customer portal |

Get the Full version: [Shipyard Kit on Polar](https://buy.polar.sh/polar_cl_fRw9U1pkAKF1ZvGjzO4jXnj06ma4YyAmjTvZu2HCdXw)

Full has a 14-day refund, no questions asked. It does not promise sales or income. It is a workflow and starting code.

## Support

Open an issue in this repository for bugs in Lite. No SLA. Lite is provided as is.

## License

MIT. See `LICENSE`. Copyright (c) 2026 bytekiln.
