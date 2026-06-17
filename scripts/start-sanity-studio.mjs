import { spawn } from 'node:child_process';
import { loadLocalEnv } from './env.mjs';

loadLocalEnv();

const command =
  process.platform === 'win32'
    ? 'npx.cmd sanity dev --host 127.0.0.1 --port 3333'
    : 'npx sanity dev --host 127.0.0.1 --port 3333';
const child = spawn(command, {
  env: process.env,
  shell: true,
  stdio: 'inherit',
});

child.on('exit', (code) => {
  process.exit(code ?? 0);
});
