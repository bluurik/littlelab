#!/usr/bin/env node
/* ============================================================
   Little Lab doctor
   Pemeriksa statis untuk registry app, hub, i18n, service worker,
   metadata, dan integrasi dasar. Tanpa dependency, tanpa build.

   Pemakaian:
     node scripts/doctor.mjs
     node scripts/doctor.mjs --json
     node scripts/doctor.mjs --strict   # warning juga dianggap gagal
     node scripts/doctor.mjs --help
   ============================================================ */
'use strict';

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const REGISTRY_PATH = path.join(ROOT, 'apps.json');
const REQUIRED_APP_FILES = [
  'index.html',
  'style.css',
  'app.js',
  'icon.svg',
  'apple-touch-icon.png',
];
const RESERVED_TOP_DIRS = new Set([
  'audio',
  'docs',
  'scripts',
  'templates',
  'node_modules',
]);

const args = new Set(process.argv.slice(2));
const JSON_OUTPUT = args.has('--json');
const STRICT = args.has('--strict');

const errors = [];
const warnings = [];
const info = [];

function rel(file) {
  return path.relative(ROOT, file).split(path.sep).join('/') || '.';
}

function addError(code, message, file) {
  errors.push({ code, message, file: file ? rel(file) : null });
}

function addWarning(code, message, file) {
  warnings.push({ code, message, file: file ? rel(file) : null });
}

function addInfo(message) {
  info.push(message);
}

function read(file) {
  return fs.readFileSync(file, 'utf8');
}

function exists(file) {
  return fs.existsSync(file);
}

function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

/* ---------------------------------------------------------- */
/* Registry                                                   */
/* ---------------------------------------------------------- */

let registry;
try {
  registry = JSON.parse(read(REGISTRY_PATH));
} catch (error) {
  addError('REGISTRY_PARSE', `apps.json tidak bisa dibaca: ${error.message}`, REGISTRY_PATH);
  finish();
}

