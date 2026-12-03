import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const root = process.cwd();
const out = path.join(root, 'dist');

execFileSync(process.execPath, [path.join(root, 'check-project-script.mjs')], { stdio: 'inherit' });

const PARENTS_ALLOWLIST = [
  '_headers',
  'apple-touch-icon.png',
  'cms-config.js',
  'dar-ihsan-glass.css',
  'de-core.js',
  'fr-names.js',
  'icon-192.png',
  'icon-512.png',
  'icon-maskable-512.png',
  'icons.css',
  'icons.js',
  'index.html',
  'logo-sq.png',
  'logo.png',
  'navback.js',
  'parent-modern.css',
  'parent.html',
  'parent.js',
  'parent.webmanifest',
  'pdf-writer.js',
  'portal.css',
  'pwa.css',
  'pwa.js',
  'qr-gen.js',
  'sw.js',
  'username.js'
];

const FORBIDDEN_ADMIN_FILES = new Set([
  'manage.html',
  'manage.js',
  'manage-theme.css',
  'mobile-admin.css',
  'manage.webmanifest',
  'card.js',
  'centers.js',
  'curriculum.js',
  'zip-builder.js',
  'qr-encoder.js'
]);

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

let copied = 0;
for (const rel of PARENTS_ALLOWLIST) {
  if (FORBIDDEN_ADMIN_FILES.has(rel)) {
    throw new Error(`Forbidden Admin file in Parents allowlist: ${rel}`);
  }
  const src = path.join(root, rel);
  if (!fs.existsSync(src)) {
    throw new Error(`Missing required Parents build file: ${rel}`);
  }
  const dst = path.join(out, rel);
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.copyFileSync(src, dst);
  copied++;
}

console.log(`Parents production build completed at ${out} (${copied} verified files).`);
