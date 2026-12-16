import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

// Each project explicitly identifies its human documentation. A file extension
// alone cannot distinguish prose from a prompt, fixture or application input.
function scope(root, isDoc) {
  function names(...args) {
    const bytes = execFileSync('git', args, { cwd: root, stdio: ['ignore', 'pipe', 'pipe'] });
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes).split('\0').filter(Boolean);
  }
  const diff = (...refs) => names('diff', '--name-only', '--no-renames', '-z', ...refs, '--');
  const added = names('ls-files', '--others', '--exclude-standard', '-z');
  const files = [...diff('--cached'), ...diff(), ...added];
  const ci = process.env.GITHUB_ACTIONS === 'true';
  const base = ci ? process.env.VERIFY_BASE : undefined;
  if (ci) {
    if (process.env.GITHUB_EVENT_NAME !== 'pull_request' || !/^[0-9a-f]{40}$/.test(base)) {
      return { docsOnly: false };
    }
    files.push(...diff(base, 'HEAD'));
  }
  const prose = file => file.endsWith('.md') && isDoc(file);
  const ordinary = file => fs.lstatSync(path.join(root, file), { throwIfNoEntry: false })?.isFile();
  const docsOnly = files.length > 0 && files.every(file => prose(file) && ordinary(file) !== false)
    && names('ls-files', '--unmerged', '-z').length === 0;
  return { docsOnly, base, clean: !ci && !files.length, added: added.filter(file => prose(file) && ordinary(file)) };
}

function git(root, ...args) {
  return execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
}

function cleanCommit(root) {
  try {
    if (!git(root, 'status', '--porcelain', '-z', '--ignore-submodules=none', '--untracked-files=normal')) {
      return git(root, 'rev-parse', '--verify', 'HEAD');
    }
  } catch {
    // Unknown state cannot authorize a push.
  }
  throw new Error('--full requires a clean checkout of the final commit. Preserve unrelated work.');
}

function plan({ root, isDoc, docs, full }, force) {
  const head = force ? cleanCommit(root) : undefined;
  let change;
  try {
    change = force && process.env.GITHUB_ACTIONS !== 'true' ? { clean: true } : scope(root, isDoc);
  } catch {
    // An ambiguous comparison must never skip the build.
    change = { docsOnly: false };
  }
  const whitespace = (...refs) => ({
    name: 'Whitespace', command: 'git', args: ['diff', '--check', ...refs, '--'],
  });
  const steps = change.clean ? [] : [whitespace(), whitespace('--cached')];
  if (change.base) steps.push(whitespace(change.base, 'HEAD'));
  else if (force || change.clean) {
    const tip = head ?? 'HEAD';
    const origin = git(root, 'for-each-ref', '--format=%(objectname)', 'refs/remotes/origin/HEAD');
    // A new repository without a recorded default starts from the empty tree.
    steps.push(origin ? whitespace('--merge-base', origin, tip)
      : whitespace(git(root, 'hash-object', '-t', 'tree', '--stdin'), tip));
  }
  for (const file of change.added ?? []) {
    steps.push({ name: 'New document whitespace', command: 'git',
      args: ['diff', '--no-index', '--check', '--', '/dev/null', file], newDoc: true });
  }
  steps.push(...docs);
  if (force || !change.docsOnly) steps.push(...full);
  if (force) steps.push({
    name: 'Final commit',
    check() {
      if (cleanCommit(root) !== head) throw new Error('Commit changed during verification. Recheck before pushing.');
      return { status: 0 };
    },
  });
  return steps;
}

function execute(root, { command, args, newDoc, failOnStderr, check }, { timeoutMs }) {
  if (check) return check();
  const run = spawnSync(command, args, {
    cwd: root, encoding: 'utf8', timeout: timeoutMs, maxBuffer: 50 * 1024 * 1024, shell: false,
  });
  if (run.status === 0 && failOnStderr?.test(run.stderr)) return { ...run, status: 1 };
  // --no-index also signals a normal difference from the empty file.
  if (newDoc && run.status === 1 && !run.stderr && !run.stdout) return { status: 0 };
  if (newDoc && run.status !== 0) return { ...run, status: 1 };
  return run;
}

export function verify(config) {
  if (!config.docs?.length || !config.full?.length) throw new Error('Define both documentation and full verification steps.');
  const args = process.argv.slice(2);
  if (new Set(args).size !== args.length || args.some(arg => !['--verbose', '--full'].includes(arg))) {
    console.error('Usage: node scripts/verify.mjs [--full] [--verbose]');
    process.exitCode = 2;
    return;
  }
  try {
    const steps = plan(config, args.includes('--full'));
    process.exitCode = runVerification({
      steps, verbose: args.includes('--verbose'),
      execute: (step, options) => execute(config.root, step, options),
    }).status;
  } catch (error) {
    console.error('Verification failed. ' + cleanLine(error.message));
    process.exitCode = 1;
  }
}

