#!/usr/bin/env node
/* ============================================================
   Little Lab · buat app baru dari template
   Hanya menyalin templates/app/ dan menambah entri apps.json.
   Tidak menyentuh index.html, hub.js, sw.js, atau file bersama lain.
   ============================================================ */
'use strict';

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const REGISTRY_PATH = path.join(ROOT, 'apps.json');
const TEMPLATE_DIR = path.join(ROOT, 'templates', 'app');
const RESERVED = new Set(['audio', 'docs', 'scripts', 'templates', 'node_modules']);

const args = process.argv.slice(2);
const options = {
  slug: '',
  id: '',
  en: '',
  category: '',
  metaId: '',
  metaEn: '',
  noHub: false,
  dryRun: false,
  help: false,
};

for (let i = 0; i < args.length; i += 1) {
  const arg = args[i];
  if (arg === '--no-hub') options.noHub = true;
  else if (arg === '--dry-run') options.dryRun = true;
  else if (arg === '--help' || arg === '-h') options.help = true;
  else if (arg === '--slug') options.slug = args[++i] || '';
  else if (arg === '--id') options.id = args[++i] || '';
  else if (arg === '--en') options.en = args[++i] || '';
  else if (arg === '--category') options.category = args[++i] || '';
  else if (arg === '--meta-id') options.metaId = args[++i] || '';
  else if (arg === '--meta-en') options.metaEn = args[++i] || '';
  else {
    console.error(`Argumen tidak dikenal: ${arg}`);
    process.exit(1);
  }
}

if (options.help) {
  console.log(`Little Lab · new app

  node scripts/new-app.mjs --slug nama-app --id "Nama Indonesia" --en "English Name" --category science

Opsi:
  --slug <slug>        folder & URL, huruf kecil dan tanda hubung
  --id <judul>         judul bahasa Indonesia
  --en <judul>         judul bahasa Inggris
  --category <id>      science | learn | play (dari apps.json)
  --meta-id <teks>     meta deskripsi ID (opsional)
  --meta-en <teks>     meta deskripsi EN (opsional)
  --no-hub             app tidak tampil sebagai kartu hub (mis. halaman menu)
  --dry-run            tampilkan rencana tanpa menulis file
  --help               bantuan ini

Generator tidak mengubah index.html, hub.js, sw.js, atau sitemap.xml.
Setelah membuat app, lengkapi integrasi di file-file tersebut lalu jalankan doctor.`);
  process.exit(0);
}

function fail(message) {
  console.error(`Gagal: ${message}`);
  process.exit(1);
}

if (!options.slug || !options.id || !options.en || !options.category) {
  fail('--slug, --id, --en, dan --category wajib diisi. Lihat --help.');
}
if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(options.slug)) {
  fail('slug hanya boleh huruf kecil, angka, dan tanda hubung.');
}
if (RESERVED.has(options.slug)) {
  fail(`slug "${options.slug}" dicadangkan.`);
}
if (!fs.existsSync(REGISTRY_PATH)) fail('apps.json tidak ditemukan.');
if (!fs.existsSync(TEMPLATE_DIR)) fail('templates/app/ tidak ditemukan.');

let registry;
try {
  registry = JSON.parse(fs.readFileSync(REGISTRY_PATH, 'utf8'));
} catch (error) {
  fail(`apps.json tidak valid: ${error.message}`);
}
if (!registry || !Array.isArray(registry.apps) || !registry.categories) {
  fail('apps.json tidak punya apps/categories yang valid.');
}
if (!registry.categories[options.category]) {
  fail(`kategori "${options.category}" tidak ada. Pilihan: ${Object.keys(registry.categories).join(', ')}`);
}
if (registry.apps.some((app) => app.slug === options.slug)) {
  fail(`slug "${options.slug}" sudah ada di apps.json.`);
}
const targetDir = path.join(ROOT, options.slug);
if (fs.existsSync(targetDir)) {
  fail(`folder ${options.slug}/ sudah ada.`);
}

function camelCase(slug) {
  return slug.replace(/-([a-z0-9])/g, (_, char) => char.toUpperCase());
}

function uniqueKey(base, used) {
  if (!used.has(base)) return base;
  let index = 2;
  while (used.has(`${base}${index}`)) index += 1;
  return `${base}${index}`;
}

const usedTitleKeys = new Set(registry.apps.map((app) => app.titleKey).filter(Boolean));
const usedMetaKeys = new Set(registry.apps.map((app) => app.metaKey).filter(Boolean));
const titleKey = uniqueKey(`${camelCase(options.slug)}Title`, usedTitleKeys);
const metaKey = uniqueKey(`${camelCase(options.slug)}Meta`, usedMetaKeys);
const metaId = options.metaId || `${options.id} · kegiatan belajar dan bermain untuk balita.`;
const metaEn = options.metaEn || `${options.en} · a little learning and play activity for toddlers.`;

