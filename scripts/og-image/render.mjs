// Renders public/images/og-image.png, the 1200 x 630 link preview (LinkedIn, Slack, X ...).
//
//   npx next build                      # once: next/font puts the site's font files in .next/
//   node scripts/og-image/render.mjs    # or pass another output path, to try a change first
//
// It fills the {{TOKEN}} placeholders in og-image.html from the site's own source, so the image
// follows the site: the blob and contour lines from src/components/Home/art.ts, the greeting,
// name and byline from src/data/home.ts and src/data/site.ts, the portrait the hero
// uses, the RJ monogram, and the Besley and Libre Franklin files next/font downloaded during the
// build (inlined as data URLs). Then it screenshots the page with headless Chrome at exactly
// 1200 x 630 and, when sharp is installed (it comes with next), recompresses the PNG losslessly.
// Set CHROME_PATH if Chrome is not in its usual macOS place. The filled-in HTML is left in the
// temp folder so you can open it in a browser while adjusting the design.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import ts from 'typescript';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../..');
const OUT = path.resolve(
	process.argv[2] || path.join(ROOT, 'public/images/og-image.png')
);
const WIDTH = 1200;
const HEIGHT = 630;
const PORTRAIT = 'public/images/rohan-portrait-v7.jpg'; // the hero's portrait (Hero.tsx)
const LOGO = 'public/images/rj-logo.svg'; // the monogram in the top bar (SiteBar.tsx)

const say = line => process.stdout.write(`${line}\n`);

/** Evaluates a TypeScript data module (no runtime imports) and returns its exports. */
function loadTs(rel) {
	const source = fs.readFileSync(path.join(ROOT, rel), 'utf8');
	const { outputText } = ts.transpileModule(source, {
		compilerOptions: {
			module: ts.ModuleKind.CommonJS,
			target: ts.ScriptTarget.ES2020,
		},
	});
	const mod = { exports: {} };
	vm.runInNewContext(outputText, {
		module: mod,
		exports: mod.exports,
		process,
		require: id => {
			throw new Error(
				`${rel} imports ${id} at runtime; render.mjs can't load it`
			);
		},
	});
	return mod.exports;
}

const dataUrl = (file, type) =>
	`data:${type};base64,${fs.readFileSync(file).toString('base64')}`;

/** The Besley and Libre Franklin @font-face rules from the built CSS, with the fonts inlined. */
function fontFaces() {
	const dir = path.join(ROOT, '.next/static');
	const css = [];
	const walk = d => {
		if (!fs.existsSync(d)) return;
		for (const e of fs.readdirSync(d, { withFileTypes: true })) {
			const p = path.join(d, e.name);
			if (e.isDirectory()) walk(p);
			else if (e.name.endsWith('.css')) css.push(p);
		}
	};
	walk(dir);
	const rules = new Set();
	for (const file of css) {
		const text = fs.readFileSync(file, 'utf8');
		for (const [rule] of text.matchAll(/@font-face\s*{[^}]*}/g)) {
			if (!/font-family:\s*['"]?(Besley|Libre Franklin)['"]?\s*;/.test(rule))
				continue;
			rules.add(
				rule.replace(/url\(([^)]+)\)/g, (_, u) => {
					const font = path.resolve(path.dirname(file), u.replace(/['"]/g, ''));
					return `url(${dataUrl(font, 'font/woff2')})`;
				})
			);
		}
	}
	const all = [...rules].join('\n');
	if (!/Besley/.test(all) || !/Libre Franklin/.test(all)) {
		throw new Error(
			'No Besley / Libre Franklin fonts found in .next/static. Run `npx next build` first.'
		);
	}
	return all;
}

function chromePath() {
	const candidates = [
		process.env.CHROME_PATH,
		'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
		'/Applications/Chromium.app/Contents/MacOS/Chromium',
		'/usr/bin/google-chrome',
		'/usr/bin/chromium',
	].filter(Boolean);
	const found = candidates.find(p => fs.existsSync(p));
	if (!found) throw new Error('Chrome not found; set CHROME_PATH.');
	return found;
}

const escapeHtml = s =>
	String(s)
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;');

async function main() {
	const art = loadTs('src/components/Home/art.ts');
	const { hero, shareImage } = loadTs('src/data/home.ts');
	const { profile, SITE_URL } = loadTs('src/data/site.ts');

	const tokens = {
		FONT_FACES: fontFaces(),
		BLOB_PATH: art.BLOB_PATH,
		TOPO_VIEWBOX: art.TOPO_VIEWBOX,
		TOPO_INNER: art.TOPO_INNER,
		PORTRAIT: dataUrl(path.join(ROOT, PORTRAIT), 'image/jpeg'),
		LOGO: dataUrl(path.join(ROOT, LOGO), 'image/svg+xml'),
		GREETING: escapeHtml(hero.greeting),
		NAME: escapeHtml(profile.name),
		BYLINE: shareImage.byline.map(escapeHtml).join('<br />'),
		DOMAIN: escapeHtml(new URL(SITE_URL).host),
	};
	let html = fs.readFileSync(path.join(HERE, 'og-image.html'), 'utf8');
	html = html.replace(/{{([A-Z_]+)}}/g, (m, key) => {
		if (!(key in tokens))
			throw new Error(`Unknown token ${m} in og-image.html`);
		return tokens[key];
	});

	const work = fs.mkdtempSync(path.join(os.tmpdir(), 'og-image-'));
	const page = path.join(work, 'og-image.html');
	const raw = path.join(work, 'og-image.raw.png');
	fs.writeFileSync(page, html);

	execFileSync(
		chromePath(),
		[
			'--headless=new',
			'--disable-gpu',
			'--hide-scrollbars',
			'--force-device-scale-factor=1',
			`--window-size=${WIDTH},${HEIGHT}`,
			'--virtual-time-budget=5000',
			`--user-data-dir=${path.join(work, 'profile')}`,
			`--screenshot=${raw}`,
			pathToFileURL(page).href,
		],
		{ stdio: ['ignore', 'ignore', 'ignore'] }
	);

	// A PNG's size sits in its IHDR chunk, bytes 16 to 23.
	const png = fs.readFileSync(raw);
	const size = [png.readUInt32BE(16), png.readUInt32BE(20)];
	if (size[0] !== WIDTH || size[1] !== HEIGHT) {
		throw new Error(
			`Chrome wrote ${size.join(' x ')}, not ${WIDTH} x ${HEIGHT}`
		);
	}

	let sharp = null;
	try {
		sharp = (await import('sharp')).default;
	} catch {
		say('sharp is not installed, so the PNG is written as Chrome saved it.');
	}
	if (sharp) {
		// Lossless keeps the photo clean (about 320 KB). If it ever grows too big, a 256-colour
		// palette ({ palette: true, quality: 100, effort: 10 }) brings it to about 120 KB.
		await sharp(png)
			.png({ compressionLevel: 9, adaptiveFiltering: true })
			.toFile(OUT);
	} else {
		fs.copyFileSync(raw, OUT);
	}

	const kb = Math.round(fs.statSync(OUT).size / 1024);
	say(
		`Wrote ${path.relative(process.cwd(), OUT)}, ${WIDTH} x ${HEIGHT}, ${kb} KB.\n` +
			`Filled-in page: ${page}`
	);
}

main().catch(err => {
	process.stderr.write(`${err.message}\n`);
	process.exit(1);
});