const control = /[\u0000-\u001f\u007f]+/g;
const ansi = /\u001b\[[0-?]*[ -/]*[@-~]/g;

function cleanLine(value, limit = 500) {
  return String(value).replace(ansi, '').replace(control, ' ').trim().slice(0, limit);
}

function text(value) {
  if (typeof value === 'string') return value;
  if (Buffer.isBuffer(value)) return value.toString('utf8');
  return '';
}

function warningLines(label, output) {
  const found = [];
  let skipped = 0;
  for (const line of output.split(/\r?\n/)) {
    const plain = line.replace(ansi, '');
    // Node's spec and TAP reporters print test names that can mention warnings.
    if (/^\s*(?:✔ .+ \([\d.]+ms\)\s*$|# Subtest: |ok \d+ - )/.test(plain)) continue;
    const warnings = plain.replace(/\b0\s+warnings?\b|\bwarnings\s*[:=]\s*0\b/gi, '');
    if (/\bwarn(?:ings?)?\b/i.test(warnings)) found.push(label + ': ' + cleanLine(plain));
    for (const match of plain.matchAll(/\bskipped(?:\s*[:=]\s*|\s+)(\d+)\b|\b(\d+)\s+(?:tests?\s+)?skipped\b/gi)) {
      skipped = Math.max(skipped, Number(match[1] ?? match[2]));
    }
  }
  if (skipped) found.push(label + ': ' + skipped + (skipped === 1 ? ' check skipped.' : ' checks skipped.'));
  return found;
}

function diagnostic(output, error) {
  if (error) return cleanLine(error.message || error);
  const lines = output.split(/\r?\n/).map((line) => cleanLine(line)).filter(Boolean);
  if (!lines.length) return 'The command failed without diagnostic output.';
  const marker = lines.findIndex((line) => /^(?:✖|×|not ok\b|[A-Za-z]*Error(?:\b|:)|npm err!\b|fail(?:ed)?(?:\b|:))/i.test(line));
  const excerpt = marker >= 0 ? lines.slice(marker, marker + 12) : lines.slice(-12);
  const joined = excerpt.join('\n');
  return joined.length <= 4000 ? joined : `${joined.slice(0, 3997)}...`;
}

function write(stream, value) {
  stream.write(value.endsWith('\n') ? value : `${value}\n`);
}

function failureLog(records, temporaryRoot) {
  const directory = fs.mkdtempSync(path.join(temporaryRoot, 'ai-harness-verification-'));
  const file = path.join(directory, 'verification.log');
  const body = records.map(({ label, stdout, stderr, error }) => [
    `==> ${label}`,
    stdout,
    stderr,
    error ? `Runner error: ${error.message || error}` : '',
  ].filter(Boolean).join('\n')).join('\n\n');
  fs.writeFileSync(file, `${body}\n`, { encoding: 'utf8', mode: 0o600 });
  return file;
}

export function runVerification({
  steps,
  execute,
  verbose = false,
  stdout = process.stdout,
  stderr = process.stderr,
  temporaryRoot = os.tmpdir(),
  timeoutMs = 10 * 60 * 1000,
}) {
  if (!Array.isArray(steps) || typeof execute !== 'function') throw new TypeError('Verification requires steps and an executor.');

  const records = [];
  const warnings = [];
  for (const step of steps) {
    const label = cleanLine(step?.name, 120) || 'Unnamed verification stage';
    let result;
    try {
      result = execute(step, { timeoutMs });
    } catch (error) {
      result = { status: 1, error };
    }
    const stdoutText = text(result?.stdout);
    const stderrText = text(result?.stderr);
    const combined = [stdoutText, stderrText].filter(Boolean).join('\n');
    records.push({ label, stdout: stdoutText, stderr: stderrText, error: result?.error });

    if (verbose) {
      write(stdout, `\n==> ${label}`);
      if (stdoutText) stdout.write(stdoutText.endsWith('\n') ? stdoutText : `${stdoutText}\n`);
      if (stderrText) stderr.write(stderrText.endsWith('\n') ? stderrText : `${stderrText}\n`);
    }

    if (result?.error || result?.status !== 0) {
      const logPath = failureLog(records, temporaryRoot);
      write(stderr, `FAIL: ${label}`);
      write(stderr, diagnostic(combined, result?.error));
      write(stderr, `Full log: ${logPath}`);
      return { status: result?.status || 1, warnings: [...new Set(warnings)], logPath };
    }
    warnings.push(...warningLines(label, combined));
  }

  const uniqueWarnings = [...new Set(warnings)];
  if (!uniqueWarnings.length) {
    write(stdout, 'PASS');
    return { status: 0, warnings: [], logPath: null };
  }
  write(stdout, 'PASS WITH WARNINGS');
  for (const warning of uniqueWarnings.slice(0, 10)) write(stdout, `- ${warning}`);
  if (uniqueWarnings.length > 10) write(stdout, `- ${uniqueWarnings.length - 10} additional warnings hidden; use --verbose to inspect them.`);
  return { status: 0, warnings: uniqueWarnings, logPath: null };
}
