import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { isolatedGit } from './git-fixture.mjs';

function project(t) {
  const { cwd: root, env: isolated } = isolatedGit(t);
  const file = (name) => path.join(root, name);
  function put(name, data) {
    fs.mkdirSync(path.dirname(file(name)), { recursive: true });
    fs.writeFileSync(file(name), data);
  }
  const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8', env: isolated }).trim();
  git('init', '-q', '-b', 'feature/test');
  git('config', 'core.hooksPath', '.unused');
  git('config', 'core.autocrlf', 'false');
  function commit() {
    git('add', '--all');
    git('-c', 'user.name=Fixture', '-c', 'user.email=test@example.invalid',
      '-c', 'commit.gpgSign=false', 'commit', '-qm', 'Fixture');
    return git('rev-parse', 'HEAD');
  }
  fs.cpSync(path.resolve(import.meta.dirname, '../verification'), file('verification'), { recursive: true });
  put('README.md', '# Sample\n');
  put('AGENTS.md', '# Project\n');
  put('backend/Example.java', 'class Example {}\n');
  put('frontend/View.tsx', 'export const value = 1\n');
  put('scripts/verify.mjs', `
    import { verify } from '../verification/gate.mjs';
    import { resolve } from 'node:path';
    function stage(name) {
      return { name, command: process.execPath, args: ['-e', 'console.log("hidden success details")'] };
    }
    verify({
      root: resolve(import.meta.dirname, '..'),
      isDoc: file => file === 'README.md' || file.startsWith('docs/'),
      docs: [stage('Documentation')],
      full: [stage('Java'), stage('React')],
    });
  `);
  const base = commit();
  function run(env = {}, ...args) {
    const result = spawnSync(process.execPath, ['scripts/verify.mjs', ...args], {
      cwd: root, encoding: 'utf8', env: { ...isolated, GITHUB_ACTIONS: '', VERIFY_BASE: '', ...env },
    });
    return { status: result.status, output: result.stdout + result.stderr };
  }
  return { git, put, run, file, commit, base, isolated };
}

test('a project can skip both builds for a pure Markdown edit', t => {
  const { put, run } = project(t);
  put('README.md', '# A change\n');
  const result = run({}, '--verbose');
  assert.equal(result.status, 0, result.output);
  assert.match(result.output, /==> Documentation/);
  assert.doesNotMatch(result.output, /==> Java|==> React/);
  assert.deepEqual(run(), { status: 0, output: 'PASS\n' });
});

function both(result) {
  assert.equal(result.status, 0, result.output);
  for (const stage of ['Documentation', 'Java', 'React']) assert.ok(result.output.includes('==> ' + stage), stage);
}

test('clean, staged code, unstaged code, untracked and mixed edits run both builds', t => {
  const { put, git, run } = project(t);
  const check = () => both(run({}, '--verbose'));
  check();
  put('README.md', 'Edited\n');
  git('add', 'README.md');
  put('backend/Example.java', 'class Example { int x; }\n');
  check();
  git('add', 'backend/Example.java');
  check();
  put('frontend/View.tsx', 'export const value = 2\n');
  check();
});

test('data Markdown, disguised moves and untracked code prevent a shortcut', t => {
  const { put, run, git, commit } = project(t);
  put('docs/new.md', 'Prose\n');
  put('assets/app.md', 'Data\n');
  both(run({}, '--verbose'));
  commit();
  git('mv', 'backend/Example.java', 'docs/renamed.md');
  both(run({}, '--verbose'));
  commit();
  put('docs/tool.js', 'script\n');
  both(run({}, '--verbose'));
});

test('pure doc moves pass quickly and whitespace is checked on new and staged docs', t => {
  const { put, git, run, commit } = project(t);
  put('docs/before.md', 'original\n');
  commit();
  git('mv', 'docs/before.md', 'docs/after.md');
  assert.doesNotMatch(run({}, '--verbose').output, /==> Java/);
  put('docs/new.md', 'trailing space \n');
  assert.equal(run().status, 1);
  git('add', 'docs/new.md');
  put('docs/new.md', 'fixed in worktree only\n');
  assert.notEqual(run().status, 0);
});

test('CI compares the whole PR and falls back to full for ambiguous scope or main', t => {
  const { put, commit, run, base } = project(t);
  const pr = { GITHUB_ACTIONS: 'true', GITHUB_EVENT_NAME: 'pull_request', VERIFY_BASE: base };
  put('README.md', 'Docs\n');
  commit();
  const result = run(pr, '--verbose');
  assert.equal(result.status, 0, result.output);
  assert.doesNotMatch(result.output, /==> Java/);
  both(run({ ...pr, VERIFY_BASE: '--invalid' }, '--verbose'));
  both(run({ ...pr, GITHUB_EVENT_NAME: 'push' }, '--verbose'));
  put('backend/Test.java', 'class Test {}\n');
  commit();
  put('README.md', 'More docs\n');
  commit();
  both(run(pr, '--verbose'));
});

test('documentation checks enforce 80 lines, exact path case and local links without following symlinks', t => {
  const { put, file, isolated } = project(t);
  const check = () => spawnSync(process.execPath, ['verification/check-docs.mjs'], {
    cwd: file('.'), encoding: 'utf8', env: isolated,
  });
  put('AGENTS.md', 'rule\n'.repeat(80));
  put('docs/linked page.md', 'OK\n');
  put('README.md', '[link](docs/linked%20page.md#section)\n');
  assert.equal(check().status, 0);
  put('AGENTS.md', 'rule\n'.repeat(81));
  assert.match(check().stderr, /80 lines/);
  put('AGENTS.md', 'rule\n');
  put('README.md', '[missing](Docs/linked%20page.md)\n');
  assert.match(check().stderr, /Docs\/linked/);
  put('README.md', '[outside](..%2FREADME.md)\n');
  assert.notEqual(check().status, 0);
  put('README.md', 'Example `[example](missing)`\n');
  assert.equal(check().status, 0);
  fs.symlinkSync(file('README.md'), file('docs/link.md'));
  assert.notEqual(check().status, 0);
});

test('verification passes shell metacharacters as literal arguments', t => {
  const { put, run } = project(t);
  put('scripts/verify.mjs', `
    import { verify } from '../verification/gate.mjs';
    const step = {
      name: 'Literal arguments', command: process.execPath,
      args: ['-e', 'console.log(process.argv[1])', 'literal $(echo expanded) & *'],
    };
    verify({ root: process.cwd(), isDoc: () => false, docs: [step], full: [step] });
  `);
  const result = run({}, '--verbose');
  assert.equal(result.status, 0, result.output);
  assert.ok(result.output.includes('literal $(echo expanded) & *'));
});
