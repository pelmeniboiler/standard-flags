// build/flagfont.mjs — the flags as fonts anyone can install: Standard (Standard Typeface Alternative Non-color
// Display Approach for Regional Designators), and Standard-Mini, the same flags drawn with less detail, a fraction
// of the size, for the web and small text.
//
//   npm run fonts     (after npm run flags; CHROMIUM_PATH=… if Playwright's own Chromium isn't installed)
//
// Each flag in dist/flags/ is drawn black on white and traced: its black is the glyph, its white the paper, as in a
// light theme. One colour, so it follows the text colour wherever it's typed. The tracing is build/trace.mjs's (the
// pixels' edges as the fewest straight lines within half a pixel of them, their corners on the font's grid), so no
// tracer needs installing.
// Each is also traced the other way round, for a dark theme: its white and its edge are the glyph, its black the
// paper, as in the site's dark pictures (light text on a dark ground draws the flag the right way round).
//   Standard Dark, Standard Mini Dark: the same, the flag's light and edge as ink.
//   Standard        720 pixels high: a flag's detail, at a font's sizes, to well under a pixel.
//   Standard-Mini  120 high, drawn at twice that and traced there, so a thin stripe keeps its width: what a flag shows
//                   at text size (a seal's engraving goes, its shape stays). A flag that is as light traced at 720
//                   (plain stripes, crosses, stars) keeps Standard's outline.
// build/flagfont.py then makes each font: a flag emoji (two Regional Indicators, 🇫🇷, or the black flag and its code in
// tag letters, 🏴 g b e n g) becomes its flag, by a ligature.
// Writes dist/Standard.otf, .woff2, dist/Standard-Mini.otf, .woff2, the same for Standard-Dark and Standard-Mini-Dark,
// and dist/Standard-LICENSE.txt (LICENSE).
import { chromium } from 'playwright';
import { promises as fs } from 'node:fs';
import { spawnSync } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';
import { trace } from './trace.mjs';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const DIR = path.join(ROOT, 'dist', 'flags');
const FULL = 720, MINI = 120;
const grid = (h) => 800 / h;   // build/flagfont.py's units a pixel (a flag is 800 high): corners land on whole units
const points = (t) => t.loops.reduce((n, l) => n + l.length, 0);
const keys = JSON.parse(await fs.readFile(path.join(DIR, 'index.json'), 'utf8'));
const ONLY = process.env.FLAGS_ONLY ? new Set(process.env.FLAGS_ONLY.split(',')) : null;

const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const page = await browser.newPage();
await page.setContent('<!doctype html><html><body></body></html>');
// { mask: [full, mini] }: 'dark' for Standard and Standard-Mini, 'light' for their Dark.
const sets = { dark: [{}, {}], light: [{}, {}] };
for (const key of keys) {
    if (ONLY && !ONLY.has(key)) continue;
    const svg = await fs.readFile(path.join(DIR, `${key}.svg`), 'utf8');
    for (const [mask, [full, light]] of Object.entries(sets)) {
        full[key] = await trace(page, svg, { H: FULL, mask, grid: grid(FULL) });
        const lite = await trace(page, svg, { H: MINI, mask, grid: grid(MINI), ss: 2 });
        light[key] = points(full[key]) <= 1.1 * points(lite) ? full[key] : lite;
    }
}
await browser.close();
for (const [mask, [full, light]] of Object.entries(sets)) {
    const kept = Object.keys(light).filter((k) => light[k] === full[k]).length;
    console.log(`${Object.keys(full).length} flags traced, ${mask} as ink (Mini: ${kept} as the full one, the rest lighter)`);
}
for (const [name, traced] of [['Standard', sets.dark[0]], ['Standard-Mini', sets.dark[1]], ['Standard-Dark', sets.light[0]], ['Standard-Mini-Dark', sets.light[1]]]) {
    const tmp = path.join(os.tmpdir(), `${name}-traced.json`);
    await fs.writeFile(tmp, JSON.stringify(traced));
    const r = spawnSync('python3', [path.join(ROOT, 'build', 'flagfont.py'), tmp, name], { stdio: 'inherit' });
    if (r.status) process.exit(r.status ?? 1);
}
await fs.copyFile(path.join(ROOT, 'LICENSE'), path.join(ROOT, 'dist', 'Standard-LICENSE.txt'));
await fs.copyFile(path.join(ROOT, 'LICENSE'), path.join(DIR, 'LICENSE.txt'));   // the flags' credits are in it
