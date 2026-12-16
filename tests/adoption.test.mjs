import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { isolatedGit } from './git-fixture.mjs';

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

test('the pre-commit prompt blocks sensitive paths, missing scanners and staged findings', t => {
  const { cwd, env } = isolatedGit(t);
  const run = (command, args, settings = env) => spawnSync(command, args, { cwd, encoding: 'utf8', env: settings });
  function git(...args) {
    const result = run('git', args);
    assert.equal(result.status, 0, result.stderr);
    return result.stdout.trim();
  }
  function denied(result, reason) {
    assert.equal(result.status, 1);
    assert.match(result.stderr, reason);
  }

  git('init', '-q', '-b', 'feature/adoption');
  // Simulate an empty protected file already tracked before hook setup.
  const fixture = path.join(cwd, 'fixture.pem');
  fs.writeFileSync(fixture, '');
  git('add', 'fixture.pem');
  git('-c', 'user.name=Fixture', '-c', 'user.email=test@example.org', 'commit', '-qm', 'Initial fixture');
  const guide = fs.readFileSync(path.join(kit, 'GIT-HOOKS.md'), 'utf8');
  const hooks = path.resolve(cwd, git('rev-parse', '--git-path', 'hooks'));
  assert.equal(hooks, path.join(cwd, '.git', 'hooks'));
  fs.mkdirSync(path.join(hooks, 'safety'), { recursive: true });
  for (const [, file] of guide.matchAll(/^ *- `(safety\/[a-z-]+\.mjs)`$/gm)) {
    fs.copyFileSync(path.join(kit, file), path.join(hooks, file));
  }
  const examples = [...guide.matchAll(/^```sh\n([\s\S]*?)^```$/gm)];
  assert.equal(examples.length, 1);
  fs.writeFileSync(path.join(hooks, 'pre-commit'), examples[0][1], { mode: 0o755, flag: 'wx' });

  fs.writeFileSync(path.join(cwd, 'message'), 'Ordinary text\n');
  git('add', 'message');
  const gitPath = env.PATH.split(path.delimiter).map(dir => path.join(dir, 'git')).find(fs.existsSync);
  fs.symlinkSync(gitPath, path.join(cwd, 'git'));
  denied(run(process.execPath, [path.join(hooks, 'safety/pre-commit.mjs')], { ...env, PATH: cwd }), /gitleaks is required/);
  const precommit = () => run('git', ['hook', 'run', 'pre-commit']);
  const clean = precommit();
  assert.equal(clean.status, 0, clean.stderr);
  assert.equal(clean.stdout + clean.stderr, '');
  fs.unlinkSync(fixture);
  fs.symlinkSync('message', fixture);
  git('add', 'fixture.pem');
  denied(precommit(), /Secret-bearing path/);
  fs.unlinkSync(fixture);
  git('add', '-u', 'fixture.pem');
  assert.equal(precommit().status, 0);
  fs.writeFileSync(path.join(cwd, 'new.pem'), '');
  git('add', 'new.pem');
  denied(precommit(), /Secret-bearing path/);
  git('mv', 'new.pem', 'safe.txt');

  // A harmless local rule verifies staged-only scanning and redacted diagnostics.
  fs.writeFileSync(path.join(cwd, '.gitleaks.toml'), "[[rules]]\nid='sample-check'\nregex='HARMLESS_[A-Z]+'\n");
  fs.writeFileSync(path.join(cwd, 'message'), 'HARMLESS_MARKER\n');
  assert.equal(precommit().status, 0);
  git('add', 'message');
  const finding = precommit();
  assert.equal(finding.status, 1);
  assert.match(finding.stdout + finding.stderr, /message/);
  assert.doesNotMatch(finding.stdout + finding.stderr, /HARMLESS_MARKER/);
});
