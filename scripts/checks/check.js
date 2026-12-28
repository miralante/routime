#!/usr/bin/env node
/* ============================================================
   Routime: scripts/checks/check.js
   Structural check with no dependencies (plain Node only).
   Usage: node scripts/checks/check.js

   Shared rules (Cloudflare limits, CSP quoting, inline scripts, the
   zero-mention rule, es/en parity) come from scripts/checks/check-common.js.

   Checks:
   1. Every .js file under tools/, the landing strings, assets/js/, about/
      and legal/ parses (node --check, 15 s timeout per file).
   2. Every tools/<slug>/ has the canonical files: index.html, app.js,
      data.js, styles.css, strings.es.js and strings.en.js, and no others.
   3. sw.js FILES: every entry exists on disk, and every tool file is
      listed under its canonical URL (directory form for index.html).
   4. es/en key parity: each tools/<slug>/, about/ and legal/. The word bank of
      tools/vocabulary/ has every text in every language, and no round repeats a
      word or a meaning (its test pairs them).
   5. Catalog parity: every tools/<slug>/ has a card in index.html and
      sw.js, and every card or sw.js entry names an existing folder.
      Each page's <body data-module> is its section of the landing.
   6. Every i18n key used by a tool resolves in es and en, and flat dotted
      keys in the strings files are reported (they never resolve).
   7. Synced counts: the activity count in doc/es/tecnico.md and
      doc/en/technical.md matches the folders in tools/.
   8. data.js that splits { es, en } at the top level without porRonda must
      not be read with DATA.porRonda in app.js (comparing against undefined
      never ends the round).
   9. Activity glue: app.js uses App.activityGlue, not its own save() or
      renderStars(), and index.html loads assets/js/activity-glue.js.
   10. Shared footer: index.html and every tools/<slug>/index.html carry the
      empty <footer data-suite-footer> marker and no hand-written footer.
   11. _redirects and _headers within Cloudflare's per-file limits.
   12. Per-file size: fails at 25 MiB, warns at 20 MiB.
   13. Zero-mention rule over the visible pages.
   14. No executable inline <script> (warning while the CSP is absent).

   Output: list of failures with the exact file. Exit code 1 if there
   are any, "OK (N checks)" otherwise.
   ============================================================ */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const common = require('./check-common.js');

const ROOT = path.join(__dirname, '..', '..');
const report = common.newReport();

/* Slugs under tools/ that deliberately have no card on the landing. Empty
   today: every activity is listed on the landing and in sw.js. */
const LANDING_EXCEPTIONS = [];

const BASE_FILES = ['index.html', 'app.js', 'data.js', 'styles.css'];
const STRING_LOCALES = ['es', 'en'];
const toolsDir = path.join(ROOT, 'tools');
const slugs = fs.readdirSync(toolsDir, { withFileTypes: true })
  .filter((e) => e.isDirectory())
  .map((e) => e.name)
  .sort();

/* Files the size check skips: local helpers and smoke output that never ship. */
const SIZE_SKIP_ROOT_FILES = new Set(['.check_out.txt', '.ck_exit.txt', 'package.json',
  'pnpm-lock.yaml', 'pnpm-workspace.yaml', '_ck_exit.txt']);

/* 1. JS syntax */
const jsSet = new Set();
[toolsDir, path.join(ROOT, 'assets', 'js'), path.join(ROOT, 'about'), path.join(ROOT, 'legal')]
  .forEach((dir) => common.walk(dir).filter((f) => f.endsWith('.js')).forEach((f) => jsSet.add(f)));
['strings.es.js', 'strings.en.js'].forEach((f) => {
  const full = path.join(ROOT, f);
  if (fs.existsSync(full)) jsSet.add(full);
});
jsSet.forEach((file) => {
  report.checks++;
  const problem = common.syntaxError(file);
  if (problem) report.failures.push(`${common.rel(ROOT, file)}: does not parse (node --check): ${problem.split('\n')[0]}`);
});

