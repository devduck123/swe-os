#!/usr/bin/env node
// A Claude Code PreToolUse hook (see .claude/settings.json). PR titles and bodies, comments, and
// release notes are public the moment gh posts them, and a squash merge can take the PR title
// as its commit title, but the git hooks never see any of it. This blocks a gh command whose
// text, or a file it passes as the body, contains a term from .git/info/private-terms.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { resolve } from 'node:path';

const input = JSON.parse(readFileSync(0, 'utf8'));
const command = input.tool_input?.command ?? '';
if (!/\bgh\s+(pr|issue|release|api|gist)\b/.test(command)) process.exit(0);

const cwd = input.cwd ?? process.cwd();
let gitDir;
try {
  gitDir = execFileSync('git', ['rev-parse', '--git-common-dir'], {
    cwd,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'ignore'],
  }).trim();
} catch {
  process.exit(0);
}
const list = resolve(cwd, gitDir, 'info', 'private-terms');
if (!existsSync(list)) process.exit(0);
const terms = readFileSync(list, 'utf8')
  .split('\n')
  .map((t) => t.trim().toLowerCase())
  .filter((t) => t && !t.startsWith('#'));
if (!terms.length) process.exit(0);

// The command itself, plus any file it hands gh as a body, notes, or request input.
const texts = [command];
const fileFlag =
  /(?:--body-file|--notes-file|--input|-F)(?:=|\s+)("[^"]*"|'[^']*'|\S+)/g;
for (const [, raw] of command.matchAll(fileFlag)) {
  const file = resolve(cwd, raw.replace(/^["']|["']$/g, ''));
  if (existsSync(file) && statSync(file).isFile())
    texts.push(readFileSync(file, 'utf8'));
}
if (texts.some((t) => terms.some((term) => t.toLowerCase().includes(term)))) {
  console.error(
    "This gh command's text contains a term from .git/info/private-terms, and what gh posts is public. Reword it.",
  );
  process.exit(2);
}
