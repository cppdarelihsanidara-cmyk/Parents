import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const root = process.cwd();
const ignored = new Set(['node_modules', 'dist', '.git']);
const forbidden = new Set([
  'manage.html', 'manage.js', 'manage-theme.css', 'mobile-admin.css',
  'manage.webmanifest', 'card.js', 'centers.js', 'curriculum.js', 'zip-builder.js'
]);

function walk(dir) {
  const out = [];
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ignored.has(ent.name)) continue;
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out;
}

const files = walk(root);
for (const f of files) {
  const base = path.basename(f);
  if (forbidden.has(base)) {
    throw new Error(`Isolation violation: Admin-only file found in Parents project: ${base}`);
  }
}

const js = files.filter(f => f.endsWith('.js'));
for (const file of js) {
  execFileSync(process.execPath, ['--check', file], { stdio: 'inherit' });
}

if (!fs.existsSync(path.join(root, 'index.html')) || !fs.existsSync(path.join(root, 'parent.html'))) {
  throw new Error('Parents HTML entry points (index.html / parent.html) are missing');
}

console.log(`Parents syntax & isolation check passed: ${js.length} JS files; ${files.length} project files inspected.`);