/* 2. Standard anatomy of tools/<slug>/ */
slugs.forEach((slug) => {
  report.checks++;
  const files = fs.readdirSync(path.join(toolsDir, slug));
  const expected = BASE_FILES.concat(STRING_LOCALES.map((loc) => `strings.${loc}.js`));
  const missing = expected.filter((f) => !files.includes(f));
  const extra = files.filter((f) => !expected.includes(f));
  if (missing.length || extra.length) {
    const detail = [];
    if (missing.length) detail.push(`missing: ${missing.join(', ')}`);
    if (extra.length) detail.push(`unexpected: ${extra.join(', ')}`);
    report.failures.push(`tools/${slug}/: ${detail.join('; ')}`);
  }
});

/* 3. sw.js FILES: every entry exists, and every tool file is listed */
report.checks++;
const swText = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
const filesMatch = swText.match(/var FILES = \[([\s\S]*?)\];/);
const swEntries = [];
if (!filesMatch) {
  report.failures.push('sw.js: FILES array not found');
} else {
  const body = filesMatch[1].replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
  const re = /'([^']+)'/g;
  let m;
  while ((m = re.exec(body)) !== null) swEntries.push(m[1]);
  swEntries.forEach((entry) => {
    if (entry === './') return;
    if (!fs.existsSync(path.join(ROOT, entry.replace(/^\.\//, '')))) {
      report.failures.push(`sw.js: FILES lists ${entry} but it does not exist on disk`);
    }
  });
}
/* The landing is precached under its canonical directory URL. Cloudflare
   answers "/tools/<slug>/index.html" with a 307, and a service worker cannot
   serve a redirected response to a navigation, so the .html form is wrong. */
slugs.forEach((slug) => {
  BASE_FILES.concat(STRING_LOCALES.map((loc) => `strings.${loc}.js`)).forEach((file) => {
    report.checks++;
    const url = `./tools/${slug}/${file === 'index.html' ? '' : file}`;
    if (!swEntries.includes(url)) report.failures.push(`sw.js: ${url} is missing from FILES`);
  });
});

/* 4. es/en key parity: tools/<slug>/, about/, legal/ */
slugs.forEach((slug) => common.checkLocaleParity(report, path.join(toolsDir, slug), `tools/${slug}/`));
common.checkLocaleParity(report, path.join(ROOT, 'about'), 'about/');
common.checkLocaleParity(report, path.join(ROOT, 'legal'), 'legal/');

const LOCALES = ['es', 'en'];
require(path.join(toolsDir, 'vocabulary', 'data.js')).blocks.forEach((block) => {
  const missing = (texts) => LOCALES.filter((locale) => !(texts && String(texts[locale] || '').trim()));
  const fail = (where, what) => report.failures.push(`tools/vocabulary/data.js: ${where}: ${what}`);
  if (missing(block.name).length) fail(block.id, 'name missing in ' + missing(block.name).join(', '));
  block.rounds.forEach((round) => {
    report.checks++;
    if (missing(round.category).length) fail(round.id, 'category missing in ' + missing(round.category).join(', '));
    LOCALES.forEach((locale) => {
      ['word', 'definition', 'example'].forEach((field) => {
        const texts = round.words.map((word) => String((word[locale] || {})[field] || '').trim().toLowerCase());
        if (texts.includes('')) fail(round.id, `a word has no ${field} in ${locale}`);
        else if (field !== 'example' && new Set(texts).size !== texts.length) fail(round.id, `repeats a ${field} in ${locale}`);
      });
    });
  });
});

/* 6. Used i18n keys resolve in both locales (nested lookup). A flat dotted key
   such as 'level.level1' is registered but never resolves, because lookup walks
   nested objects, so the raw key would show. core.* keys belong to assets/js/i18n.js
   and are skipped. */
const NO_KEY_EXTENSION = /\.(png|jpe?g|gif|svg|webp|mp3|wav|ogg|json|js|css|html|txt|md)$/i;
const DOTTED_KEY = /^[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z][A-Za-z0-9_]*)+$/;

function resolveKey(dict, key) {
  let node = dict;
  const parts = key.split('.');
  for (let i = 0; i < parts.length; i++) {
    if (node === null || typeof node !== 'object' || !(parts[i] in node)) return false;
    node = node[parts[i]];
  }
  /* A plural entry ({ one, other }) is a key too: t('key', { count }) picks its form. */
  const plural = node !== null && typeof node === 'object' && ('one' in node || 'other' in node);
  return typeof node === 'string' || Array.isArray(node) || plural;
}

function summarize(list) {
  return list.slice(0, 6).join(', ') + (list.length > 6 ? ` … (+${list.length - 6})` : '');
}

function stripComments(text) {
  return text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:\\])\/\/.*$/gm, '$1');
}

