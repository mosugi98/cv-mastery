#!/usr/bin/env node
// Adds the echo trainer (echo.html, echo-cases.html, their data, echo-media/, echo-cases/) to the published site.
//  1. adds an "Echo probe trainer" card to the home screen bundle, after the Patient simulator card
//  2. adds echo.html and echo-media/ to sw.js (PRECACHE, HASH) and upload-manifest.json
// Idempotent. Run it again after changing echo.html, or after an export of the app. Fails loudly if an anchor is missing.
// Usage: node tools/echo/build.mjs

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const at = (...p) => path.join(root, ...p);
const read = (p) => fs.readFileSync(at(p), 'utf8');
const die = (m) => { console.error('BUILD FAILED: ' + m); process.exit(1); };

const media = fs.readdirSync(at('echo-media')).sort().map((f) => `echo-media/${f}`);
const pages = ['echo.html', 'echo-cases.html', 'echo-cases.js', 'echo-guides.js', 'echo-quiz.js'];
// case videos are not precached: the service worker keeps each one after it has been played
const clips = fs.readdirSync(at('echo-cases')).sort().map((f) => `echo-cases/${f}`);
const offline = [...pages, ...media], ours = [...offline, ...clips];

// ---- 1. home card
const homeName = fs.readdirSync(at('assets')).find((f) => /^HomeScreen-[A-Za-z0-9_-]+\.js$/.test(f));
if (!homeName) die('assets/HomeScreen-*.js not found');
let home = read(`assets/${homeName}`);
{
  const once = (needle, replacement) => {
    if (home.split(needle).length !== 2) die(`anchor must occur exactly once: ${needle}`);
    home = home.replace(needle, () => replacement);
  };
  const added = home.includes('function EchoLink()');
  const card = 'function EchoLink(){return e.jsxs("a",{href:"./echo.html",className:"mc-mode !max-w-none",style:{"--m":"var(--ink-muted)","--m-soft":"var(--line)","--m-deep":"var(--line-strong)"},children:['
    + 'e.jsx("span",{className:"mc-mode-art","aria-hidden":"true",children:e.jsx(j,{name:"pulse",size:44,strokeWidth:2.2})}),'
    + 'e.jsx("span",{className:"mc-mode-eyebrow",children:"Echo"}),'
    + 'e.jsx("span",{className:"mc-mode-title",children:"Echo probe trainer"}),'
    + 'e.jsx("span",{className:"mc-mode-sub",children:"Move a probe around a 3D heart and find the standard TTE views. Plus reading guides, real video cases and a view quiz. In English or Indonesian."}),'
    + 'e.jsxs("span",{className:"mc-mode-foot",children:[e.jsx("span",{style:{flex:1}}),e.jsx("span",{className:"mc-mode-go","aria-hidden":"true",children:e.jsx(j,{name:"arrow",size:20})})]})]})}';
  if (added) {                        // rewrite the card in place, so a change of its text reaches the bundle
    const old = home.match(/function EchoLink\(\)\{[\s\S]*?(?=function SimulatorLink\(\)\{)/);
    if (!old) die('EchoLink card not found before SimulatorLink');
    home = home.replace(old[0], () => card);
  } else {
    once('function SimulatorLink(){', card + 'function SimulatorLink(){');
    once('e.jsx("li",{children:e.jsx(SimulatorLink,{})})', 'e.jsx("li",{children:e.jsx(SimulatorLink,{})}),e.jsx("li",{children:e.jsx(EchoLink,{})})');
  }
  fs.writeFileSync(at('assets', homeName), home);
}

// ---- 2a. service worker: precache list and cache token
let sw = read('sw.js');
const m = sw.match(/const PRECACHE = \[\n([\s\S]*?)\n\];/);
if (!m) die('PRECACHE block not found in sw.js');
const entries = m[1].split('\n').map((l) => l.trim().replace(/,$/, '')).filter(Boolean)
  .filter((l) => !/"\.\/echo[-.]/.test(l));
entries.push(...offline.map((f) => `"./${f}"`));
entries.sort();
sw = sw.replace(m[0], () => `const PRECACHE = [\n${entries.map((e) => `  ${e},`).join('\n')}\n];`);
const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));
const hash = crypto.createHash('sha256');
for (const f of [...walk(at('assets')), ...walk(at('data')), ...ours.map((f) => at(f))].sort()) {
  hash.update(path.relative(root, f).replaceAll('\\', '/'));
  hash.update(fs.readFileSync(f));
}
if (!/const HASH = "[0-9a-f]{12}";/.test(sw)) die('HASH line not found in sw.js');
sw = sw.replace(/const HASH = "[0-9a-f]{12}";/, `const HASH = "${hash.digest('hex').slice(0, 12)}";`);
fs.writeFileSync(at('sw.js'), sw);

// ---- 2b. upload manifest
const raw = read('upload-manifest.json');
const man = JSON.parse(raw);
man.files = man.files.filter((f) => !/^echo[-.]/.test(f.path));
man.files.push(...ours.map((p) => ({ path: p, size: 0 })));
man.files.sort((a, b) => (a.path < b.path ? -1 : a.path > b.path ? 1 : 0));
for (const f of man.files) f.size = fs.statSync(at(f.path)).size;
man.counts.total = man.files.length + 1; // the manifest lists itself implicitly
man.counts['echo-media'] = media.length;
man.counts['echo-cases'] = clips.length;
man.counts.top = man.files.filter((f) => !f.path.includes('/')).length + 1;
const indent = raw.startsWith('{\n "') ? 1 : 2;
fs.writeFileSync(at('upload-manifest.json'), JSON.stringify(man, null, indent) + (raw.endsWith('\n') ? '\n' : ''));

console.log(JSON.stringify({ homeName, files: ours, total: man.counts.total }));
