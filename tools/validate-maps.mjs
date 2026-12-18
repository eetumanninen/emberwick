// Checks every room in src/data/rooms.js: row widths, row counts, and that every
// opening on a room's edge lines up with an opening in the neighbouring room.
// Usage: node tools/validate-maps.mjs
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext('const TS=16,CW=30,CH=17;\n' + readFileSync(join(root, 'src/data/rooms.js'), 'utf8'), ctx);
const rooms = ctx.window.__ROOMS, cells = ctx.window.__cellMap;
const CW = 30, CH = 17, problems = [];

for (const r of rooms) {
  if (r.map.length !== r.H) problems.push(`${r.id}: ${r.map.length} rows, expected ${r.H}`);
  r.map.forEach((row, i) => { if (row.length !== r.W) problems.push(`${r.id}: row ${i} is ${row.length} wide, expected ${r.W}`); });
  const check = (x, y, dx, dy, what) => {
    const wx = r.cx * CW + x + dx, wy = r.cy * CH + y + dy;
    const n = cells[Math.floor(wx / CW) + ',' + Math.floor(wy / CH)];
    if (!n) return problems.push(`${r.id}: ${what} opening leads nowhere`);
    const c = n.map[wy - n.cy * CH][wx - n.cx * CW];
    if (c === '#') problems.push(`${r.id} -> ${n.id}: ${what} opening is walled off on the other side`);
  };
  for (let y = 0; y < r.H; y++) for (const [x, d] of [[0, -1], [r.W - 1, 1]]) if (r.map[y][x] !== '#') check(x, y, d, 0, `side (row ${y})`);
  for (let x = 0; x < r.W; x++) for (const [y, d] of [[0, -1], [r.H - 1, 1]]) if (r.map[y][x] !== '#') check(x, y, 0, d, `vertical (col ${x})`);
}
console.log(problems.length ? problems.join('\n') : `All ${rooms.length} rooms OK`);
process.exit(problems.length ? 1 : 0);
