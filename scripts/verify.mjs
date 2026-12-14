import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { verify } from '../verification/gate.mjs';

const root = resolve(import.meta.dirname, '..');
const node = (name, ...args) => ({ name, command: process.execPath, args });
const sources = ['scripts', 'safety', 'verification', 'tests', 'skills'].flatMap(dir =>
  readdirSync(resolve(root, dir), { recursive: true }).filter(file => file.endsWith('.mjs')).map(file => dir + '/' + file)
);

verify({
  root,
  isDoc: file => file === 'README.md' || file.startsWith('research/'),
  docs: [node('Documentation', 'verification/check-docs.mjs')],
  full: [
    ...sources.map(file => node('Syntax ' + file, '--check', file)),
    node('Tests', '--test', ...sources.filter(file => file.endsWith('.test.mjs'))),
    { name: 'Gitleaks full-history scan', command: 'gitleaks', args: ['git', '--redact', '-v'] },
    { name: 'GitHub Actions security', command: 'zizmor', args: ['.'] },
  ],
});
