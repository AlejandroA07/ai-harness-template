import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { claudeSecretDenials, containsSensitivePath, isSecretBearingCommitPath } from '../safety/secret-policy.mjs';

const root = path.resolve(import.meta.dirname, '..');
const read = (relative) => fs.readFile(path.join(root, relative), 'utf8');

test('CI provisions the tools used by the full verification gate', async () => {
  const workflow = await read('.github/workflows/verify.yml');
  assert.match(workflow, /fetch-depth:\s*0/);
  assert.match(workflow, /GITLEAKS_VERSION:\s*"8\.30\.1"/);
  assert.match(workflow, /gitleaks_\$\{GITLEAKS_VERSION\}_linux_x64/);
  assert.match(workflow, /ZIZMOR_VERSION:\s*"1\.29\.0"/);
  assert.match(workflow, /zizmor==\$ZIZMOR_VERSION/);
});

test('the harness repository carries CodeQL and Dependabot', async () => {
  await fs.access(path.join(root, '.github', 'workflows', 'codeql.yml'));
  await fs.access(path.join(root, '.github', 'dependabot.yml'));
});

test('active template text is portable', async () => {
  const readme = await read('README.md');
  assert.doesNotMatch(readme, /[A-Z]:\\Users\\/i);
});

test('repository verification retains token-enabled Zizmor audits', async () => {
  const verify = await read('scripts/verify.mjs');
  assert.doesNotMatch(verify, /--no-online-audits/);
  assert.match(verify, /command: 'zizmor', args: \['\.'\]/);
});

test('Windows commits normalize Git hook executable modes', async () => {
  const preCommit = await read('safety/pre-commit.mjs');
  assert.match(preCommit, /update-index/);
  assert.match(preCommit, /--chmod=\+x/);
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
});

test('the prompt has one bounded personal block and three portable baseline skills', async () => {
  const prompt = await read('SETUP-PROMPT.md');
  const blocks = [...prompt.matchAll(/^```markdown\n([\s\S]*?)^```$/gm)];
  assert.equal(blocks.length, 1);
  const rules = blocks[0][1];
  assert.ok(Buffer.byteLength(rules) <= 1500);
  assert.match(rules, /\.scratch\/language\.md/);
  assert.match(rules, /Git ignores/);
  assert.match(rules, /prose-only Markdown/);
  assert.doesNotMatch(rules, /\/Users\/|BOOTSTRAP\.md|machine-setup\.mjs/);
  for (const label of ['Added', 'Already working', 'Conflicting', 'Duplicated', 'Potentially unnecessary', 'Requires your action']) {
    assert.ok(prompt.includes('**' + label + '**'), label);
  }
  for (const name of ['code-review', 'diagnosing-bugs', 'security-checklist']) {
    assert.ok(prompt.includes('`' + name + '`'));
    const skill = await read('skills/engineering/' + name + '/SKILL.md');
    assert.equal(skill.match(/^name: (.*)$/m)?.[1], name);
    assert.ok(skill.match(/^description: (.*)$/m)[1].length <= 120);
  }
  JSON.parse(await read('skills/upstream-sources.json'));
  JSON.parse(await read('research/token-measurements.json'));
});

test('Git hooks and CI use the retained policies with immutable action versions', async () => {
  for (const [hook, source] of [['pre-commit', 'pre-commit'], ['commit-msg', 'check-attribution']]) {
    const file = '.githooks/' + hook;
    assert.ok((await read(file)).includes('/safety/' + source + '.mjs'));
    if (process.platform !== 'win32') await fs.access(path.join(root, file), fs.constants.X_OK);
  }
  const workflows = ['security', 'codeql', 'verify'];
  for (const name of workflows) {
    const workflow = await read('.github/workflows/' + name + '.yml');
    for (const [, ref] of workflow.matchAll(/uses:\s*(\S+)/g)) assert.match(ref, /@[a-f0-9]{40}$/);
    if (name === 'security') assert.match(workflow, /node safety\/check-attribution\.mjs/);
    if (name === 'verify') assert.match(workflow, /VERIFY_BASE: .*pull_request\.base\.sha/);
  }
});
