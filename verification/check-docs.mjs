import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { posix as path } from 'node:path';

const listed = execFileSync('git', ['ls-files', '-z', '--cached', '--others', '--exclude-standard'], {
  encoding: 'utf8', maxBuffer: 16 * 1024 * 1024,
});
const files = new Set();
const targets = new Set(['.']);
function problem(message) {
  console.error(message);
  process.exitCode = 1;
}

function* destinations(line) {
  for (let i = 0; i < line.length; i++) {
    if (!line.startsWith('](', i)) continue;
    const start = i + 2;
    let depth = 1;
    for (i = start; i < line.length && !/\s/.test(line[i]); i++) {
      if (line[i] === '\\') { i++; continue; }
      if (line[i] === '(') depth++;
      if (line[i] === ')' && --depth === 0) {
        yield line.slice(start, i).replace(/\\([()])/g, '$1');
        break;
      }
    }
  }
}

// Use the spelling in Git even on case-insensitive filesystems. Never follow
// a replaced directory or Markdown symlink to read outside the checkout.
for (const name of listed.split('\0').filter(Boolean)) {
  const segments = name.split('/');
  let prefix = '.';
  for (const part of segments) {
    prefix = path.join(prefix, part);
    const stat = fs.lstatSync(prefix, { throwIfNoEntry: false });
    if (!stat) break;
    if (stat.isSymbolicLink()) {
      if (name.endsWith('.md')) problem('Linked Markdown path: ' + name);
      break;
    }
    targets.add(prefix);
    if (prefix === name && stat.isFile()) files.add(name);
  }
}
if (!files.has('AGENTS.md')) problem('Missing root AGENTS.md');
for (const file of files) {
  if (!file.endsWith('.md')) continue;
  const source = fs.readFileSync(file, 'utf8');
  if (path.basename(file) === 'AGENTS.md' && source.replace(/\r?\n$/, '').split('\n').length > 80) {
    problem(file + ' exceeds 80 lines. Move details behind a link.');
  }
  let fence = '';
  for (const line of source.split('\n')) {
    const marker = line.match(/^ {0,3}(`{3,}|~{3,})/)?.[1];
    if (marker) {
      if (!fence) fence = marker;
      else if (marker.startsWith(fence)) fence = '';
      continue;
    }
    if (fence) continue;
    const prose = line.replace(/`[^`]*`/g, '');
    for (const destination of destinations(prose)) {
      const link = destination.split(/[?#]/)[0];
      if (!link || /^(https?:|mailto:)/i.test(link)) continue;
      let target;
      try { target = decodeURIComponent(link); }
      catch { problem(file + ' has invalid URL encoding'); continue; }
      const resolved = path.normalize(path.join(path.dirname(file), target)).replace(/\/$/, '');
      if (path.isAbsolute(target) || !targets.has(resolved)) problem(file + ' has a broken link to ' + link);
    }
  }
}
