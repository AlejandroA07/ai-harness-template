import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { verify } from '../verification/verify.mjs';

const root = resolve(import.meta.dirname, '..');
const node = (name, ...args) => ({ name, command: process.execPath, args });
const sources = ['scripts', 'safety', 'verification', 'tests', 'skills'].flatMap(dir =>
  readdirSync(resolve(root, dir), { recursive: true }).filter(file => file.endsWith('.mjs')).map(file => dir + '/' + file)
);
// Only this workflow runs both scanners as independent required jobs.
const separateScans = !process.argv.includes('--full') && process.env.GITHUB_ACTIONS === 'true'
  && process.env.GITHUB_WORKFLOW === 'Verify' && process.env.GITHUB_JOB === 'verify';
const scans = [
  {
    name: 'Gitleaks full-history scan', command: 'gitleaks', args: ['git', '--redact', '--no-color', '--no-banner', '-v'],
    // Gitleaks can return zero after a Git error without scanning history.
    failOnStderr: /\bERR\b|\b0 commits scanned\b/,
  },
  { name: 'GitHub Actions security', command: 'zizmor', args: ['.'] },
];

verify({
  root,
  isDoc: file => file === 'README.md' || file.startsWith('research/'),
  docs: [node('Documentation', 'verification/check-docs.mjs')],
  full: [
    ...sources.map(file => node('Syntax ' + file, '--check', file)),
    node('Tests', '--test', ...sources.filter(file => file.endsWith('.test.mjs'))),
    ...(separateScans ? [] : scans),
  ],
});
