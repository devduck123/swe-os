// The guards that keep private terms out of this public repo: the git hooks, and the Claude Code
// hook on what gh posts. Each test runs in a throwaway repo with its own terms list.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const sh = process.platform === 'win32' ? test.skip : test;

function repo(terms) {
  const dir = mkdtempSync(join(tmpdir(), 'swe-os-hooks-'));
  spawnSync('git', ['init', '-q'], { cwd: dir });
  if (terms !== undefined) {
    mkdirSync(join(dir, '.git', 'info'), { recursive: true });
    writeFileSync(join(dir, '.git', 'info', 'private-terms'), terms);
  }
  return dir;
}
const run = (cmd, args, cwd, input) =>
  spawnSync(cmd, args, { cwd, input, encoding: 'utf8' });
const hook = (name, dir, ...args) =>
  run('sh', [join(root, '.githooks', name), ...args], dir);
const guard = (dir, command) =>
  run(
    process.execPath,
    [join(root, 'scripts', 'guard-public-text.mjs')],
    dir,
    JSON.stringify({ cwd: dir, tool_input: { command } }),
  );

sh('pre-commit warns when there is no private terms list', () => {
  const dir = repo();
  const out = hook('pre-commit', dir);
  assert.equal(out.status, 0);
  assert.match(out.stderr, /private-terms is missing/);
  rmSync(dir, { recursive: true, force: true });
});

sh('pre-commit blocks a staged file that names a private term', () => {
  const dir = repo('# comment\nAcmeCorp\n');
  writeFileSync(join(dir, 'notes.md'), 'Built at acmecorp.\n');
  run('git', ['add', 'notes.md'], dir);
  const out = hook('pre-commit', dir);
  assert.equal(out.status, 1);
  assert.match(out.stderr, /notes\.md/);
  rmSync(dir, { recursive: true, force: true });
});

sh('commit-msg blocks a message that names a private term', () => {
  const dir = repo('AcmeCorp\n');
  writeFileSync(join(dir, 'msg'), 'Port the AcmeCorp widget\n');
  assert.equal(hook('commit-msg', dir, join(dir, 'msg')).status, 1);
  writeFileSync(join(dir, 'msg'), 'Port the widget\n');
  assert.equal(hook('commit-msg', dir, join(dir, 'msg')).status, 0);
  rmSync(dir, { recursive: true, force: true });
});

test('the gh guard blocks a PR whose title, body, or body file names a private term', () => {
  const dir = repo('AcmeCorp\n');
  writeFileSync(join(dir, 'body.md'), 'Ported from acmecorp.\n');
  writeFileSync(join(dir, 'clean.md'), 'A plain body.\n');
  const blocked = guard(dir, 'gh pr create --title "Port AcmeCorp" --body x');
  assert.equal(blocked.status, 2);
  assert.match(blocked.stderr, /private-terms/);
  assert.equal(guard(dir, 'gh pr create -t x --body-file body.md').status, 2);
  assert.equal(
    guard(dir, 'gh release create v1 --notes-file=body.md').status,
    2,
  );
  assert.equal(guard(dir, 'gh pr create -t x --body-file clean.md').status, 0);
  // Only what gh posts: a local command can mention the term.
  assert.equal(guard(dir, 'grep -ri acmecorp notes').status, 0);
  rmSync(dir, { recursive: true, force: true });
});

test('the gh guard lets everything through without a terms list', () => {
  const dir = repo();
  assert.equal(guard(dir, 'gh pr create --title "Port AcmeCorp"').status, 0);
  rmSync(dir, { recursive: true, force: true });
});
