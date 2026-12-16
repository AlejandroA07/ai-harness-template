import { spawnSync } from 'node:child_process';
import process from 'node:process';
import { isSecretBearingCommitPath } from './secret-policy.mjs';

// Check every destination, including type changes. A rename is a deletion plus an addition.
const staged = spawnSync('git', ['diff', '--cached', '--no-renames', '--diff-filter=d', '--name-only', '-z'], {
  encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'],
});
if (staged.status !== 0) {
  console.error('[pre-commit] Could not inspect staged paths.');
  process.exit(staged.status ?? 1);
}

const secretPath = staged.stdout.split('\0').find(isSecretBearingCommitPath);
if (secretPath) {
  console.error(`[pre-commit] Secret-bearing path cannot be committed: ${JSON.stringify(secretPath)}`);
  process.exit(1);
}

const gitleaks = spawnSync('gitleaks', [
  'git', '--pre-commit', '--staged', '--redact', '--verbose', '--no-color', '--no-banner', '--log-level', 'warn',
], { stdio: 'inherit' });
if (gitleaks.error?.code === 'ENOENT') {
  console.error('[pre-commit] gitleaks is required; the hook fails closed when it is unavailable.');
  process.exit(1);
}
if (gitleaks.status !== 0) process.exit(gitleaks.status ?? 1);
