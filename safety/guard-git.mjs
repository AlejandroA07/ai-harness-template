import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
import process from 'node:process';
import {
  evaluateHook,
  MAX_HOOK_INPUT_BYTES,
  OVERSIZED_HOOK_INPUT_REASON,
  parseHookInput,
} from './guard-policy.mjs';

function deny(reason) {
  process.stdout.write(`${JSON.stringify({
    hookSpecificOutput: {
      hookEventName: 'PreToolUse',
      permissionDecision: 'deny',
      permissionDecisionReason: reason,
    },
  })}\n`);
}

let rawInput = '';
try {
  const chunks = [];
  let bytes = 0;
  for await (const chunk of process.stdin) {
    const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    bytes += buffer.length;
    if (bytes > MAX_HOOK_INPUT_BYTES) {
      deny(OVERSIZED_HOOK_INPUT_REASON);
      process.exit(0);
    }
    chunks.push(buffer);
  }
  rawInput = Buffer.concat(chunks).toString('utf8');
} catch {
  deny('The safety hook could not parse the tool request, so the operation is denied.');
  process.exit(0);
}
const parsed = parseHookInput(rawInput);
if (parsed.reason) {
  deny(parsed.reason);
  process.exit(0);
}
function readBranches() {
  const { cwd = process.cwd(), tool_input, arguments: args } = parsed.input;
  const request = tool_input ?? args;
  try {
    const refs = execFileSync('git', ['rev-parse', '--symbolic-full-name', 'HEAD', 'refs/remotes/origin/HEAD'], {
      cwd: resolve(cwd, request.workdir ?? request.cwd ?? '.'),
      encoding: 'utf8',
      maxBuffer: 64 * 1024,
      stdio: ['ignore', 'pipe', 'ignore'],
      timeout: 2000,
    }).trim().split('\n');
    if (refs.length === 2 && refs[0].startsWith('refs/heads/') && refs[1].startsWith('refs/remotes/origin/')) {
      return { current: refs[0].slice('refs/heads/'.length), defaultBranch: refs[1].slice('refs/remotes/origin/'.length) };
    }
  } catch {
    // Unknown or detached branches cannot authorize a push.
  }
  return {};
}

const reason = evaluateHook(parsed.input, readBranches);
if (reason) deny(reason);
