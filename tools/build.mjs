// Bundles index.html + css + src/*.js into one self-contained file: dist/emberwick.html
// Usage: node tools/build.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
let html = readFileSync(join(root, 'index.html'), 'utf8');

const css = readFileSync(join(root, 'css/style.css'), 'utf8');
html = html.replace('<link rel="stylesheet" href="css/style.css">', `<style>\n${css}</style>`);

const srcs = [...html.matchAll(/<script src="([^"]+)"><\/script>\n?/g)].map(m => m[1]);
const code = srcs
  .map(p => `// ---- ${p} ----\n` + readFileSync(join(root, p), 'utf8').replace(/^'use strict';\n/m, ''))
  .join('\n');
html = html.replace(/(<script src="[^"]+"><\/script>\n?)+/, `<script>\n{\n'use strict';\n${code}\n}\n</script>\n`);

mkdirSync(join(root, 'dist'), { recursive: true });
writeFileSync(join(root, 'dist/emberwick.html'), html);
console.log(`Built dist/emberwick.html from ${srcs.length} source files (${(html.length / 1024).toFixed(1)} KB)`);