const entry = {
  slug: options.slug,
  kind: 'local',
  status: 'live',
  category: options.category,
  hub: !options.noHub,
  ...(options.noHub ? {} : { cardClass: options.slug, wide: false }),
  titleKey,
  metaKey,
  title: { id: options.id, en: options.en },
  meta: { id: metaId, en: metaEn },
  path: `/${options.slug}/`,
  sw: true,
  sitemap: true,
};

/* Tempatkan app hub baru sebelum app eksternal pertama supaya urutan registry
   tetap sejajar dengan urutan kartu hub. App non-hub diletakkan sebelum cetak. */
let insertAt = -1;
if (!options.noHub) {
  insertAt = registry.apps.findIndex((app) => app.kind === 'external');
}
if (insertAt < 0) insertAt = registry.apps.findIndex((app) => app.slug === 'cetak');
if (insertAt < 0) insertAt = registry.apps.length;

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeJsSingle(value) {
  return String(value)
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'")
    .replace(/\r/g, '\\r')
    .replace(/\n/g, '\\n');
}

function fill(text, escape) {
  const values = {
    SLUG: options.slug,
    TITLE_ID: options.id,
    TITLE_EN: options.en,
    META_ID: metaId,
    META_EN: metaEn,
  };
  return text.replace(/{{([A-Z_]+)}}/g, (match, key) => {
    if (!(key in values)) return match;
    return key === 'SLUG' ? values[key] : escape(values[key]);
  });
}

function copyDir(source, destination) {
  fs.mkdirSync(destination, { recursive: true });
  for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
    const from = path.join(source, entry.name);
    const to = path.join(destination, entry.name);
    if (entry.isDirectory()) copyDir(from, to);
    else fs.copyFileSync(from, to);
  }
}

const filesToFill = new Set(['index.html', 'app.js', 'README.md', 'style.css', 'icon.svg']);

if (options.dryRun) {
  console.log('Dry run: tidak ada file yang ditulis.');
  console.log(`Folder yang akan dibuat: ${options.slug}/`);
  console.log(`Registry: ${options.slug} (${titleKey}, ${metaKey}) kategori ${options.category}`);
  console.log(`Posisi registry: sebelum ${registry.apps[insertAt]?.slug || 'akhir daftar'}`);
  process.exit(0);
}

try {
  copyDir(TEMPLATE_DIR, targetDir);
  for (const name of filesToFill) {
    const file = path.join(targetDir, name);
    if (!fs.existsSync(file)) continue;
    const raw = fs.readFileSync(file, 'utf8');
    let filled = raw;
    if (name === 'app.js') filled = fill(raw, escapeJsSingle);
    else if (name === 'README.md') filled = fill(raw, (value) => String(value));
    else filled = fill(raw, escapeHtml);
    fs.writeFileSync(file, filled);
  }

  registry.apps.splice(insertAt, 0, entry);
  fs.writeFileSync(REGISTRY_PATH, `${JSON.stringify(registry, null, 2)}\n`);
} catch (error) {
  fail(`tidak bisa membuat app: ${error.message}`);
}

console.log(`Dibuat: ${options.slug}/`);
console.log(`Registry: ${options.slug} (${titleKey}, ${metaKey}) kategori ${options.category}`);
console.log('');
console.log('Berikutnya — lengkapi integrasi (file bersama tidak disentuh generator):');
if (!options.noHub) {
  console.log(`1. index.html: tambahkan kartu hub dengan href="/${options.slug}/" dan data-cat="${options.category}".`);
  console.log(`2. hub.js: tambahkan kunci ${titleKey} dan ${metaKey} di TEXT.id dan TEXT.en.`);
  console.log('   Kartu memakai data-speak-key sama dengan titleKey.');
} else {
  console.log(`1. Tambahkan tautan ke /${options.slug}/ di menu/footer jika perlu.`);
  console.log(`2. hub.js: tambahkan kunci ${titleKey} dan ${metaKey} bila teksnya dipakai.`);
}
console.log(`3. sw.js: tambahkan '${options.slug}' ke APP_DIRS.`);
console.log(`4. sitemap.xml: tambahkan https://littlelab.my.id/${options.slug}/.`);
console.log(`5. Cloudflare: folder app /${options.slug}/ memakai clean URL otomatis; tidak perlu menambah redirect di _redirects.`);
console.log('6. Ganti ikon generik di icon.svg dan apple-touch-icon.png (180×180 RGB).');
console.log('7. Ganti teks/kegiatan contoh di app.js dan README.md.');
console.log('8. Jalankan: node scripts/doctor.mjs');
console.log('');
console.log('Cuplikan hub.js:');
console.log(`id: ${titleKey}: '${options.id}', ${metaKey}: '${metaId}'`);
console.log(`en: ${titleKey}: '${options.en}', ${metaKey}: '${metaEn}'`);
