import { execFileSync } from 'node:child_process';
import { sep, join } from 'node:path';
import { readdirSync, mkdtempSync, renameSync, rmdirSync } from 'node:fs';

function build(locale) {
  execFileSync(process.execPath, ['node_modules/next/dist/bin/next', 'build'], {
    stdio: 'inherit',
    env: { ...process.env, PAGES_LOCALE: locale },
  });
}

build('bn');
const temp = mkdtempSync('.next-pages-');
renameSync('out', temp + '/bn');
build('en');
renameSync(temp + '/bn', 'out/bn');
rmdirSync(temp);

// On Windows Next can emit nested segment files while the router requests dotted names.
for (const file of readdirSync('out', { recursive: true })) {
  if (!file.endsWith('.txt')) continue;
  const parts = file.split(sep);
  const segment = parts.findIndex((part) => part.startsWith('__next.'));
  if (segment < 0 || segment === parts.length - 1) continue;
  renameSync(join('out', file), join('out', ...parts.slice(0, segment), parts.slice(segment).join('.')));
}
