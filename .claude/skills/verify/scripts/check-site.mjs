#!/usr/bin/env node
// Builds the static site, then checks what would actually be deployed (out/).
// Usage: node check-site.mjs [--no-build] [--no-screenshots] [--pages /,/about/]
import { spawnSync } from 'node:child_process';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../..');
const out = path.join(root, 'out');
const shots = path.join(root, '.next', 'check-site');
const site = 'https://www.alex-labuda.com';
const args = process.argv.slice(2);
const failures = [];
const warnings = [];

const pagesFlag = args.indexOf('--pages');
const onlyPages = pagesFlag >= 0 ? (args[pagesFlag + 1] ?? '').split(',').filter(Boolean) : null;

function run(label, command, commandArgs) {
  console.log(`> ${label}`);
  const result = spawnSync(command, commandArgs, { cwd: root, encoding: 'utf8' });
  if (result.status !== 0) {
    console.error(`${result.stdout ?? ''}${result.stderr ?? ''}`.split('\n').slice(-40).join('\n'));
    console.error(`FAIL ${label}`);
    process.exit(1);
  }
}

if (!fs.existsSync(path.join(root, 'node_modules'))) run('install dependencies', 'npm', ['ci']);
if (!args.includes('--no-build')) run('build', 'npm', ['run', 'build']);
run('type check', 'npx', ['tsc', '--noEmit']);

if (!fs.existsSync(path.join(out, 'index.html'))) {
  console.error('FAIL out/ has no build. Run without --no-build.');
  process.exit(1);
}

// Every exported page, as its URL path. The 404 page has no address of its own.
const pages = fs
  .readdirSync(out, { recursive: true })
  .map((file) => String(file).split(path.sep).join('/'))
  .filter((file) => /(^|\/)index\.html$/.test(file) && !file.startsWith('404/'))
  .map((file) => `/${file.replace(/index\.html$/, '')}`)
  .sort();

const html = new Map(pages.map((page) => [page, fs.readFileSync(path.join(out, page, 'index.html'), 'utf8')]));

// Removed pages whose old address forwards somewhere else (public/<old address>/index.html).
const forwards = new Map();
for (const [page, source] of html) {
  const target = source.match(/<meta http-equiv="refresh" content="0; url=([^"]*)"/)?.[1];
  if (target) forwards.set(page, target);
}
const decode = (text) => text.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'");

function exists(urlPath) {
  const file = path.join(out, decodeURIComponent(urlPath));
  return fs.existsSync(file) && (fs.statSync(file).isFile() || fs.existsSync(path.join(file, 'index.html')));
}

/** Pixel size of a PNG in out/, or null if it isn't one. */
function pngSize(urlPath) {
  const file = path.join(out, decodeURIComponent(urlPath));
  if (!file.endsWith('.png') || !fs.existsSync(file)) return null;
  const header = fs.readFileSync(file).subarray(0, 24);
  return `${header.readUInt32BE(16)}x${header.readUInt32BE(20)}`;
}

const sitemapFile = path.join(out, 'sitemap-0.xml');
const sitemap = fs.existsSync(sitemapFile) ? fs.readFileSync(sitemapFile, 'utf8') : '';
if (!sitemap) failures.push('sitemap-0.xml was not generated');

