import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';

const kit = path.resolve(import.meta.dirname, '..');

test('the published guard examples allow an ordinary read and deny protected reads and publication', () => {
  const guide = fs.readFileSync(path.join(kit, 'safety/README.md'), 'utf8');
  const inputs = [...guide.matchAll(/^```json\n(.*)\n```$/gm)];
  assert.equal(inputs.length, 3);
  for (const [index, [, input]] of inputs.entries()) {
    const run = spawnSync(process.execPath, ['safety/guard-git.mjs'], { cwd: kit, encoding: 'utf8', input });
    assert.equal(run.status, 0, run.stderr);
    if (!index) assert.equal(run.stdout, '');
    else assert.equal(JSON.parse(run.stdout).hookSpecificOutput.permissionDecision, 'deny');
  }
});

test('project hooks in a fresh checkout block sensitive names, missing scanners and attribution', t => {
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), 'kit adoption-'));
  t.after(() => fs.rmSync(cwd, { force: true, recursive: true }));
  const env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_NOSYSTEM: '1' };
  for (const name of ['GIT_DIR', 'GIT_WORK_TREE', 'GIT_INDEX_FILE']) delete env[name];
  const run = (command, args, settings = env) => spawnSync(command, args, { cwd, encoding: 'utf8', env: settings });
  function git(...args) {
    const result = run('git', args);
    assert.equal(result.status, 0, result.stderr);
    return result.stdout.trim();
  }

  git('init', '-q', '-b', 'feature/adoption');
  for (const dir of ['.githooks', 'safety']) fs.cpSync(path.join(kit, dir), path.join(cwd, dir), { recursive: true });
  git('config', 'core.hooksPath', '.githooks');
  assert.equal(git('config', '--get', 'core.hooksPath'), '.githooks');
  fs.writeFileSync(path.join(cwd, 'message'), 'Fix documentation\n');
  const message = () => run('git', ['hook', 'run', 'commit-msg', '--', 'message']);
  assert.equal(message().status, 0);
  fs.writeFileSync(path.join(cwd, 'message'), 'Generated with Codex\n');
  assert.notEqual(message().status, 0);

  git('add', 'message');
  if (process.platform !== 'win32') {
    const gitPath = env.PATH.split(path.delimiter).map(dir => path.join(dir, 'git')).find(fs.existsSync);
    fs.symlinkSync(gitPath, path.join(cwd, 'git'));
    const missing = run(process.execPath, ['safety/pre-commit.mjs'], { ...env, PATH: cwd });
    assert.notEqual(missing.status, 0);
    assert.match(missing.stderr, /gitleaks is required/);
  }
  const clean = run('git', ['hook', 'run', 'pre-commit']);
  assert.equal(clean.status, 0, clean.stderr);
  fs.writeFileSync(path.join(cwd, 'fixture.pem'), '');
  git('add', 'fixture.pem');
  const precommit = run('git', ['hook', 'run', 'pre-commit']);
  assert.notEqual(precommit.status, 0);
  assert.match(precommit.stderr, /Secret-bearing path/);
});
