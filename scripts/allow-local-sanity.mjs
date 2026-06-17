import { spawnSync } from 'node:child_process';
import { getSanityProjectId, loadLocalEnv } from './env.mjs';

loadLocalEnv();

const projectId = getSanityProjectId();

if (!projectId || projectId === 'abc123') {
  console.error('Set a real SANITY_STUDIO_PROJECT_ID in .env.local before allowing local hosts.');
  process.exit(1);
}

const origins = [
  'http://127.0.0.1:3333',
  'http://localhost:3333',
  'http://localhost:4200',
  'http://127.0.0.1:4200',
];

for (const origin of origins) {
  const command =
    process.platform === 'win32'
      ? `npx.cmd sanity cors add ${origin} --project-id ${projectId} --credentials`
      : `npx sanity cors add ${origin} --project-id ${projectId} --credentials`;
  const result = spawnSync(command, {
    encoding: 'utf8',
    env: process.env,
    shell: true,
    stdio: 'pipe',
  });

  if (result.status && result.status !== 0) {
    const output = `${result.stdout || ''}${result.stderr || ''}`;

    if (output.includes('Duplicate origin already exists')) {
      console.log(`Already allowed: ${origin}`);
      continue;
    }

    process.stdout.write(result.stdout || '');
    process.stderr.write(result.stderr || '');
    process.exit(result.status);
  }

  process.stdout.write(result.stdout || '');
  process.stderr.write(result.stderr || '');
}
