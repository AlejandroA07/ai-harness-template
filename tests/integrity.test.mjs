import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { claudeSecretDenials, containsSensitivePath, isSecretBearingCommitPath } from '../safety/secret-policy.mjs';

const root = path.resolve(import.meta.dirname, '..');
const read = (relative) => fs.readFile(path.join(root, relative), 'utf8');

test('CI runs each security scan once and supplies Gitleaks for staged-file tests', async () => {
  const workflow = await read('.github/workflows/verify.yml');
  assert.match(workflow, /^name: Verify$/m);
  const job = name => workflow.split('\n  ' + name + ':\n')[1]?.split(/\n  [\w-]+:\n/)[0] ?? '';
  assert.match(job('secrets'), /fetch-depth:\s*0/);
  assert.match(job('secrets'), /&install-gitleaks/);
  assert.match(job('secrets'), /gitleaks git --redact --log-opts="--all HEAD"/);
  assert.match(job('verify'), /\*install-gitleaks/);
  assert.match(job('verify'), /fetch-depth:\s*0/);
  assert.match(job('verify'), /node scripts\/verify\.mjs/);
  assert.match(job('workflow-security'), /uses: zizmorcore\/zizmor-action@/);
  assert.match(job('workflow-security'), /version:\s*"\d+\.\d+\.\d+"/);
  assert.equal(workflow.match(/gitleaks git\b/g)?.length, 1);
  assert.equal(workflow.match(/zizmorcore\/zizmor-action@/g)?.length, 1);
  assert.match(workflow, /GITLEAKS_VERSION:\s*"\d+\.\d+\.\d+"/);
  assert.match(workflow, /GITLEAKS_LINUX_X64_SHA256:\s*"[a-f0-9]{64}"/);
  assert.match(workflow, /sha256sum --check --strict/);
});

test('secret paths have one canonical policy for settings, runtime and commits', async () => {
  assert.ok(claudeSecretDenials('machine').includes('Read(~/.ssh/**)'));
  assert.ok(claudeSecretDenials('project').includes('Read(./.env)'));
  for (const file of ['.netrc', '.git-credentials', '.pypirc']) {
    assert.ok(claudeSecretDenials('machine').includes(`Read(**/${file})`));
    assert.equal(containsSensitivePath(file), true);
    assert.equal(isSecretBearingCommitPath(file), true);
  }
  assert.equal(containsSensitivePath('src/private.pem'), true);
  assert.equal(containsSensitivePath('.env.example'), false);
  assert.equal(isSecretBearingCommitPath('config/.env.local'), true);
  assert.equal(isSecretBearingCommitPath('config/.env.template'), false);
  for (const [file, blocked] of [['.ENV.local', true], ['config/.Env', true], ['config/.ENV.Example', false]]) {
    assert.equal(containsSensitivePath(file), blocked, file);
    assert.equal(isSecretBearingCommitPath(file), blocked, file);
  }
});

test('each skill has a matching directory directly under skills/', async () => {
  const { skills } = JSON.parse(await read('skills/upstream-sources.json'));
  const entries = await fs.readdir(path.join(root, 'skills'), { withFileTypes: true });
  const names = entries.filter(entry => entry.isDirectory()).map(entry => entry.name);
  assert.deepEqual(names.sort(), Object.keys(skills).sort());
  for (const name of names) {
    const skill = await read('skills/' + name + '/SKILL.md');
    assert.equal(skill.match(/^name: (.*)$/m)?.[1], name);
  }
});

test('the prompt has one bounded personal block and three portable baseline skills', async () => {
  const prompt = await read('SETUP-PROMPT.md');
  const blocks = [...prompt.matchAll(/^```markdown\n([\s\S]*?)^```$/gm)];
  assert.equal(blocks.length, 1);
  const rules = blocks[0][1];
  assert.ok(Buffer.byteLength(rules) <= 1500);
  assert.match(rules, /\.scratch\/language\.md/);
  assert.doesNotMatch(rules + await read('README.md'), /\/(?:Users|home)\/[^/]+\//);
  for (const name of ['code-review', 'diagnosing-bugs', 'security-checklist']) {
    assert.ok(prompt.includes('`' + name + '`'));
    const skill = await read('skills/' + name + '/SKILL.md');
    assert.ok(skill.match(/^description: (.*)$/m)[1].length <= 120);
  }
});

test('the setup prompt links the pre-commit check and older kit checkouts keep it active', async () => {
  assert.ok((await read('SETUP-PROMPT.md')).includes('(GIT-HOOKS.md)'));
  const dir = execFileSync('git', ['rev-parse', '--git-path', 'hooks'], { cwd: root, encoding: 'utf8' }).trim();
  if (path.resolve(root, dir) !== path.join(root, '.githooks')) return;
  const file = path.join(root, '.githooks', 'pre-commit');
  assert.ok((await fs.lstat(file)).isFile(), 'Restore pre-commit per research/migration.md');
  await fs.access(file, fs.constants.X_OK);
});

test('CI retains its checks and immutable action versions', async () => {
  await fs.access(path.join(root, '.github/dependabot.yml'));
  const workflows = await fs.readdir(path.join(root, '.github/workflows'));
  assert.ok(workflows.includes('codeql.yml'));
  for (const name of workflows.filter(name => /\.ya?ml$/.test(name))) {
    const workflow = await read('.github/workflows/' + name);
    for (const [, ref] of workflow.matchAll(/uses:\s*(\S+)/g)) assert.match(ref, /@[a-f0-9]{40}$/);
    if (name === 'verify.yml') assert.match(workflow, /VERIFY_BASE: .*pull_request\.base\.sha/);
  }
});