/* Literal keys given to App.i18n.t(...) or App.i18n.pick(...). A literal followed
   by '+' is a prefix of a key built at run time, so it is not checked. */
function keysPassedToT(text) {
  const out = [];
  const re = /i18n\.(?:t|pick)\(\s*['"]([^'"]+)['"](\s*\+)?/g;
  const code = stripComments(text);
  let m;
  while ((m = re.exec(code)) !== null) {
    if (!m[2] && m[1].indexOf('core.') !== 0) out.push(m[1]);
  }
  return out;
}

/* Dotted string literals in code: keys used through a local helper. */
function dottedKeysInCode(text) {
  const out = [];
  const code = stripComments(text);
  const re = /['"]([A-Za-z][A-Za-z0-9_.]*)['"]/g;
  let m;
  while ((m = re.exec(code)) !== null) {
    const key = m[1];
    if (DOTTED_KEY.test(key) && !NO_KEY_EXTENSION.test(key) && key.indexOf('core.') !== 0) out.push(key);
  }
  return out;
}

slugs.forEach((slug) => {
  const dictEs = common.extractDict(path.join(toolsDir, slug, 'strings.es.js'));
  const dictEn = common.extractDict(path.join(toolsDir, slug, 'strings.en.js'));
  if (!dictEs || !dictEn) return; // already reported by check 4
  report.checks++;
  const flatKeys = Object.keys(dictEs).filter((k) => k.indexOf('.') !== -1);
  let used = [];
  ['app.js', 'data.js'].forEach((f) => {
    const p = path.join(toolsDir, slug, f);
    if (fs.existsSync(p)) {
      const text = fs.readFileSync(p, 'utf8');
      used = used.concat(dottedKeysInCode(text), keysPassedToT(text));
    }
  });
  used = Array.from(new Set(used));
  const unresolved = used.filter((k) => !resolveKey(dictEs, k) || !resolveKey(dictEn, k));
  const detail = [];
  if (flatKeys.length) detail.push(`flat dotted keys that never resolve (${flatKeys.length}): ${summarize(flatKeys)}`);
  if (unresolved.length) detail.push(`keys used but not resolved in es/en (${unresolved.length}): ${summarize(unresolved)}`);
  if (detail.length) report.failures.push(`tools/${slug}/: ${detail.join('; ')}`);
});

/* 5. Catalog parity: folders, the landing cards and the sw.js entries */
report.checks++;
const indexHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const landingSlugs = [];
const hrefRe = /href="tools\/([^/]+)\/"/g;
let mh;
while ((mh = hrefRe.exec(indexHtml)) !== null) landingSlugs.push(mh[1]);

const swSlugs = new Set();
const swToolRe = /'\.\/tools\/([^/]+)\//g;
let ms;
while ((ms = swToolRe.exec(swText)) !== null) swSlugs.add(ms[1]);

function compareCatalog(label, listed, exceptions) {
  slugs.forEach((slug) => {
    if (!listed.has(slug) && !exceptions.includes(slug)) {
      report.failures.push(`catalog: ${label} has no entry for tools/${slug}/`);
    }
  });
  listed.forEach((slug) => {
    if (!slugs.includes(slug)) report.failures.push(`catalog: ${label} lists tools/${slug}/, which does not exist`);
  });
}
compareCatalog('index.html', new Set(landingSlugs), LANDING_EXCEPTIONS);
compareCatalog('sw.js', swSlugs, []);

/* 5b. The module of an activity: its <body data-module> is the section of the landing that lists it, and
   components.css gives that module its title colour. No tool sheet sets that colour itself. */
const moduleOf = new Map();
indexHtml.split('<section').slice(1).forEach((section) => {
  const id = section.match(/^[^>]*\bid="mod-([\w-]+)"/);
  if (id) for (const card of section.matchAll(/href="tools\/([\w-]+)\//g)) moduleOf.set(card[1], id[1]);
});
const componentsCss = fs.readFileSync(path.join(ROOT, 'assets', 'css', 'components.css'), 'utf8');
slugs.filter((slug) => moduleOf.has(slug)).forEach((slug) => {
  report.checks++;
  const expected = moduleOf.get(slug);
  const page = path.join(toolsDir, slug, 'index.html');
  const sheet = path.join(toolsDir, slug, 'styles.css');
  const found = fs.existsSync(page) && fs.readFileSync(page, 'utf8').match(/<body\b[^>]*\bdata-module="([^"]*)"/);
  if (!found || found[1] !== expected) {
    report.failures.push(`tools/${slug}/index.html: <body> must have data-module="${expected}", its section of the landing`);
  }
  if (!componentsCss.includes(`[data-module="${expected}"]`)) {
    report.failures.push(`assets/css/components.css: no title colour for [data-module="${expected}"]`);
  }
  if (fs.existsSync(sheet) && /\.suite-chrome-activity h1\s*\{[^}]*\bcolor\s*:/.test(fs.readFileSync(sheet, 'utf8'))) {
    report.failures.push(`tools/${slug}/styles.css: sets the colour of the title; it comes from <body data-module>`);
  }
});

/* 5c. A tool page and its sheet use the same names. A class renamed on one side only leaves the element
   without its look, or the rule without an element, and both are valid code. Hook classes, which only
   JavaScript reads, are listed here. */
const HOOK_CLASSES = new Set(['btn-primary', 'btn-block', 'btn-up', 'btn-down', 'btn-step-down', 'btn-step-up',
  'btn-move-slot-up', 'btn-move-slot-down', 'pair-words', 'pair-meanings', 'with-block', 'options', 'centered']);
const stripCss = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '');
const readDir = (dir, ext) => fs.readdirSync(dir).filter((f) => f.endsWith(ext))
  .map((f) => fs.readFileSync(path.join(dir, f), 'utf8')).join('\n');
const sharedCss = stripCss(readDir(path.join(ROOT, 'assets', 'css'), '.css'));
const sharedJs = readDir(path.join(ROOT, 'assets', 'js'), '.js');
/* The names a sheet selects, without its declarations (a colour is not an id). */
const selectedNames = (css, mark) => new Set([...css.replace(/[^{};]*:[^{};]*;|[^{};]*:[^{};]*(?=\})/g, '')
  .matchAll(new RegExp(`\\${mark}([a-zA-Z][\\w-]*)`, 'g'))].map((m) => m[1]));
slugs.forEach((slug) => {
  const dir = path.join(toolsDir, slug);
  const page = path.join(dir, 'index.html');
  if (!fs.existsSync(page)) return;
  report.checks++;
  const html = fs.readFileSync(page, 'utf8');
  const js = readDir(dir, '.js');
  const css = stripCss(readDir(dir, '.css'));
  if (css.split('{').length !== css.split('}').length) report.failures.push(`tools/${slug}/styles.css: braces do not match`);
  const used = new Set();
  const use = (text) => text.split(/\s+/).filter(Boolean).forEach((name) => used.add(name));
  for (const m of html.matchAll(/\bclass="([^"]+)"/g)) use(m[1]);
  for (const m of js.matchAll(/className\s*=\s*(['"])([^'"]+)\1|class="([\w -]+)"|classList\.add\((['"])([\w-]+)\4/g)) use(m[2] || m[3] || m[5]);
  /* 'block-' + name: any class that starts with the prefix is in use. */
  const prefixes = [...new Set([...js.matchAll(/['" ]([a-z][\w-]*-)['"]/g)].map((m) => m[1]))];
  const styled = new Set([...selectedNames(css, '.'), ...selectedNames(sharedCss, '.')]);
  const unstyled = [...used].filter((name) => !name.endsWith('-') && !styled.has(name) && !HOOK_CLASSES.has(name));
  if (unstyled.length) report.failures.push(`tools/${slug}: classes without any CSS rule: ${unstyled.join(', ')}`);
  const mentioned = (name) => new RegExp(`(?<![\\w-])${name}(?![\\w-])`).test(html + js + sharedJs);
  const orphans = ['.', '#'].flatMap((mark) => [...selectedNames(css, mark)]
    .filter((name) => !mentioned(name) && !(mark === '.' && prefixes.some((p) => name.startsWith(p))))
    .map((name) => mark + name));
  if (orphans.length) report.failures.push(`tools/${slug}/styles.css: selects names the page does not have: ${orphans.join(', ')}`);
});

/* 7. Synced counts in the docs */
[['es', 'doc/es/tecnico.md', /\((\d+) actuales\)/], ['en', 'doc/en/technical.md', /\((\d+) current\)/]]
  .forEach(([loc, file, re]) => {
    const full = path.join(ROOT, file);
    if (!fs.existsSync(full)) return;
    report.checks++;
    const m = fs.readFileSync(full, 'utf8').match(re);
    if (!m) report.failures.push(`${file}: no "(N ${loc === 'es' ? 'actuales' : 'current'})" count found`);
    else if (Number(m[1]) !== slugs.length) report.failures.push(`${file}: states ${m[1]}, but tools/ has ${slugs.length}`);
  });

/* 8. porRonda lint: a data.js that splits { es, en } at the top level has no
   porRonda; app.js must read banco().porRonda, not DATA.porRonda. */
slugs.forEach((slug) => {
  const dataFile = path.join(toolsDir, slug, 'data.js');
  const appFile = path.join(toolsDir, slug, 'app.js');
  if (!fs.existsSync(dataFile) || !fs.existsSync(appFile)) return;
  report.checks++;
  if (!/\bDATA\.porRonda\b/.test(fs.readFileSync(appFile, 'utf8'))) return;
  const sandbox = { window: {} };
  sandbox.window = sandbox;
  let data;
  try {
    vm.createContext(sandbox);
    vm.runInContext(fs.readFileSync(dataFile, 'utf8') + '\nthis.__CHECK_DATA__ = (typeof DATA !== "undefined") ? DATA : undefined;', sandbox, { filename: dataFile });
    data = sandbox.__CHECK_DATA__;
  } catch (e) {
    return;
  }
  if (data && data.es && typeof data.es === 'object' && typeof data.porRonda === 'undefined') {
    report.failures.push(`tools/${slug}/app.js: reads DATA.porRonda, but data.js splits { es, en } without a top-level porRonda; use banco().porRonda (this pattern broke la-frase/palabras)`);
  }
});

/* 9. Activity glue: save() and the star count come from App.activityGlue */
slugs.forEach((slug) => {
  const appFile = path.join(toolsDir, slug, 'app.js');
  const htmlFile = path.join(toolsDir, slug, 'index.html');
  if (!fs.existsSync(appFile) || !fs.existsSync(htmlFile)) return;
  report.checks++;
  const appText = fs.readFileSync(appFile, 'utf8');
  const htmlText = fs.readFileSync(htmlFile, 'utf8');
  if (/function\s+save\s*\(\)\s*\{\s*App\.storage\.set\(TOOL_ID,\s*progress\);?\s*\}/.test(appText)) {
    report.failures.push(`tools/${slug}/app.js: defines its own save(); use App.activityGlue (assets/js/activity-glue.js): var glue = App.activityGlue({...}); var save = glue.save;`);
  }
  if (/function\s+renderStars\s*\(\)\s*\{\s*[^}]*\.textContent = progress\.stars \+ ' ⭐';\s*\}/.test(appText)) {
    report.failures.push(`tools/${slug}/app.js: defines its own renderStars(); use glue.paintStars from App.activityGlue`);
  }
  if (/App\.activityGlue\(/.test(appText) && !/activity-glue\.js/.test(htmlText)) {
    report.failures.push(`tools/${slug}/index.html: uses App.activityGlue but does not load assets/js/activity-glue.js`);
  }
});

/* 10. Shared footer marker on the landing and every activity page */
report.checks++;
[path.join(ROOT, 'index.html')]
  .concat(slugs.map((slug) => path.join(toolsDir, slug, 'index.html')))
  .filter((f) => fs.existsSync(f))
  .forEach((file) => {
    const html = fs.readFileSync(file, 'utf8');
    const label = common.rel(ROOT, file);
    if (!/<footer\s+data-suite-footer[^>]*><\/footer>/.test(html)) {
      report.failures.push(`${label}: missing the canonical <footer data-suite-footer> marker (suite-chrome.js cannot fill it)`);
    }
    if (/<footer\s+class="footer-app[^"]*">/.test(html)) {
      report.failures.push(`${label}: hand-written <footer class="footer-app"> next to the canonical marker; remove it`);
    }
  });

/* 11. Cloudflare limits */
common.checkRedirects(report, ROOT);
common.checkHeaders(report, ROOT);
common.checkCspQuoting(report, ROOT);

/* 12. Per-file size limit. Routime's local helpers and smoke output never ship. */
const sizeFiles = common.walk(ROOT, common.skipDirs('.vscode', '.firebase', '.dev', '.wrangler'))
  .filter((file) => {
    if (path.dirname(file) === ROOT && SIZE_SKIP_ROOT_FILES.has(path.basename(file))) return false;
    const name = common.rel(ROOT, file);
    return !/^scripts\/.*\.smoke\.out$/.test(name) && !/^scripts\/_fix-.*\.js$/.test(name);
  });
common.checkFileSizes(report, ROOT, sizeFiles);

/* 13. Zero-mention rule over the public UI: the landing, the legal page, every
   activity page and the UI strings they load. Two things are out of scope, by
   the suite convention (see sinonimia/scripts/checks/check.js): about/index.html is
   the project presentation, and the activity content (tools/<slug>/data.js,
   app.js) names real-world concepts. Activity content is content, not an
   audience label, so those files are not scanned. */
const visibleFiles = [path.join(ROOT, 'index.html'), path.join(ROOT, 'legal', 'index.html')]
  .concat(slugs.map((slug) => path.join(toolsDir, slug, 'index.html')))
  .concat(common.listDir(ROOT, /^strings\.[a-zA-Z0-9-]+\.js$/))
  .concat(common.listDir(path.join(ROOT, 'legal'), /^strings\.[a-zA-Z0-9-]+\.js$/))
  .concat(slugs.flatMap((slug) => common.listDir(path.join(toolsDir, slug), /^strings\.[a-zA-Z0-9-]+\.js$/)))
  .filter((f) => fs.existsSync(f));
common.checkForbiddenTerms(report, ROOT, visibleFiles);

/* 14. No executable inline <script>. Fatal only when the CSP blocks inline. */
common.checkInlineScripts(report, ROOT, { skip: common.skipDirs('doc', 'test-results') });

common.finish(report);
