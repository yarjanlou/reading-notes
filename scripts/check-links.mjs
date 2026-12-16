import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';

const files = new Set(
  readdirSync('content', { recursive: true }).filter((file) => file.endsWith('.md')),
);
for (const file of files) {
  const body = readFileSync(join('content', file), 'utf8');
  for (const [, href] of body.matchAll(/\]\((\.{1,2}\/[^)#\s]+\.md)(?:#[^)\s]*)?\)/g)) {
    if (!files.has(join(dirname(file), href))) {
      console.error(`Broken Markdown link in ${file} → ${href}`);
      process.exitCode = 1;
    }
  }
}
