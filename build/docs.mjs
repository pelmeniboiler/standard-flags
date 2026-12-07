// build/docs.mjs — the README's pictures, from what the build made (run after npm run build):
//   docs/drawings.png  a few flags' drawings (dist/flags/) in two pairs of colours: the same file in any theme
//   docs/fonts.png     a line of text in Standard Mini at text sizes, and Standard large
//   docs/flags.png     every flag, typed in Standard Mini, in order of its key
//
//   npm run docs      (CHROMIUM_PATH=… if Playwright's own Chromium isn't installed)
import { chromium } from 'playwright';
import { promises as fs } from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const DIST = path.join(ROOT, 'dist');
const OUT = path.join(ROOT, 'docs');
const keys = JSON.parse(await fs.readFile(path.join(DIST, 'flags', 'index.json'), 'utf8'));
const emoji = (k) => (/^[a-z]{2}$/.test(k)
    ? String.fromCodePoint(...[...k.toUpperCase()].map((c) => 0x1F1E6 + c.charCodeAt(0) - 65))
    : '\u{1F3F4}' + [...k.replace('-', '')].map((c) => String.fromCodePoint(0xE0000 + c.charCodeAt(0))).join('') + '\u{E007F}');
const font = async (f) => `url(data:font/woff2;base64,${(await fs.readFile(path.join(DIST, f))).toString('base64')})`;
const drawing = async (k) => (await fs.readFile(path.join(DIST, 'flags', `${k}.svg`), 'utf8')).replace(/<\?xml[^>]*>/, '');

const SHOW = ['us', 'gb', 'jp', 'br', 'ca', 'za', 'kr', 'np', 'gb-sct', 'us-ca'].filter((k) => keys.includes(k));
const THEMES = [['#1d1b16', '#f4efe2', '#1d1b16'], ['#0f1a2b', '#9fd3ff', '#0f1a2b']];   // dark, light, edge (the page's text colour)
const head = `<!doctype html><meta charset="utf-8"><style>
@font-face { font-family: 'Standard'; src: ${await font('Standard.woff2')}; }
@font-face { font-family: 'Standard Mini'; src: ${await font('Standard-Mini.woff2')}; }
body { margin: 0; font: 18px/1.4 Georgia, serif; }
</style>`;
const pages = {
    drawings: `${head}<body style="width:1200px">${(await Promise.all(THEMES.map(async ([d, l, e]) => `<div style="display:flex;flex-wrap:wrap;gap:16px;padding:20px;background:${l};--flag-dark:${d};--flag-light:${l};--text-color:${e}">
        ${(await Promise.all(SHOW.map(async (k) => `<div style="width:96px;height:72px">${(await drawing(k)).replace('<svg', '<svg style="width:100%;height:100%"')}</div>`))).join('')}</div>`))).join('')}</body>`,
    fonts: `${head}<body style="width:1200px;padding:24px;box-sizing:border-box;background:#fff;color:#111">
        <p style="font-family:'Standard Mini',Georgia,serif;margin:0 0 8px">Standard Mini, 18 px: the flags of ${['fr', 'de', 'it', 'es', 'pt', 'gr', 'se', 'fi'].map(emoji).join(' ')} in a line of text, and ${['gb-wls', 'us-tx', 'gb-sct'].filter((k) => keys.includes(k)).map(emoji).join(' ')} by their tag letters.</p>
        <p style="font-family:'Standard Mini',Georgia,serif;font-size:13px;margin:0 0 20px">Standard Mini, 13 px: ${['un', 'eu', 'il', 'ua', 'ge', 'am', 'kz', 'mn', 'bt', 'lk'].filter((k) => keys.includes(k)).map(emoji).join(' ')}</p>
        <div style="font:96px/1 Standard;display:flex;gap:28px">${['mx', 'sa', 'bt', 'lk', 'us-ca'].filter((k) => keys.includes(k)).map(emoji).join('<span></span>')}</div>
        <p style="margin:12px 0 0;font-size:14px">Standard, 96 px: every detail.</p></body>`,
    flags: `${head}<body style="width:1200px;padding:20px;box-sizing:border-box;background:#fff;color:#111">
        <div style="font:28px/1.5 'Standard Mini';display:flex;flex-wrap:wrap;gap:4px 10px">${keys.map((k) => `<span title="${k}">${emoji(k)}</span>`).join('')}</div></body>`,
};

await fs.mkdir(OUT, { recursive: true });
const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const page = await browser.newPage({ deviceScaleFactor: 2 });
for (const [name, html] of Object.entries(pages)) {
    await page.setContent(html, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    const { width, height } = await page.evaluate(() => { const r = document.body.getBoundingClientRect(); return { width: Math.ceil(r.width), height: Math.ceil(r.height) }; });
    await page.setViewportSize({ width, height });
    await fs.writeFile(path.join(OUT, `${name}.png`), await page.screenshot({ clip: { x: 0, y: 0, width, height } }));
}
await browser.close();
console.log(`docs/${Object.keys(pages).join('.png, docs/')}.png`);