function validateRegistry(data) {
  if (!isObject(data)) {
    addError('REGISTRY_SHAPE', 'apps.json harus berupa objek JSON.', REGISTRY_PATH);
    return;
  }
  if (data.schemaVersion !== 1) {
    addError('REGISTRY_VERSION', 'schemaVersion harus 1.', REGISTRY_PATH);
  }
  if (!isObject(data.site) || !isNonEmptyString(data.site.origin)) {
    addError('REGISTRY_SITE', 'site.origin wajib diisi.', REGISTRY_PATH);
  }
  if (!isObject(data.categories) || !Object.keys(data.categories).length) {
    addError('REGISTRY_CATEGORIES', 'categories wajib berisi minimal satu kategori.', REGISTRY_PATH);
  }
  if (!Array.isArray(data.apps) || !data.apps.length) {
    addError('REGISTRY_APPS', 'apps wajib berupa array dan tidak boleh kosong.', REGISTRY_PATH);
    return;
  }

  const slugs = new Set();
  const paths = new Set();
  const titleKeys = new Set();
  const metaKeys = new Set();

  for (const [index, app] of data.apps.entries()) {
    const label = `apps[${index}]`;
    if (!isObject(app)) {
      addError('APP_SHAPE', `${label} harus berupa objek.`, REGISTRY_PATH);
      continue;
    }
    if (!isNonEmptyString(app.slug) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(app.slug)) {
      addError('APP_SLUG', `${label}.slug tidak valid.`, REGISTRY_PATH);
    } else if (slugs.has(app.slug)) {
      addError('APP_SLUG_DUPLICATE', `slug "${app.slug}" dipakai lebih dari sekali.`, REGISTRY_PATH);
    } else {
      slugs.add(app.slug);
    }
    if (!['local', 'external'].includes(app.kind)) {
      addError('APP_KIND', `${label}.kind harus "local" atau "external".`, REGISTRY_PATH);
    }
    if (!isObject(data.categories) || !data.categories[app.category]) {
      addError('APP_CATEGORY', `${label}.category "${app.category}" tidak ada di categories.`, REGISTRY_PATH);
    }
    if (typeof app.hub !== 'boolean') {
      addError('APP_HUB', `${label}.hub harus boolean.`, REGISTRY_PATH);
    }
    if (!isNonEmptyString(app.titleKey) || !isNonEmptyString(app.metaKey)) {
      addError('APP_KEYS', `${label}.titleKey dan metaKey wajib diisi.`, REGISTRY_PATH);
    } else {
      if (titleKeys.has(app.titleKey)) {
        addError('APP_TITLE_KEY_DUPLICATE', `titleKey "${app.titleKey}" dipakai lebih dari sekali.`, REGISTRY_PATH);
      }
      if (metaKeys.has(app.metaKey)) {
        addError('APP_META_KEY_DUPLICATE', `metaKey "${app.metaKey}" dipakai lebih dari sekali.`, REGISTRY_PATH);
      }
      titleKeys.add(app.titleKey);
      metaKeys.add(app.metaKey);
    }
    if (!isObject(app.title) || !isNonEmptyString(app.title.id) || !isNonEmptyString(app.title.en)) {
      addError('APP_TITLE', `${label}.title wajib berisi id dan en.`, REGISTRY_PATH);
    }
    if (!isObject(app.meta) || !isNonEmptyString(app.meta.id) || !isNonEmptyString(app.meta.en)) {
      addError('APP_META', `${label}.meta wajib berisi id dan en.`, REGISTRY_PATH);
    }

    if (app.kind === 'local') {
      if (!isNonEmptyString(app.path) || !/^\/[a-z0-9-]+\/$/.test(app.path)) {
        addError('APP_PATH', `${label}.path lokal harus seperti "/slug/".`, REGISTRY_PATH);
      } else {
        if (paths.has(app.path)) {
          addError('APP_PATH_DUPLICATE', `path "${app.path}" dipakai lebih dari sekali.`, REGISTRY_PATH);
        }
        paths.add(app.path);
        if (app.path !== `/${app.slug}/`) {
          addWarning('APP_PATH_SLUG', `${label}.path tidak sama dengan /${app.slug}/.`, REGISTRY_PATH);
        }
      }
      if (app.sw !== true) {
        addWarning('APP_SW', `${label}.sw sebaiknya true agar app ikut cache offline.`, REGISTRY_PATH);
      }
    }

    if (app.kind === 'external') {
      if (!isNonEmptyString(app.url)) {
        addError('APP_URL', `${label}.url wajib diisi untuk app eksternal.`, REGISTRY_PATH);
      } else {
        try {
          const url = new URL(app.url);
          if (url.protocol !== 'https:') addError('APP_URL_HTTPS', `${label}.url harus https.`, REGISTRY_PATH);
        } catch {
          addError('APP_URL_INVALID', `${label}.url bukan URL yang valid.`, REGISTRY_PATH);
        }
      }
      if (app.sw === true) addWarning('APP_EXTERNAL_SW', `${label} eksternal tidak perlu sw:true.`, REGISTRY_PATH);
    }

    if (app.hub === true) {
      if (!isNonEmptyString(app.cardClass)) {
        addError('APP_CARD_CLASS', `${label}.cardClass wajib diisi untuk kartu hub.`, REGISTRY_PATH);
      }
      if (app.wide !== undefined && typeof app.wide !== 'boolean') {
        addError('APP_WIDE', `${label}.wide harus boolean.`, REGISTRY_PATH);
      }
    }
  }
}

validateRegistry(registry);

const siteOrigin = registry?.site?.origin?.replace(/\/$/, '') || '';
const categories = isObject(registry?.categories) ? registry.categories : {};
const apps = Array.isArray(registry?.apps) ? registry.apps : [];
const localApps = apps.filter((app) => app.kind === 'local');
const externalApps = apps.filter((app) => app.kind === 'external');
const hubApps = apps.filter((app) => app.hub === true);
const localDirs = new Set(localApps.map((app) => app.slug));
const localByPath = new Map(localApps.map((app) => [app.path, app]));
const externalByUrl = new Map(externalApps.map((app) => [app.url, app]));

