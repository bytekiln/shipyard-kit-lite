# Shipyard Kit Lite

Free safety hooks and session memory for AI coding agents: block `.env` access, `git push` and deploys, deny `rm -rf` and `Remove-Item -Recurse`, and resume your work in the next session.

Works with Claude Code (unofficial; not affiliated with Anthropic).

Plain files. MIT license. Copy them into your project and they work. No server, no account.

## Try it in 30 seconds

```bash
git clone https://github.com/bytekiln/shipyard-kit-lite.git
cp -r shipyard-kit-lite/.claude shipyard-kit-lite/CLAUDE.md shipyard-kit-lite/docs  your-project/
```

(On Windows, copy the same folders in File Explorer.)

Copying `docs/` overwrites an existing `docs/tasks.md`, so try this in a new folder or in a project that does not have `docs/tasks.md` yet.

Then start Claude Code in `your-project` and ask it to run `git push`. The hook should block the command. Full setup is in "Install" below.

## Lite and Full

| | Lite (free, this repo) | Full (paid) |
|---|---|---|
| Guard hook and deny list | Yes | Yes |
| `/resume` and `/checkpoint` skills | Yes | Yes |
| `CLAUDE.md` | Short rule set | Full rule set with approval gates |
| Session-start and Stop hooks | No | Yes |
| Sub-agents | 0 | 10 |
| Other skills | 0 | 5 more |
| Plan template and price calculator | No | Yes |
| Apify Actor starter and Cloudflare Workers API starter | No | Yes |

Full is $29, one time, with a 14-day refund. It is a workflow and starting code. It does not promise sales or income. [Get Shipyard Kit Full](https://buy.polar.sh/polar_cl_fRw9U1pkAKF1ZvGjzO4jXnj06ma4YyAmjTvZu2HCdXw)

## Who this is for

- Developers who use Claude Code and want guard rails for common risky commands.
- Developers who want to resume work in the next session from a task file.
- People who want to read and change plain files before they trust them.

## Who it's not for

- Teams that need a security sandbox. The hooks are a safety net only.
- People who want the task file loaded automatically at session start. Lite has no session-start hook.
- People who want sub-agents or code starters. Those are in Full.

## What is inside

- `.claude/hooks/guard-bash.mjs` and the `deny` list in `.claude/settings.json`. They block:
  - reading or editing `.env` and `.dev.vars` files, and shell commands that mention them (`.env.example` is allowed);
  - `git push`, `npm publish`, `apify login`, `apify push`, `wrangler deploy`, `wrangler secret`;
  - recursive delete typed as `rm -rf` (Bash tool) or `Remove-Item ... -Recurse` (PowerShell tool). This one is a deny rule only, not part of the hook, and other spellings (`rm -r -f`, `rm -fr`, `Remove-Item -r`) are not matched.
  The hook runs on the Bash, PowerShell and Monitor tools (Monitor runs shell commands in the background). A Monitor WebSocket watch has no command, so the hook does not check it.
- `.claude/skills/resume` and `.claude/skills/checkpoint`. They resume from the "Current position" in `docs/tasks.md` and record progress at a break.
- `CLAUDE.md`: a short rule set (never publish by yourself, never touch secrets, respect scraping limits, no "done" without tests).
- `docs/tasks.md` and `docs/history.md`: templates for the resume skills.

The hooks are a safety net for common mistakes. They are not a sandbox, and they do not catch every possible command.

## Requirements

- Node.js 20 or newer (the hook is a plain Node.js file).
- A recent version of Claude Code that supports skills, exec-form hooks (`args`) and `PowerShell(...)` permission rules.
- Windows, macOS or Linux. Built and tested on Windows. Git Bash is not required for the hook: it starts `node` directly, without a shell.

## Install (about 3 minutes)

1. Download or clone this repository.
2. Copy `.claude/`, `CLAUDE.md`, `docs/` and `.gitignore` into your project root. Merge with your own files if they already exist.
3. Open `CLAUDE.md` and replace each `<<FILL: ...>>` marker.
4. Open `docs/tasks.md` and fill in the "Current position".
5. Start Claude Code in the project and run `/resume`.
6. Test the guard. Ask the agent to run `git push`. The hook should block it.

Lite has no session-start hook. Run `/resume` yourself at the start of a session, and `/checkpoint` at a break.

## FAQ

**Is this made by Anthropic?**
No. It is unofficial and not affiliated with Anthropic.

**Do I need an account or a server?**
Lite itself needs no server and no account. Claude Code is not included.

**Does the hook block every dangerous command?**
No. It blocks the commands listed in "What is inside". It is not a sandbox.

**Can I add it to an existing project?**
Yes. Merge the files with your own. Do not overwrite your existing `docs/tasks.md`.

**Which systems does it run on?**
Windows, macOS or Linux, with Node.js 20 or newer. It was built and tested on Windows.

**Can I use it for commercial work?**
Lite is under the MIT license. See `LICENSE` for the terms.

## Support

Open an issue in this repository for bugs in Lite. No SLA. Lite is provided as is.

## License

MIT. See `LICENSE`. Copyright (c) 2026 bytekiln.
