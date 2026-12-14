import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

export function isolatedGit(t) {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'git fixture-'));
  t.after(() => fs.rmSync(temp, { recursive: true, force: true }));
  const cwd = path.join(temp, 'project');
  fs.mkdirSync(cwd);
  // Git for Windows rejects Node's null device as a configuration path.
  const config = path.join(temp, 'global.gitconfig');
  fs.writeFileSync(config, '');
  const env = { ...process.env, GIT_CONFIG_GLOBAL: config, GIT_CONFIG_NOSYSTEM: '1' };
  for (const name of ['GIT_DIR', 'GIT_WORK_TREE', 'GIT_INDEX_FILE']) delete env[name];
  return { cwd, env };
}