for (const [page, source] of html) {
  const canonical = source.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
  if (forwards.has(page)) {
    const target = forwards.get(page);
    if (!html.has(target) || forwards.has(target)) failures.push(`${page} forwards to ${target}, which is not a page`);
    if (canonical !== site + target) failures.push(`${page} forwards to ${target}, but its canonical URL is ${canonical ?? 'missing'}`);
    if (sitemap.includes(`<loc>${site}${page}</loc>`)) failures.push(`${page} only forwards, but is in the sitemap`);
    continue;
  }
  if (canonical !== site + page) failures.push(`${page} canonical URL is ${canonical ?? 'missing'}`);
  if (sitemap && !sitemap.includes(`<loc>${site}${page}</loc>`)) failures.push(`${page} is missing from the sitemap`);

  // Scripts hold a serialized copy of the page, so check only the real markup.
  const markup = source.replace(/<script\b[\s\S]*?<\/script>/g, '');

  const assets = [...markup.matchAll(/<(?:a|img|link)\b[^>]*?\s(?:href|src)="([^"]*)"/g)].map((match) => match[1]);
  const shareImages = [...markup.matchAll(/<meta (?:property|name)="(?:og|twitter):image" content="([^"]*)"/g)].map((match) => match[1]);
  for (const raw of new Set([...assets, ...shareImages])) {
    const url = new URL(decode(raw), site + page);
    if (url.origin !== site) continue;
    if (!exists(url.pathname)) {
      failures.push(`${page} points to ${url.pathname}, which does not exist`);
    } else if (url.hash.length > 1 && html.has(url.pathname) && !html.get(url.pathname).includes(`id="${url.hash.slice(1)}"`)) {
      failures.push(`${page} points to ${url.pathname}${url.hash}, but no element has that id`);
    }
  }

  const meta = (name) => decode(markup.match(new RegExp(`<meta (?:property|name)="${name}" content="([^"]*)"`))?.[1] ?? '');
  const shareImage = meta('og:image');
  if (!shareImage) {
    failures.push(`${page} has no share image`);
  } else {
    const declared = `${meta('og:image:width')}x${meta('og:image:height')}`;
    const actual = pngSize(new URL(shareImage, site).pathname);
    if (actual !== declared) failures.push(`${page} share image is ${actual ?? 'not a PNG'}, but the page says ${declared}`);
    if (meta('twitter:image') !== shareImage) failures.push(`${page} has a different share image for X`);
  }
  if (meta('og:url').replace(/\/$/, '') !== (site + page).replace(/\/$/, '')) failures.push(`${page} share link is ${meta('og:url') || 'missing'}`);

  if (page.startsWith('/projects/')) {
    const text = markup.replace(/<[^>]*>/g, ' ');
    const placeholder = text.match(/coming soon|placeholder|lorem ipsum|\bTBD\b/i);
    if (placeholder) failures.push(`${page} still shows placeholder text ("${placeholder[0]}")`);
  }

  if (/<img\b(?![^>]*\salt=)[^>]*>/.test(markup)) failures.push(`${page} has an image without alt text`);
}
console.log(`> checked ${pages.length - forwards.size} pages and ${forwards.size} forwarding page(s)`);

async function takeScreenshots() {
  let chromium;
  try {
    ({ chromium } = createRequire(import.meta.url)('playwright'));
  } catch {
    warnings.push('screenshots skipped: Playwright is not installed, so the visual check was not done');
    return;
  }

  const unknown = (onlyPages ?? []).filter((page) => !html.has(page));
  if (unknown.length) failures.push(`--pages: no such page ${unknown.join(', ')} (use the form /about/)`);
  const targets = onlyPages ? onlyPages.filter((page) => html.has(page)) : pages.filter((page) => !forwards.has(page));

  const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.woff2': 'font/woff2' };
  const server = createServer((request, response) => {
    let file = path.join(out, decodeURIComponent(new URL(request.url, site).pathname));
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
    if (!fs.existsSync(file)) return response.writeHead(404).end();
    response.writeHead(200, { 'Content-Type': types[path.extname(file)] ?? 'application/octet-stream' });
    fs.createReadStream(file).pipe(response);
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));

  let browser;
  try {
    browser = await chromium.launch();
    fs.rmSync(shots, { recursive: true, force: true });
    fs.mkdirSync(shots, { recursive: true });
    const base = `http://127.0.0.1:${server.address().port}`;
    const jobs = targets.flatMap((page) => [[page, 'desktop', 1280, 900], [page, 'phone', 390, 844]]);

    const worker = async () => {
      for (let job = jobs.shift(); job; job = jobs.shift()) {
        const [page, device, width, height] = job;
        const tab = await browser.newPage({ viewport: { width, height } });
        tab.on('pageerror', (error) => failures.push(`${page} (${device}) script error: ${error.message}`));
        await tab.goto(base + page, { waitUntil: 'load' });
        // Scroll through once so lazy images load before the full-page capture.
        const overflow = await tab.evaluate(async () => {
          for (let y = 0; y < document.body.scrollHeight; y += innerHeight) {
            scrollTo(0, y);
            await new Promise((resolve) => setTimeout(resolve, 60));
          }
          scrollTo(0, 0);
          return document.documentElement.scrollWidth - innerWidth;
        });
        if (overflow > 1) warnings.push(`${page} (${device}) scrolls sideways by ${overflow}px`);
        await tab.waitForTimeout(500);
        const name = page === '/' ? 'home' : page.replace(/^\/|\/$/g, '').replace(/\//g, '-');
        await tab.screenshot({ path: path.join(shots, `${name}-${device}.png`), fullPage: true });
        await tab.close();
      }
    };
    await Promise.all([worker(), worker(), worker()]);
    console.log(`> screenshots saved in ${path.relative(root, shots)}/`);
  } catch (error) {
    warnings.push(`screenshots skipped, so the visual check was not done: ${error.message.split('\n')[0]}`);
  } finally {
    await browser?.close();
    server.close();
  }
}

if (!args.includes('--no-screenshots')) await takeScreenshots();

for (const warning of warnings) console.log(`WARN ${warning}`);
for (const failure of failures) console.log(`FAIL ${failure}`);
console.log(failures.length ? `\n${failures.length} problem(s) found` : '\nAll checks passed');
process.exitCode = failures.length ? 1 : 0;
