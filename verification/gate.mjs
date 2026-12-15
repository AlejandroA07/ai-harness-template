import { execFileSync, spawnSync } from 'node:child_process';
import { lstatSync } from 'node:fs';
import { join } from 'node:path';
import { runVerification } from './runner.mjs';

// Each project explicitly identifies its human documentation. A file extension
// alone cannot distinguish prose from a prompt, fixture or application input.
function scope(root, isDoc) {
  function names(...args) {
    const bytes = execFileSync('git', args, { cwd: root, stdio: ['ignore', 'pipe', 'pipe'] });
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes).split('\0').filter(Boolean);
  }
  const diff = (...refs) => names('diff', '--name-only', '--no-renames', '-z', ...refs, '--');
  const staged = diff('--cached');
  const unstaged = diff();
  const added = names('ls-files', '--others', '--exclude-standard', '-z');
  const files = [...staged, ...unstaged, ...added];
  const base = process.env.VERIFY_BASE;
  if (process.env.GITHUB_ACTIONS === 'true') {
    if (process.env.GITHUB_EVENT_NAME !== 'pull_request' || !/^[0-9a-f]{40}$/.test(base)) {
      return { docsOnly: false };
    }
    files.push(...diff(base, 'HEAD'));
  }
  const prose = file => file.endsWith('.md') && isDoc(file);
  const ordinary = file => lstatSync(join(root, file), { throwIfNoEntry: false })?.isFile();
  const docsOnly = files.length > 0 && files.every(file => prose(file) && ordinary(file) !== false)
    && names('ls-files', '--unmerged', '-z').length === 0;
  return { docsOnly, added: added.filter(file => prose(file) && ordinary(file)), base: process.env.GITHUB_ACTIONS === 'true' ? base : undefined };
}

export function verify({ root, isDoc, docs, full }) {
  if (!docs?.length || !full?.length) throw new Error('Define both documentation and full verification steps.');
  let change;
  try {
    change = scope(root, isDoc);
  } catch {
    // An ambiguous comparison must never skip the build.
    change = { docsOnly: false };
  }
  const whitespace = (...refs) => ({
    name: 'Whitespace', command: 'git', args: ['diff', '--check', ...refs, '--'],
  });
  const steps = [whitespace(), whitespace('--cached')];
  if (change.base) steps.push(whitespace(change.base, 'HEAD'));
  for (const file of change.added ?? []) {
    steps.push({ name: 'New document whitespace', command: 'git',
      args: ['diff', '--no-index', '--check', '--', '/dev/null', file], newDoc: true });
  }
  steps.push(...docs);
  if (!change.docsOnly) steps.push(...full);
  const result = runVerification({
    steps,
    execute({ command, args, newDoc }, { timeoutMs }) {
      const run = spawnSync(command, args, {
        cwd: root, encoding: 'utf8', timeout: timeoutMs, maxBuffer: 50 * 1024 * 1024, shell: false,
      });
      // --no-index also signals a normal difference from the empty file.
      if (newDoc && run.status === 1 && !run.stderr && !run.stdout) return { status: 0 };
      if (newDoc && run.status !== 0) return { ...run, status: 1 };
      return run;
    },
  });
  process.exitCode = result.status;
}
