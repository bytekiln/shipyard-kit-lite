// PreToolUse hook for Bash / PowerShell / Monitor (all pass the shell text in tool_input.command).
// Blocks (1) commands that touch secret files and (2) publish/deploy commands
// that a human should run. Exit code 2 blocks the call and shows stderr to Claude.
// Pure Node 20 ESM, no dependencies; works the same on Windows, macOS and Linux.
import { readFileSync } from 'node:fs';

let input = {};
try {
  input = JSON.parse(readFileSync(0, 'utf8'));
} catch {
  process.exit(0); // no or invalid input: do not block
}
const rawCmd = String(input?.tool_input?.command ?? '');

// Blank out the message argument of "git commit -m / --message" so that words
// inside a commit message ("explain git push rules") do not trigger a block.
// Conservative: it only looks at top-level words of a segment that contains both
// "git" and "commit" (segments are split on ; & | and newlines outside quotes).
// Anything it cannot parse safely (unterminated quote, $(...), `...`, $VAR) is
// left untouched, so the command is checked as before. Text inside other quotes
// (bash -c "...", eval "...") is never blanked, so pushes there are still caught.
function stripCommitMessages(src) {
  const out = src.split('');
  let tokens = [];
  const blank = (from, to) => {
    for (let k = from; k < to; k++) out[k] = ' ';
  };
  const flush = () => {
    const isGit = tokens.some((t) => /(^|[\\/])git(\.exe)?$/i.test(t.raw));
    if (isGit && tokens.some((t) => t.raw === 'commit')) {
      for (let k = 0; k < tokens.length; k++) {
        const t = tokens[k];
        if (/^(-[A-Za-z]*m|--message)$/.test(t.raw)) {
          const v = tokens[k + 1];
          if (v && !v.unsafe) blank(v.start, v.end);
        } else if (t.raw.startsWith('--message=')) {
          if (!t.unsafe) blank(t.start + 10, t.end);
        } else if (/^-[A-Za-z]*m[^\s]/.test(t.raw)) {
          const m = /^-[A-Za-z]*m/.exec(t.raw)[0].length;
          if (!t.unsafe) blank(t.start + m, t.end);
        }
      }
    }
    tokens = [];
  };
  let cur = null;
  const begin = (i) => {
    if (!cur) cur = { start: i, end: i, raw: '', unsafe: false };
  };
  const end = (i) => {
    if (cur) {
      cur.end = i;
      cur.raw = src.slice(cur.start, i);
      tokens.push(cur);
      cur = null;
    }
  };
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (c === "'" || c === '"') {
      begin(i);
      let j = i + 1;
      for (; j < src.length && src[j] !== c; j++) {
        if (c === '"' && src[j] === '\\') j++;
        else if (c === '"' && (src[j] === '`' || src[j] === '$')) cur.unsafe = true;
      }
      if (j >= src.length) return src; // unterminated quote: do not strip anything
      i = j;
    } else if (c === '\\') {
      begin(i);
      i++;
    } else if (c === '`' || c === '$') {
      begin(i);
      cur.unsafe = true;
    } else if (c === ';' || c === '&' || c === '|' || c === '\n' || c === '\r') {
      end(i);
      flush();
    } else if (/\s/.test(c)) {
      end(i);
    } else {
      begin(i);
    }
  }
  end(src.length);
  flush();
  return out.join('');
}
const cmd = stripCommitMessages(rawCmd);
// A second view with line continuations and escaped spaces joined (-c user.name=a\ b, or a
// backtick in PowerShell). The publish rules check both views, because a backslash is also a
// normal character in Windows paths (git -C dir\ push).
const joined = cmd.replace(/[\\`]\r?\n/g, ' ').replace(/[\\`][ \t]/g, '_');

// Mentions of .env / .env.* / .dev.vars files (".env.example" is allowed).
// Separators "/" and "\" are both handled, so Windows and POSIX paths match.
const secretRe =
  /(^|[\s"'`\/\\=:<>|;&(])\.(env(?!\.example\b)(\.[\w-]+)?|dev\.vars)(?=$|[\s"'`\/\\;&|)<>])/i;

// Commands that must be run by the human. Edit this list to fit your workflow.
// To let Claude run one of them, delete its line (and its deny entry in settings.json).
const publishRules = [
  [/\bapify\s+(login|publish|push)\b/i, 'apify login / publish / push'],
  [/\bwrangler\s+(deploy|publish|login|secret|versions\s+deploy)\b/i, 'wrangler deploy / login / secret'],
  // git push, also with global options in between (-C <dir>, -c k=v, --git-dir=...).
  // A value may contain quoted parts with spaces (-c user.name="a b"). The lookahead keeps
  // the two option forms exclusive, so a long run of options cannot backtrack out of control.
  [
    /\bgit(?:\.exe)?["']?(?:\s+(?:(?:-C|-c|--git-dir|--work-tree|--namespace|--config-env)\s+(?:"[^"]*"|'[^']*'|[^\s"';&|])+|(?!(?:-C|-c|--git-dir|--work-tree|--namespace|--config-env)\s)-(?:"[^"]*"|'[^']*'|[^\s"';&|])*))*\s+["']?push\b/i,
    'git push',
  ],
  [/\bnpm\s+publish\b/i, 'npm publish'],
];

if (secretRe.test(cmd)) {
  console.error(
    'Blocked by project hook: commands that touch secret files (.env, .dev.vars) are not allowed. ' +
      'Put key names in .env.example instead, and ask the user to handle the real values.',
  );
  process.exit(2);
}
for (const [re, name] of publishRules) {
  if (re.test(cmd) || re.test(joined)) {
    console.error(
      `Blocked by project hook: "${name}" must be run by the user, not by Claude. ` +
        'Ask the user for approval and show them the exact command to run in their own terminal.',
    );
    process.exit(2);
  }
}
process.exit(0);
