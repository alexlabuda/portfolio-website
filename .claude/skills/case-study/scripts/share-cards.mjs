#!/usr/bin/env node
// Draws the 1200x630 images apps show when a page is shared, and saves them in
// public/images/share/. Text and numbers are read from the built pages in out/, so run
// `npm run build` first, then build again afterwards to include the new images.
// Usage: node share-cards.mjs
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../..');
const out = path.join(root, 'out');
const target = path.join(root, 'public', 'images', 'share');

// `figure` picks one of the drawings below.
const cards = [
  { file: 'site', page: '/', figure: 'portrait' },
  { file: 'media-mix', page: '/projects/media-mix-modeling-home-services/', figure: 'bars' },
  { file: 'call-transcripts', page: '/projects/event-driven-ml-pipeline/', figure: 'steps' },
  { file: 'segmentation', page: '/projects/unsupervised-learning-sports-streaming/', figure: 'segments' },
];

const css = `
  body { margin: 0; width: 1200px; height: 630px; overflow: hidden; background: #fff; }
  .card { box-sizing: border-box; width: 1200px; height: 630px; padding: 64px 72px 56px; position: relative;
    display: grid; grid-template-columns: 1fr 500px; column-gap: 64px; align-items: start;
    border-top: 14px solid var(--color-primary-600); }
  .serif { font-family: var(--font-source-serif), serif; }
  h1 { font-size: 62px; line-height: 1.1; letter-spacing: -0.02em; font-weight: 600; margin: 0; text-wrap: balance; }
  .portrait h1 { font-size: 84px; }
  .role { font-size: 32px; line-height: 1.3; margin: 18px 0 0; }
  .card > .bars, .card > .rows { margin-top: 10px; }
  .left { align-self: stretch; display: flex; flex-direction: column; justify-content: space-between; }
  .name { font-size: 32px; line-height: 1.2; font-weight: 600; color: var(--color-primary-600); margin: 0; }
  .row { display: flex; align-items: baseline; gap: 24px; padding: 19px 0; border-top: 2px solid var(--color-rule); font-size: 36px; line-height: 1.2; font-weight: 600; }
  .rows > .row:last-child { border-bottom: 2px solid var(--color-rule); }
  .number { color: var(--color-primary-600); width: 28px; font-variant-numeric: lining-nums; }
  .bar + .bar { margin-top: 34px; }
  .label { font-size: 28px; line-height: 1.2; color: var(--color-muted); }
  .value { font-size: 58px; line-height: 1.1; font-weight: 600; letter-spacing: -0.02em; font-variant-numeric: lining-nums tabular-nums; }
  .track { position: relative; height: 28px; margin-top: 8px; }
  .fill { position: absolute; top: 0; bottom: 0; background: var(--color-accent-500); }
  .spend .label, .spend .value { display: inline-block; }
  .spend .value { font-size: 40px; float: right; margin-top: -8px; }
  .leads { padding-top: 16px; }
  .leads .value { font-size: 88px; line-height: 1; margin-top: 6px; text-align: right; color: var(--color-primary-600); }
  .leads .track { height: 64px; margin-top: 16px; }
  .leads .fill { background: var(--color-primary-600); }
  .zero { position: absolute; top: -5px; bottom: -5px; width: 2px; background: var(--color-ink); }
  .photo { position: absolute; right: 0; top: 0; width: 500px; height: 616px; object-fit: cover; }
`;

