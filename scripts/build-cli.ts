import { readFileSync } from 'node:fs';
import { build } from 'esbuild';

const version = JSON.parse(readFileSync('package.json', 'utf8')).version as string;
const common = {
  bundle: true,
  platform: 'node' as const,
  format: 'esm' as const,
  target: 'node20',
  banner: { js: '#!/usr/bin/env node' },
  define: { __ARCHRAY_VERSION__: JSON.stringify(version) },
};
await Promise.all([
  build({ ...common, entryPoints: ['cli/src/main.ts'], outfile: 'cli/bin/archray.mjs' }),
  build({ ...common, entryPoints: ['cli/src/mcp/entry.ts'], outfile: 'cli/bin/archray-mcp.mjs' }),
]);
