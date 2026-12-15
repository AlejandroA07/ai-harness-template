import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

export function isolatedGit(t) {
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), 'git fixture-'));
  t.after(() => fs.rmSync(cwd, { recursive: true, force: true }));
  const env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_NOSYSTEM: '1' };
  for (const name of ['GIT_DIR', 'GIT_WORK_TREE', 'GIT_INDEX_FILE']) delete env[name];
  return { cwd, env };
}