/** Runs in the page: reads its content, then replaces the page with the card. */
function draw({ figure, css }) {
  const need = (value, what) => {
    if (!value || value.length === 0) throw new Error(`could not find ${what}`);
    return value;
  };
  const el = (tag, className, ...children) => {
    const node = document.createElement(tag);
    node.className = className;
    node.append(...children);
    return node;
  };
  const text = (node) => node.textContent.trim();
  const title = text(need(document.querySelector('h1'), 'the page title'));
  let right;
  let foot = 'Alex Labuda';
  const heading = el('div', '', el('h1', 'serif', title));

  if (figure === 'portrait') {
    const source = need(document.querySelector('main img'), 'the portrait');
    right = el('img', 'photo');
    right.src = source.src;
    heading.append(el('p', 'role', text(need(document.querySelector('h1 + p'), 'the job title'))));
    foot = 'alex-labuda.com';
  }

  if (figure === 'bars') {
    // The results chart holds two lists: ad spend changes, then leads.
    const [spend, leads] = need([...document.querySelectorAll('figure:first-of-type dl')], 'the results chart');
    const read = (row, kind) => {
      const value = text(row.querySelector('dd'));
      return { kind, label: text(row.querySelector('dt')), value, change: Number(value.replace('\u2212', '-').replace(/[+%]/g, '')) };
    };
    const data = [...[...spend.children].map((row) => read(row, 'spend')), read(leads.children[0], 'leads')];
    if (data.length !== 3 || data.some((item) => !Number.isFinite(item.change))) throw new Error('unexpected results chart');
    data.forEach((item) => { item.label = item.kind === 'spend' ? `${item.label} ad spend` : 'Leads where the plan was adopted'; });
    const low = Math.max(0, ...data.map((item) => -item.change));
    const range = low + Math.max(0, ...data.map((item) => item.change));
    const percent = (n) => `${(n / range) * 100}%`;
    right = el('div', 'bars', ...data.map(({ kind, label, value, change }) => {
      const fill = el('div', 'fill');
      fill.style.left = percent(low + Math.min(0, change));
      fill.style.width = percent(Math.abs(change));
      const zero = el('div', 'zero');
      zero.style.left = percent(low);
      return el('div', `bar ${kind}`, el('div', 'label', label), el('div', 'value serif', value), el('div', 'track', fill, zero));
    }));
  }

  if (figure === 'steps') {
    const steps = need([...document.querySelectorAll('section[aria-labelledby="approach"] figure ol > li')], 'the pipeline steps');
    right = el('div', 'rows', ...steps.map((step, i) =>
      el('div', 'row', el('span', 'number serif', String(i + 1)), text(step.querySelector('p')))));
  }

  if (figure === 'segments') {
    const match = need(document.body.textContent.match(/groups by how they watch: ([^.]+)\./), 'the segment names');
    right = el('div', 'rows', ...match[1].split(/, | and /).map((name) => el('div', 'row serif', name)));
  }

  const left = el('div', 'left', heading, el('p', 'name', foot));
  document.body.replaceChildren(el('div', `card ${figure}`, left, need(right, `the figure "${figure}"`)));
  document.head.append(Object.assign(document.createElement('style'), { textContent: css }));
}

const types = { '.html': 'text/html', '.css': 'text/css', '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg' };
const server = createServer((request, response) => {
  let file = path.join(out, decodeURIComponent(new URL(request.url, 'http://localhost').pathname));
  if (file.endsWith(path.sep)) file = path.join(file, 'index.html');
  if (!fs.existsSync(file)) return response.writeHead(404).end();
  response.writeHead(200, { 'Content-Type': types[path.extname(file)] ?? 'application/octet-stream' });
  fs.createReadStream(file).pipe(response);
});

if (!fs.existsSync(path.join(out, 'index.html'))) throw new Error('out/ has no build. Run `npm run build` first.');
const { chromium } = createRequire(import.meta.url)('playwright');
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const browser = await chromium.launch();
try {
  fs.mkdirSync(target, { recursive: true });
  // Page scripts stay off, so they can't redraw the page over the card.
  const context = await browser.newContext({ viewport: { width: 1200, height: 630 }, javaScriptEnabled: false });
  for (const { file, page, figure } of cards) {
    const tab = await context.newPage();
    await tab.goto(`http://127.0.0.1:${server.address().port}${page}`);
    await tab.evaluate(draw, { figure, css });
    const problem = await tab.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all([...document.images].map((image) => image.decode()));
      const name = getComputedStyle(document.querySelector('h1')).fontFamily.split(',')[0];
      if (![...document.fonts].some((font) => font.status === 'loaded' && name.includes(font.family.replace(/"/g, '')))) return `font ${name} did not load`;
      const spills = [...document.querySelectorAll('.card *')].some((node) => {
        const box = node.getBoundingClientRect();
        return box.right > 1201 || box.bottom > 631 || node.scrollWidth > node.clientWidth + 1 && node.clientWidth > 0;
      });
      return spills ? 'text does not fit' : '';
    });
    if (problem) throw new Error(`${file}: ${problem}`);
    await tab.screenshot({ path: path.join(target, `${file}.png`) });
    console.log(`> ${path.relative(root, path.join(target, `${file}.png`))}`);
    await tab.close();
  }
} finally {
  await browser.close();
  server.close();
}
