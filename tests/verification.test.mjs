import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { runVerification } from '../verification/verify.mjs';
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
  put('build.mjs', 'console.log("hidden success details")\n');
  put('scripts/verify.mjs', `
    import { verify } from '../verification/verify.mjs';
    import { resolve } from 'node:path';
    function stage(name) {
      return { name, command: process.execPath, args: name === 'Java' ? ['build.mjs'] : ['-e', ''] };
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
      cwd: root, encoding: 'utf8', env: { ...isolated, TMPDIR: file('.git'), GITHUB_ACTIONS: '', VERIFY_BASE: '', ...env },
    });
    return { status: result.status, output: result.stdout + result.stderr };
  }
  const check = () => spawnSync(process.execPath, ['verification/check-docs.mjs'], {
    cwd: file('.'), encoding: 'utf8', env: isolated,
  });
  return { git, put, run, file, commit, base, isolated, check };
}

test('only the CI verify job with sibling scanners omits the two local scans', t => {
  const { put, file, run, isolated } = project(t);
  fs.copyFileSync(path.resolve(import.meta.dirname, '../scripts/verify.mjs'), file('scripts/verify.mjs'));
  delete isolated.NODE_TEST_CONTEXT; // Start an independent test runner in the fixture.
  put('tests/sample.test.mjs', 'import test from "node:test"; test("fixture test", () => {});\n');
  for (const dir of ['skills', 'safety']) fs.mkdirSync(file(dir));
  for (const tool of ['gitleaks', 'zizmor']) {
    put('bin/' + tool, '#!/bin/sh\necho fixture-' + tool + ' "$@"\n');
    fs.chmodSync(file('bin/' + tool), 0o755);
  }
  const PATH = file('bin') + path.delimiter + isolated.PATH;
  for (const [actions, job, delegated] of [['', 'verify', false], ['true', 'other', false], ['true', 'verify', true]]) {
    const result = run({ PATH, GITHUB_ACTIONS: actions, GITHUB_JOB: job, GITHUB_WORKFLOW: 'Verify' }, '--verbose');
    assert.equal(result.status, 0, result.output);
    assert.match(result.output, /fixture test/);
    for (const tool of ['gitleaks', 'zizmor']) assert.equal(result.output.includes('fixture-' + tool), !delegated, tool);
    if (!delegated) {
      assert.match(result.output, /fixture-zizmor \./);
      assert.doesNotMatch(result.output, /--no-online-audits|--offline/);
    }
  }
  put('bin/gitleaks', '#!/bin/sh\necho "ERR [git] failed to read history" >&2\necho "INF 0 commits scanned." >&2\nexit 0\n');
  const failed = run({ PATH, TMPDIR: file('.') });
  assert.equal(failed.status, 1, failed.output);
  assert.match(failed.output, /FAIL: Gitleaks full-history scan/);
});

test('--full only verifies a clean commit, even when the remaining edit is prose', t => {
  const { put, commit, run, git, file } = project(t);
  both(run({}, '--full', '--verbose'));
  put('build.mjs', 'process.exit(7)\n');
  commit();
  put('README.md', 'Unrelated work\n');
  assert.equal(run().status, 0);
  const dirty = run({}, '--full');
  assert.notEqual(dirty.status, 0);
  assert.match(dirty.output, /clean checkout/i);
  assert.equal(fs.readFileSync(file('README.md'), 'utf8'), 'Unrelated work\n');
  git('add', 'README.md');
  assert.notEqual(run({}, '--full').status, 0);
  commit();
  assert.equal(run({}, '--full').status, 7);
});

test('--full refuses a checkout changed by a verification step', t => {
  const { put, commit, run } = project(t);
  put('build.mjs', 'import fs from "node:fs"; fs.writeFileSync("unexpected.txt", "changed");\n');
  commit();
  const result = run({}, '--full');
  assert.notEqual(result.status, 0);
  assert.match(result.output, /FAIL: Final commit/);
  assert.doesNotMatch(result.output, /^PASS/m);
});

test('verification rejects unknown or duplicate flags before running checks', t => {
  const { run } = project(t);
  for (const flags of [['--unknown'], ['--full', '--full'], ['--verbose', '--verbose']]) {
    const invalid = run({}, ...flags);
    assert.equal(invalid.status, 2);
    assert.match(invalid.output, /^Usage: .*--full.*--verbose/);
  }
});

test('a clean local checkout checks committed whitespace across the branch', t => {
  const { git, put, commit, run, base } = project(t);
  put('README.md', 'Trailing space \n');
  commit();
  assert.match(run({}, '--full').output, /FAIL: Whitespace/);
  git('update-ref', 'refs/remotes/origin/primary', base);
  git('symbolic-ref', 'refs/remotes/origin/HEAD', 'refs/remotes/origin/primary');
  put('docs/more.md', 'Next commit\n');
  commit();
  for (const args of [[], ['--full']]) {
    const failed = run({}, ...args);
    assert.notEqual(failed.status, 0);
    assert.match(failed.output, /FAIL: Whitespace/);
  }
  put('README.md', 'Fixed\n');
  commit();
  assert.equal(run({}, '--full').status, 0);
});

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
  both(run(pr, '--verbose', '--full'));
  both(run({ ...pr, VERIFY_BASE: '--invalid' }, '--verbose'));
  both(run({ ...pr, GITHUB_EVENT_NAME: 'push' }, '--verbose'));
  put('backend/Test.java', 'class Test {}\n');
  commit();
  put('README.md', 'More docs\n');
  commit();
  both(run(pr, '--verbose'));
});

test('documentation checks enforce 80 lines, exact path case and local links without following symlinks', t => {
  const { put, file, check } = project(t);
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

test('links with parentheses validate the whole filename and following links', t => {
  const { put, check } = project(t);
  put('docs/guide(v2).md', '# Sample\n');
  put('README.md', '[link](docs/guide(v2).md#intro) [escaped](docs/guide\\(v2\\).md)\n');
  assert.equal(check().status, 0);
  put('README.md', '[link](docs/guide(v2).md) [missing](docs/guide(v3).md)\n');
  const broken = check();
  assert.equal(broken.status, 1);
  assert.ok(broken.stderr.includes('docs/guide(v3).md'));
  assert.ok(!broken.stderr.includes('docs/guide(v2).md'));
});

test('verification passes shell metacharacters as literal arguments', t => {
  const { put, run } = project(t);
  put('scripts/verify.mjs', `
    import { verify } from '../verification/verify.mjs';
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

function output() {
  let value = '';
  return { stream: { write(chunk) { value += String(chunk); } }, read: () => value };
}

test('quiet verification hides successful command output', () => {
  const stdout = output();
  const stderr = output();
  const result = runVerification({
    steps: [{ name: 'Tests' }],
    execute: () => ({ status: 0, stdout: '200 detailed passing test lines\n', stderr: '' }),
    stdout: stdout.stream,
    stderr: stderr.stream,
  });
  assert.equal(result.status, 0);
  assert.equal(stdout.read(), 'PASS\n');
  assert.equal(stderr.read(), '');
});

test('successful verification reports concise warnings and skips', () => {
  const stdout = output();
  const result = runVerification({
    steps: [{ name: 'Tests' }, { name: 'Workflow security' }],
    execute: (step) => step.name === 'Tests'
      ? { status: 0, stdout: 'passed 198\nskipped 2\n' }
      : { status: 0, stderr: 'WARN offline audits are unavailable\n' },
    stdout: stdout.stream,
    stderr: output().stream,
  });
  assert.equal(result.status, 0);
  assert.equal(stdout.read(), 'PASS WITH WARNINGS\n- Tests: 2 checks skipped.\n- Workflow security: WARN offline audits are unavailable\n');
});

test('warning and skip summaries survive quiet mode without flagging zero counts', () => {
  for (const [summary, expected] of [
    ['2 warnings', '2 warnings'],
    ['Skipped: 2', '2 checks skipped.'],
    ['2 skipped', '2 checks skipped.'],
    ['Tests run: 6, Failures: 0, Errors: 0, Skipped: 2', '2 checks skipped.'],
    ['0 warnings, 3 skipped', '3 checks skipped.'],
    ['0 warnings, 0 skipped', null],
    ['Tests run: 2, Skipped: 0', null],
    ['✔ reports warnings (0.12ms)', null],
    ['# Subtest: warning summary\nok 1 - warning summary\nWARN build incomplete', 'WARN build incomplete'],
  ]) {
    const stdout = output();
    runVerification({ steps: [{ name: 'Test' }], execute: () => ({ status: 0, stdout: summary }), stdout: stdout.stream });
    assert.equal(stdout.read(), expected ? 'PASS WITH WARNINGS\n- Test: ' + expected + '\n' : 'PASS\n', summary);
  }
});

test('failure output is bounded and preserves the complete private log', async () => {
  const temporary = await fs.promises.mkdtemp(path.join(os.tmpdir(), 'verification-test-'));
  const stdout = output();
  const stderr = output();
  try {
    const result = runVerification({
      steps: [{ name: 'Syntax' }, { name: 'Tests' }, { name: 'Never reached' }],
      execute: (step) => step.name === 'Syntax'
        ? { status: 0, stdout: 'Successful syntax details\n' }
        : { status: 7, stdout: '✔ failed rendering preserves previous output\n✖ blocks force pushes\nAssertionError: expected denied, received allowed\nmore details\n' },
      stdout: stdout.stream,
      stderr: stderr.stream,
      temporaryRoot: temporary,
    });
    assert.equal(result.status, 7);
    assert.equal(stdout.read(), '');
    assert.match(stderr.read(), /^FAIL: Tests\n✖ blocks force pushes\nAssertionError:/);
    assert.match(stderr.read(), /Full log:/);
    const log = await fs.promises.readFile(result.logPath, 'utf8');
    assert.equal((await fs.promises.stat(result.logPath)).mode & 0o077, 0);
    assert.match(log, /Successful syntax details/);
    assert.match(log, /expected denied, received allowed/);
  } finally {
    await fs.promises.rm(temporary, { recursive: true, force: true });
  }
});

test('verbose mode exposes stage output', () => {
  const stdout = output();
  const verbose = runVerification({
    steps: [{ name: 'Tests' }],
    execute: () => ({ status: 0, stdout: 'test details\n' }),
    verbose: true,
    stdout: stdout.stream,
    stderr: output().stream,
  });
  assert.equal(verbose.status, 0);
  assert.match(stdout.read(), /==> Tests\ntest details\nPASS\n$/);
});