/* ---------------------------------------------------------- */
/* Folder & file app lokal                                    */
/* ---------------------------------------------------------- */

const discoveredDirs = fs.readdirSync(ROOT, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .filter((entry) => !entry.name.startsWith('.'))
  .filter((entry) => !RESERVED_TOP_DIRS.has(entry.name))
  .map((entry) => entry.name)
  .filter((name) => exists(path.join(ROOT, name, 'index.html')));

for (const dir of discoveredDirs) {
  if (!localDirs.has(dir)) {
    addError('APP_UNREGISTERED', `Folder "${dir}/" punya index.html tetapi belum terdaftar di apps.json.`, path.join(ROOT, dir));
  }
}
for (const app of localApps) {
  if (!discoveredDirs.includes(app.slug)) {
    addError('APP_MISSING_DIR', `App "${app.slug}" terdaftar tetapi folder ${app.slug}/index.html tidak ditemukan.`, path.join(ROOT, app.slug));
  }
}

for (const app of localApps) {
  const dir = path.join(ROOT, app.slug);
  for (const file of REQUIRED_APP_FILES) {
    if (!exists(path.join(dir, file))) {
      addError('APP_REQUIRED_FILE', `${app.slug}/ wajib punya ${file}.`, path.join(dir, file));
    }
  }
  if (!exists(path.join(dir, 'README.md'))) {
    addWarning('APP_README', `${app.slug}/ belum punya README.md.`, path.join(dir, 'README.md'));
  }
}

/* ---------------------------------------------------------- */
/* Metadata halaman app lokal                                 */
/* ---------------------------------------------------------- */

function attr(source, name) {
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = source.match(new RegExp(`(?:^|\\s)${escaped}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'));
  return match ? (match[1] ?? match[2] ?? match[3]) : null;
}

function metaContent(html, key, value) {
  const tags = [...html.matchAll(/<meta\b[^>]*>/gi)].map((match) => match[0]);
  for (const tag of tags) {
    if (attr(tag, key) === value) return attr(tag, 'content');
  }
  return null;
}

function linkHref(html, relValue) {
  const tags = [...html.matchAll(/<link\b[^>]*>/gi)].map((match) => match[0]);
  for (const tag of tags) {
    const rels = (attr(tag, 'rel') || '').split(/\s+/);
    if (rels.includes(relValue)) return attr(tag, 'href');
  }
  return null;
}

function decodeEntities(text) {
  return text
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, num) => String.fromCodePoint(Number(num)))
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'");
}

function plainText(html) {
  return decodeEntities(
    html
      .replace(/<svg\b[\s\S]*?<\/svg>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
  ).replace(/\s+/g, ' ').trim();
}

function duplicateIds(html) {
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]).filter(Boolean);
  const seen = new Set();
  const duplicates = new Set();
  for (const id of ids) {
    if (seen.has(id)) duplicates.add(id);
    seen.add(id);
  }
  return [...duplicates];
}

for (const app of localApps) {
  const file = path.join(ROOT, app.slug, 'index.html');
  if (!exists(file)) continue;
  const html = read(file);
  const expectedUrl = `${siteOrigin}${app.path}`;

  const title = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.trim();
  if (!title) addError('META_TITLE', `${app.slug}/index.html belum punya <title>.`, file);

  const description = metaContent(html, 'name', 'description');
  if (!description) addError('META_DESCRIPTION', `${app.slug}/index.html belum punya meta description.`, file);

  const canonical = linkHref(html, 'canonical');
  if (!canonical) {
    addError('META_CANONICAL', `${app.slug}/index.html belum punya canonical.`, file);
  } else if (canonical !== expectedUrl) {
    addError('META_CANONICAL_URL', `${app.slug}/index.html canonical "${canonical}" seharusnya "${expectedUrl}".`, file);
  }

  for (const [label, key, value] of [
    ['og:title', 'property', 'og:title'],
    ['og:description', 'property', 'og:description'],
    ['og:url', 'property', 'og:url'],
  ]) {
    const content = metaContent(html, key, value);
    if (!content) {
      addError('META_OG', `${app.slug}/index.html belum punya ${label}.`, file);
    } else if (label === 'og:url' && content !== expectedUrl) {
      addError('META_OG_URL', `${app.slug}/index.html og:url "${content}" seharusnya "${expectedUrl}".`, file);
    }
  }

  if (!metaContent(html, 'property', 'og:image')) {
    addWarning('META_OG_IMAGE', `${app.slug}/index.html belum punya og:image.`, file);
  }
  if (!metaContent(html, 'name', 'twitter:card')) {
    addWarning('META_TWITTER', `${app.slug}/index.html belum punya twitter:card.`, file);
  }
  if (!metaContent(html, 'name', 'theme-color')) {
    addWarning('META_THEME_COLOR', `${app.slug}/index.html belum punya theme-color.`, file);
  }
  if (!linkHref(html, 'icon')) {
    addWarning('META_ICON', `${app.slug}/index.html belum punya favicon.`, file);
  }
  if (!linkHref(html, 'apple-touch-icon')) {
    addWarning('META_APPLE_ICON', `${app.slug}/index.html belum punya apple-touch-icon.`, file);
  }
  if (!html.match(/<html\b[^>]*\blang="(?:id|en)"/i)) {
    addWarning('META_HTML_LANG', `${app.slug}/index.html belum punya <html lang="id|en">.`, file);
  }
  if (!/href="\/"/.test(html)) {
    addWarning('APP_BACK_LINK', `${app.slug}/index.html belum punya tautan kembali ke "/".`, file);
  }

  const cssFile = path.join(ROOT, app.slug, 'style.css');
  if (exists(cssFile)) {
    const css = read(cssFile);
    if (!/prefers-reduced-motion/i.test(css)) {
      addWarning('A11Y_REDUCED_MOTION', `${app.slug}/style.css belum punya prefers-reduced-motion.`, cssFile);
    }
    if (!/(?:min-(?:width|height)\s*:\s*44px|44px|2\.75rem)/i.test(css)) {
      addWarning('A11Y_TARGET_SIZE', `${app.slug}/style.css belum menunjukkan target sentuh 44px.`, cssFile);
    }
  }

  const jsFile = path.join(ROOT, app.slug, 'app.js');
  if (exists(jsFile)) {
    const js = read(jsFile);
    if (!/littlelab\.lang/.test(js) && !/littlelab\.lang/.test(html)) {
      addWarning('I18N_STORAGE', `${app.slug}/ belum memakai littlelab.lang.`, jsFile);
    }
    if (!/littlelab\.theme/.test(js) && !/littlelab\.theme/.test(html)) {
      addWarning('THEME_STORAGE', `${app.slug}/ belum memakai littlelab.theme.`, jsFile);
    }
  }

  const duplicates = duplicateIds(html);
  if (duplicates.length) {
    addWarning('HTML_DUPLICATE_ID', `${app.slug}/index.html punya id ganda: ${duplicates.join(', ')}.`, file);
  }
}

/* ---------------------------------------------------------- */
/* Kartu hub                                                  */
/* ---------------------------------------------------------- */

const hubFile = path.join(ROOT, 'index.html');
const hubHtml = exists(hubFile) ? read(hubFile) : '';
const cards = [];

for (const match of hubHtml.matchAll(/<article\b([^>]*)>([\s\S]*?)<\/article>/gi)) {
  const articleAttrs = match[1];
  const articleClass = attr(articleAttrs, 'class') || '';
  if (!articleClass.split(/\s+/).includes('app-card')) continue;

  const inner = match[2];
  const linkTag = inner.match(/<a\b[^>]*\bclass="[^"]*\bapp\b[^"]*"[^>]*>/i)?.[0] || '';
  const href = attr(linkTag, 'href');
  const h2Match = inner.match(/<h2\b[^>]*>([\s\S]*?)<\/h2>/i);
  const h2Tag = h2Match?.[0] || '';
  const h2Inner = h2Match?.[1] || '';
  const titleKey = attr(h2Tag, 'data-i18n');
  const metaTag = inner.match(/<span\b[^>]*\bclass="[^"]*\bapp-meta\b[^"]*"[^>]*>/i)?.[0] || '';
  const metaKey = attr(metaTag, 'data-i18n');
  const speakTag = inner.match(/<button\b[^>]*\bclass="[^"]*\bcard-speak\b[^"]*"[^>]*>/i)?.[0] || '';
  const speakKey = attr(speakTag, 'data-speak-key');

  cards.push({
    href,
    category: attr(articleAttrs, 'data-cat'),
    classTokens: articleClass.split(/\s+/),
    titleKey,
    metaKey,
    speakKey,
    titleText: plainText(h2Inner),
    linkTag,
  });
}

function cardTarget(card) {
  if (!card.href) return null;
  try {
    const url = new URL(card.href, siteOrigin);
    if (url.origin === siteOrigin) return { type: 'local', key: url.pathname };
    return { type: 'external', key: url.href };
  } catch {
    return null;
  }
}

const cardByKey = new Map();
for (const card of cards) {
  const target = cardTarget(card);
  if (!target) {
    addError('HUB_HREF', `Kartu hub "${card.titleText || '(tanpa judul)'}" punya href tidak valid: ${card.href}.`, hubFile);
    continue;
  }
  const key = target.key;
  if (cardByKey.has(key)) {
    addError('HUB_DUPLICATE', `Kartu hub duplikat untuk ${key}.`, hubFile);
  } else {
    cardByKey.set(key, card);
  }
  if (!card.category || !categories[card.category]) {
    addError('HUB_CATEGORY', `Kartu ${key} punya data-cat "${card.category}" yang tidak dikenal.`, hubFile);
  }
}

for (const app of hubApps) {
  const expectedKey = app.kind === 'local' ? app.path : app.url;
  const card = cardByKey.get(expectedKey);
  if (!card) {
    addError('HUB_MISSING', `App "${app.slug}" terdaftar sebagai kartu hub, tetapi kartunya tidak ditemukan.`, hubFile);
    continue;
  }
  if (card.category !== app.category) {
    addError('HUB_CATEGORY_MISMATCH', `Kartu ${app.slug} memakai data-cat "${card.category}", registry "${app.category}".`, hubFile);
  }
  if (card.titleKey !== app.titleKey) {
    addError('HUB_TITLE_KEY', `Kartu ${app.slug} memakai titleKey "${card.titleKey}", registry "${app.titleKey}".`, hubFile);
  }
  if (card.metaKey !== app.metaKey) {
    addError('HUB_META_KEY', `Kartu ${app.slug} memakai metaKey "${card.metaKey}", registry "${app.metaKey}".`, hubFile);
  }
  if (card.speakKey !== app.titleKey) {
    addError('HUB_SPEAK_KEY', `Kartu ${app.slug} memakai speakKey "${card.speakKey}", seharusnya "${app.titleKey}".`, hubFile);
  }
  if (!card.classTokens.includes(app.cardClass)) {
    addWarning('HUB_CARD_CLASS', `Kartu ${app.slug} tidak memakai class "${app.cardClass}".`, hubFile);
  }
  if (app.wide === true && !card.classTokens.includes('wide')) {
    addWarning('HUB_WIDE', `Kartu ${app.slug} seharusnya memakai class "wide".`, hubFile);
  }
  if (app.wide !== true && card.classTokens.includes('wide')) {
    addWarning('HUB_WIDE_UNEXPECTED', `Kartu ${app.slug} memakai class "wide" padahal registry tidak.`, hubFile);
  }
  if (card.titleText && card.titleText !== app.title.id) {
    addWarning('HUB_FALLBACK_TEXT', `Teks fallback kartu ${app.slug} "${card.titleText}" berbeda dari registry "${app.title.id}".`, hubFile);
  }
  if (app.kind === 'external') {
    if (attr(card.linkTag, 'target') !== '_blank') {
      addWarning('HUB_EXTERNAL_TARGET', `Kartu eksternal ${app.slug} sebaiknya memakai target="_blank".`, hubFile);
    }
    if (!(attr(card.linkTag, 'rel') || '').split(/\s+/).includes('noopener')) {
      addWarning('HUB_EXTERNAL_REL', `Kartu eksternal ${app.slug} sebaiknya memakai rel="noopener".`, hubFile);
    }
  }
}

for (const [key, card] of cardByKey) {
  const known = key.startsWith('/')
    ? localByPath.has(key)
    : externalByUrl.has(key);
  if (!known) {
    addError('HUB_UNREGISTERED', `Kartu hub ${key} tidak ada di apps.json.`, hubFile);
  }
  if (card.titleText && !card.titleKey) {
    addWarning('HUB_TITLE_KEY_MISSING', `Kartu ${key} tidak punya data-i18n judul.`, hubFile);
  }
}

const registryHubOrder = hubApps.map((app) => app.kind === 'local' ? app.path : app.url);
const cardOrder = cards.map((card) => cardTarget(card)?.key).filter(Boolean);
if (registryHubOrder.join('\n') !== cardOrder.join('\n')) {
  addWarning('HUB_ORDER', 'Urutan kartu hub berbeda dari urutan app ber-hub di apps.json.', hubFile);
}

/* ---------------------------------------------------------- */
/* hub.js                                                     */
/* ---------------------------------------------------------- */

function balancedObject(source, marker) {
  const markerIndex = source.indexOf(marker);
  if (markerIndex < 0) return null;
  let start = source.indexOf('{', markerIndex + marker.length);
  if (start < 0) return null;
  let depth = 0;
  let inString = false;
  let quote = '';
  let escaped = false;
  let lineComment = false;
  let blockComment = false;

  for (let i = start; i < source.length; i += 1) {
    const char = source[i];
    const next = source[i + 1];
    if (lineComment) {
      if (char === '\n') lineComment = false;
      continue;
    }
    if (blockComment) {
      if (char === '*' && next === '/') {
        blockComment = false;
        i += 1;
      }
      continue;
    }
    if (inString) {
      if (escaped) {
        escaped = false;
        continue;
      }
      if (char === '\\') {
        escaped = true;
        continue;
      }
      if (char === quote) inString = false;
      continue;
    }
    if (char === '/' && next === '/') {
      lineComment = true;
      i += 1;
      continue;
    }
    if (char === '/' && next === '*') {
      blockComment = true;
      i += 1;
      continue;
    }
    if (char === "'" || char === '"' || char === '`') {
      inString = true;
      quote = char;
      continue;
    }
    if (char === '{') depth += 1;
    if (char === '}') {
      depth -= 1;
      if (depth === 0) return source.slice(start, i + 1);
    }
  }
  return null;
}

const hubJsFile = path.join(ROOT, 'hub.js');
if (!exists(hubJsFile)) {
  addError('HUB_JS_MISSING', 'hub.js tidak ditemukan.', hubJsFile);
} else {
  const hubJs = read(hubJsFile);
  const literal = balancedObject(hubJs, 'const TEXT =');
  if (!literal) {
    addError('HUB_JS_TEXT', 'Tidak bisa membaca objek TEXT di hub.js.', hubJsFile);
  } else {
    let text;
    try {
      text = vm.runInNewContext(`(${literal})`, Object.create(null), { timeout: 1000 });
    } catch (error) {
      addError('HUB_JS_PARSE', `Objek TEXT di hub.js tidak valid: ${error.message}`, hubJsFile);
    }
    if (text) {
      for (const lang of ['id', 'en']) {
        if (!isObject(text[lang])) {
          addError('HUB_JS_LANG', `TEXT.${lang} tidak ditemukan di hub.js.`, hubJsFile);
          continue;
        }
        for (const app of apps) {
          if (!app.titleKey || !app.metaKey) continue;
          for (const [kind, key] of [['title', app.titleKey], ['meta', app.metaKey]]) {
            if (!(key in text[lang])) {
              addError('HUB_JS_KEY_MISSING', `TEXT.${lang}.${key} tidak ada di hub.js.`, hubJsFile);
            } else if (text[lang][key] !== app[kind][lang]) {
              addError(
                'HUB_JS_VALUE',
                `TEXT.${lang}.${key} = "${text[lang][key]}", registry "${app[kind][lang]}".`,
                hubJsFile
              );
            }
          }
        }
        for (const [categoryId, category] of Object.entries(categories)) {
          const key = category.filterKey;
          if (!key) {
            addError('CATEGORY_FILTER_KEY', `Kategori "${categoryId}" belum punya filterKey.`, REGISTRY_PATH);
            continue;
          }
          if (!(key in text[lang])) {
            addError('HUB_JS_FILTER', `TEXT.${lang}.${key} tidak ada di hub.js.`, hubJsFile);
          } else if (text[lang][key] !== category[lang]) {
            addError('HUB_JS_FILTER_VALUE', `TEXT.${lang}.${key} = "${text[lang][key]}", registry "${category[lang]}".`, hubJsFile);
          }
        }
        if (!('filterAll' in text[lang])) {
          addWarning('HUB_JS_FILTER_ALL', `TEXT.${lang}.filterAll tidak ada di hub.js.`, hubJsFile);
        }
      }
    }
  }
}

/* ---------------------------------------------------------- */
/* Service worker                                             */
/* ---------------------------------------------------------- */

const swFile = path.join(ROOT, 'sw.js');
if (!exists(swFile)) {
  addError('SW_MISSING', 'sw.js tidak ditemukan.', swFile);
} else {
  const sw = read(swFile);
  const arrayMatch = sw.match(/const APP_DIRS\s*=\s*\[([\s\S]*?)\];/);
  if (!arrayMatch) {
    addError('SW_APP_DIRS', 'Tidak bisa membaca APP_DIRS di sw.js.', swFile);
  } else {
    const dirs = [...arrayMatch[1].matchAll(/['"]([^'"]+)['"]/g)].map((match) => match[1]);
    const unique = new Set();
    for (const dir of dirs) {
      if (unique.has(dir)) addError('SW_DUPLICATE', `APP_DIRS berisi "${dir}" lebih dari sekali.`, swFile);
      unique.add(dir);
      if (!localDirs.has(dir)) {
        addError('SW_UNKNOWN', `APP_DIRS berisi "${dir}" yang tidak terdaftar sebagai app lokal.`, swFile);
      }
    }
    for (const app of localApps.filter((item) => item.sw === true)) {
      if (!unique.has(app.slug)) {
        addError('SW_MISSING_APP', `App "${app.slug}" belum masuk APP_DIRS di sw.js.`, swFile);
      }
    }
  }
}

/* ---------------------------------------------------------- */
/* Sitemap, Cloudflare, clean URL                               */
/* ---------------------------------------------------------- */

const sitemapFile = path.join(ROOT, 'sitemap.xml');
if (!exists(sitemapFile)) {
  addWarning('SITEMAP_MISSING', 'sitemap.xml tidak ditemukan.', sitemapFile);
} else {
  const sitemap = read(sitemapFile);
  const locs = new Set([...sitemap.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map((match) => match[1]));
  for (const app of localApps.filter((item) => item.sitemap !== false)) {
    const url = `${siteOrigin}${app.path}`;
    if (!locs.has(url)) {
      addWarning('SITEMAP_APP_MISSING', `${url} belum ada di sitemap.xml.`, sitemapFile);
    }
  }
}

const headersFile = path.join(ROOT, '_headers');
if (!exists(headersFile)) {
  addWarning('CLOUDFLARE_HEADERS_MISSING', '_headers Cloudflare tidak ditemukan.', headersFile);
} else {
  const headers = read(headersFile);
  if (!/content-security-policy:/i.test(headers)) {
    addWarning('CLOUDFLARE_CSP_MISSING', '_headers belum memuat Content-Security-Policy.', headersFile);
  }
  for (const origin of ['https://static.cloudflareinsights.com', 'https://cloudflareinsights.com']) {
    if (!headers.includes(origin)) {
      addWarning('CLOUDFLARE_ANALYTICS_CSP', `CSP _headers belum mengizinkan ${origin} untuk Web Analytics Cloudflare.`, headersFile);
    }
  }
}

const redirectsFile = path.join(ROOT, '_redirects');
if (!exists(redirectsFile)) {
  addWarning('CLOUDFLARE_REDIRECTS_MISSING', '_redirects Cloudflare tidak ditemukan.', redirectsFile);
} else {
  const redirects = read(redirectsFile);
  for (const page of ['panduan', 'ketentuan', 'privasi', 'donasi']) {
    const pattern = new RegExp(`^/${page}\\.html\\s+/${page}\\s+301\\s*$`, 'm');
    if (!pattern.test(redirects)) {
      addWarning('CLOUDFLARE_PAGE_REDIRECT', `Redirect clean URL /${page}.html → /${page} belum ada di _redirects.`, redirectsFile);
    }
  }
}

const htmlFiles = [
  path.join(ROOT, 'index.html'),
  ...localApps.map((app) => path.join(ROOT, app.slug, 'index.html')),
].filter(exists);
for (const file of htmlFiles) {
  const html = read(file);
  if (/href\s*=\s*["'][^"']*\.html(?:[?#][^"']*)?["']/i.test(html)) {
    addError('CLEAN_URL', 'Masih ada tautan .html; gunakan URL bersih.', file);
  }
}

/* ---------------------------------------------------------- */
/* Output                                                     */
/* ---------------------------------------------------------- */

function finish() {
  const result = {
    ok: errors.length === 0 && (!STRICT || warnings.length === 0),
    errors,
    warnings,
    info,
    counts: {
      apps: apps.length,
      local: localApps.length,
      external: externalApps.length,
      hub: hubApps.length,
      cards: cards.length,
      sw: exists(path.join(ROOT, 'sw.js'))
        ? (read(path.join(ROOT, 'sw.js')).match(/const APP_DIRS\s*=\s*\[([\s\S]*?)\];/)?.[1].match(/['"]/g)?.length || 0) / 2
        : 0,
    },
  };

  if (JSON_OUTPUT) {
    console.log(JSON.stringify(result, null, 2));
  } else {
    console.log('Little Lab doctor');
    console.log(`Registry: ${result.counts.apps} app (${result.counts.local} lokal, ${result.counts.external} eksternal), ${result.counts.hub} kartu hub.`);
    console.log('');
    if (errors.length) {
      console.log(`ERROR (${errors.length})`);
      for (const item of errors) {
        console.log(`  [${item.code}] ${item.message}${item.file ? ` (${item.file})` : ''}`);
      }
      console.log('');
    }
    if (warnings.length) {
      console.log(`WARNING (${warnings.length})`);
      for (const item of warnings) {
        console.log(`  [${item.code}] ${item.message}${item.file ? ` (${item.file})` : ''}`);
      }
      console.log('');
    }
    if (!errors.length && !warnings.length) {
      console.log('Semua pemeriksaan inti lolos.');
    } else if (!errors.length) {
      console.log('Semua pemeriksaan inti lolos; warning bisa dirapikan bertahap.');
    } else {
      console.log('Ada masalah inti yang perlu diperbaiki sebelum app dianggap rapi.');
    }
    console.log('');
    console.log(`Ringkasan: ${errors.length} error, ${warnings.length} warning.`);
  }

  process.exit(result.ok ? 0 : 1);
}

if (args.has('--help')) {
  console.log(`Little Lab doctor

  node scripts/doctor.mjs           periksa registry, hub, i18n, SW, metadata
  node scripts/doctor.mjs --json    keluarkan hasil JSON
  node scripts/doctor.mjs --strict  warning juga membuat exit code 1
  node scripts/doctor.mjs --help    bantuan ini
`);
  process.exit(0);
}

finish();
