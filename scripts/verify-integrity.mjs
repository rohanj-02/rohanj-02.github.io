// Verifies portfolio static assets, built-server routes, and outbound links.
// Usage: node scripts/verify-integrity.mjs <static|routes|links>
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import ts from 'typescript';

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, 'public');
const PROJECTS_DIR = path.join(ROOT, 'src/projects');
const SITE_DATA_PATH = path.join(ROOT, 'src/data/site.ts');
const HOME_DATA_PATH = path.join(ROOT, 'src/data/home.ts');
const SITEMAP_PATH = path.join(PUBLIC_DIR, 'sitemap.xml');

// Pre-existing repository defects grandfathered when integrity CI was introduced.
// Remove entries as they are resolved; any new defect fails `verify:static` immediately.
// Pass `--strict` to fail on grandfathered entries as well.
export const KNOWN_STATIC_ISSUES = [
	{
		source: 'src/projects/colorswitch.json',
		target: '/images/ColorSwitch/NormalGameplay.webm',
	},
	{
		source: 'src/projects/colorswitch.json',
		target: '/images/ColorSwitch/BonusGameplay.webm',
	},
	{
		source: 'src/data/home.ts',
		target: 'https://github.com/rohanj-02/word-before-verdict',
	},
	{
		source: 'src/data/home.ts',
		target: 'https://github.com/rohanj-02/expense-tracker-ai',
	},
];

export const BOT_BLOCKING_ALLOWLIST = [
	'linkedin.com',
	'x.com',
	'twitter.com',
	'instagram.com',
	'scholar.google.com',
];

const BOT_BLOCK_STATUSES = new Set([401, 403, 429, 999]);
const HEAD_FALLBACK_STATUSES = new Set([400, 403, 405, 501]);
const RETRYABLE_STATUSES = new Set([408, 429, 500, 502, 503, 504]);
const REQUEST_TIMEOUT_MS = 10_000;
const MAX_RETRIES = 2;
const LINK_CONCURRENCY = 5;
const USER_AGENT =
	'Mozilla/5.0 (compatible; PortfolioIntegrityCheck/1.0; +https://rohan-jain.com)';

function logInfo(message) {
	process.stdout.write(`${message}\n`);
}

function logFailure(failure) {
	console.error(
		`FAIL [${failure.source}] ${failure.target}: ${failure.reason}`
	);
}

/**
 * Transpile and execute a TypeScript data module using the same pattern as scripts/llms.mjs.
 */
export function loadTsModule(filePath) {
	const source = fs.readFileSync(filePath, 'utf8');
	const { outputText } = ts.transpileModule(source, {
		compilerOptions: {
			module: ts.ModuleKind.CommonJS,
			target: ts.ScriptTarget.ES2020,
		},
	});
	const moduleObj = { exports: {} };
	vm.runInNewContext(outputText, {
		module: moduleObj,
		exports: moduleObj.exports,
		process,
	});
	return moduleObj.exports;
}

export function loadProjects(projectsDir = PROJECTS_DIR) {
	const files = fs
		.readdirSync(projectsDir)
		.filter(f => f.endsWith('.json'))
		.sort();

	const projects = [];
	for (const file of files) {
		const fullPath = path.join(projectsDir, file);
		const relPath = path.relative(ROOT, fullPath);
		const raw = fs.readFileSync(fullPath, 'utf8');
		let data;
		try {
			data = JSON.parse(raw);
		} catch (err) {
			throw new Error(`Failed to parse ${relPath}: ${err.message}`);
		}
		projects.push({
			slug: file.replace(/\.json$/, ''),
			file: relPath,
			data,
		});
	}
	return projects;
}

/**
 * Read up to 16 bytes from the beginning of a file.
 */
export function readHeaderBytes(filePath, length = 16) {
	const buffer = Buffer.alloc(length);
	const fd = fs.openSync(filePath, 'r');
	try {
		const bytesRead = fs.readSync(fd, buffer, 0, length, 0);
		return buffer.subarray(0, bytesRead);
	} finally {
		fs.closeSync(fd);
	}
}

export function detectBinaryFormat(buf) {
	if (buf.length >= 8) {
		if (
			buf[0] === 0x89 &&
			buf[1] === 0x50 &&
			buf[2] === 0x4e &&
			buf[3] === 0x47 &&
			buf[4] === 0x0d &&
			buf[5] === 0x0a &&
			buf[6] === 0x1a &&
			buf[7] === 0x0a
		) {
			return 'PNG';
		}
	}
	if (
		buf.length >= 3 &&
		buf[0] === 0xff &&
		buf[1] === 0xd8 &&
		buf[2] === 0xff
	) {
		return 'JPEG';
	}
	if (buf.length >= 6) {
		const sig6 = buf.subarray(0, 6).toString('ascii');
		if (sig6 === 'GIF87a' || sig6 === 'GIF89a') {
			return 'GIF';
		}
	}
	if (buf.length >= 12) {
		const riff = buf.subarray(0, 4).toString('ascii');
		const fourcc = buf.subarray(8, 12).toString('ascii');
		if (riff === 'RIFF' && fourcc === 'WEBP') {
			return 'WebP';
		}
		if (riff === 'RIFF' && fourcc === 'AVI ') {
			return 'AVI';
		}
	}
	if (buf.length >= 2 && buf[0] === 0x42 && buf[1] === 0x4d) {
		return 'BMP';
	}
	if (
		buf.length >= 4 &&
		buf[0] === 0x00 &&
		buf[1] === 0x00 &&
		buf[2] === 0x01 &&
		buf[3] === 0x00
	) {
		return 'ICO';
	}
	if (buf.length >= 5 && buf.subarray(0, 5).toString('ascii') === '%PDF-') {
		return 'PDF';
	}
	if (buf.length >= 8 && buf.subarray(4, 8).toString('ascii') === 'ftyp') {
		return 'MP4';
	}
	if (
		buf.length >= 4 &&
		buf[0] === 0x1a &&
		buf[1] === 0x45 &&
		buf[2] === 0xdf &&
		buf[3] === 0xa3
	) {
		return 'WebM';
	}
	const textHead = buf
		.toString('utf8')
		.replace(/^\uFEFF/, '')
		.trimStart();
	if (textHead.startsWith('<svg') || textHead.startsWith('<?xml')) {
		return 'SVG';
	}
	return `unknown (0x${buf.subarray(0, 8).toString('hex')})`;
}

const EXTENSION_TO_FORMAT = {
	'.png': 'PNG',
	'.jpg': 'JPEG',
	'.jpeg': 'JPEG',
	'.gif': 'GIF',
	'.webp': 'WebP',
	'.bmp': 'BMP',
	'.ico': 'ICO',
	'.svg': 'SVG',
	'.pdf': 'PDF',
	'.mp4': 'MP4',
	'.m4v': 'MP4',
	'.mov': 'MP4',
	'.webm': 'WebM',
	'.avi': 'AVI',
};

export function validateMagicBytes(filePath) {
	const ext = path.extname(filePath).toLowerCase();
	const expected = EXTENSION_TO_FORMAT[ext];
	if (!expected) {
		return {
			ok: false,
			reason: `Unsupported asset extension "${ext || '(none)'}" for binary header verification`,
		};
	}
	const header = readHeaderBytes(filePath, 16);
	if (header.length === 0) {
		return { ok: false, reason: `File is empty (expected ${expected})` };
	}
	const detected = detectBinaryFormat(header);
	if (detected !== expected) {
		return {
			ok: false,
			reason: `Binary header mismatch: extension "${ext}" expects ${expected}, but file header is ${detected}`,
		};
	}
	return { ok: true, detected };
}

/**
 * Scan a TypeScript source file for unresolved TODO comments adjacent to external URLs.
 */
export function findTodoAdjacentUrls(filePath) {
	const content = fs.readFileSync(filePath, 'utf8');
	const lines = content.split(/\r?\n/);
	const relPath = path.relative(ROOT, filePath);
	const findings = [];
	const todoCommentRe = /(?:\/\/|\/\*)\s*TODO\b/i;
	const urlRe = /https?:\/\/[^\s'"`,)]+/g;

	for (let i = 0; i < lines.length; i++) {
		if (!todoCommentRe.test(lines[i])) continue;

		// Check the same line, the previous line, and up to 4 following lines for an external URL.
		const start = Math.max(0, i - 1);
		const end = Math.min(lines.length - 1, i + 4);
		for (let j = start; j <= end; j++) {
			const matches = lines[j].match(urlRe);
			if (matches) {
				for (const url of matches) {
					findings.push({
						source: `${relPath}:${i + 1}`,
						target: url,
						reason: `Unresolved TODO comment adjacent to external URL (${lines[i].trim()})`,
					});
				}
				break;
			}
		}
	}
	return findings;
}

export function validateUrlSyntax(
	rawUrl,
	{ allowInternal = false, allowMailto = false } = {}
) {
	if (typeof rawUrl !== 'string' || rawUrl.trim() === '') {
		return { ok: false, reason: 'URL must be a non-empty string' };
	}
	if (/\s/.test(rawUrl)) {
		return { ok: false, reason: 'URL contains whitespace' };
	}
	if (allowInternal && (rawUrl.startsWith('/') || rawUrl.startsWith('#'))) {
		return { ok: true };
	}
	if (allowMailto && rawUrl.startsWith('mailto:')) {
		const address = rawUrl.slice('mailto:'.length);
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) {
			return { ok: false, reason: 'Malformed mailto: address' };
		}
		return { ok: true };
	}
	let parsed;
	try {
		parsed = new URL(rawUrl);
	} catch {
		return { ok: false, reason: 'Malformed URL' };
	}
	if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
		return {
			ok: false,
			reason: `Unsupported URL protocol "${parsed.protocol}" (expected http: or https:)`,
		};
	}
	if (!parsed.hostname || !parsed.hostname.includes('.')) {
		return { ok: false, reason: `Invalid hostname "${parsed.hostname}"` };
	}
	return { ok: true, parsed };
}

export function collectExternalUrls({
	siteDataPath = SITE_DATA_PATH,
	homeDataPath = HOME_DATA_PATH,
	projectsDir = PROJECTS_DIR,
} = {}) {
	const siteData = loadTsModule(siteDataPath);
	const homeData = loadTsModule(homeDataPath);
	const projects = loadProjects(projectsDir);

	const siteRel = path.relative(ROOT, siteDataPath);
	const homeRel = path.relative(ROOT, homeDataPath);

	const entries = [];
	const pushIfHttp = (source, url) => {
		if (typeof url === 'string' && /^https?:\/\//i.test(url)) {
			entries.push({ source, url });
		}
	};

	for (const social of siteData.socials || []) {
		pushIfHttp(siteRel, social.href);
	}
	for (const role of siteData.experience || []) {
		pushIfHttp(siteRel, role.orgUrl);
	}
	for (const pub of siteData.publications || []) {
		for (const link of pub.links || []) {
			pushIfHttp(siteRel, link.href);
		}
	}
	if (siteData.research?.labUrl) {
		pushIfHttp(siteRel, siteData.research.labUrl);
	}

	for (const entry of homeData.ledger || []) {
		for (const link of entry.links || []) {
			pushIfHttp(homeRel, link.href);
		}
	}

	for (const project of projects) {
		for (const field of ['link', 'website', 'github']) {
			if (project.data[field]) {
				pushIfHttp(project.file, project.data[field]);
			}
		}
	}

	// Deduplicate by URL while preserving all source files for reporting.
	const byUrl = new Map();
	for (const item of entries) {
		if (!byUrl.has(item.url)) {
			byUrl.set(item.url, new Set());
		}
		byUrl.get(item.url).add(item.source);
	}
	return Array.from(byUrl.entries()).map(([url, sources]) => ({
		url,
		sources: Array.from(sources),
	}));
}

function matchesKnownStaticIssue(failure, entry) {
	const sourceMatches =
		failure.source === entry.source ||
		failure.source.startsWith(`${entry.source}:`);
	return sourceMatches && failure.target === entry.target;
}

export function runStaticCheck({
	publicDir = PUBLIC_DIR,
	siteDataPath = SITE_DATA_PATH,
	homeDataPath = HOME_DATA_PATH,
	projectsDir = PROJECTS_DIR,
	strict = false,
	knownIssues = KNOWN_STATIC_ISSUES,
} = {}) {
	const rawFailures = [];
	const failures = rawFailures;
	const siteRel = path.relative(ROOT, siteDataPath);
	const homeRel = path.relative(ROOT, homeDataPath);

	const siteData = loadTsModule(siteDataPath);
	const homeData = loadTsModule(homeDataPath);
	const projects = loadProjects(projectsDir);

	const checkLocalAsset = (source, assetPath) => {
		if (typeof assetPath !== 'string' || assetPath.trim() === '') {
			failures.push({
				source,
				target: String(assetPath),
				reason: 'Asset path must be a non-empty string',
			});
			return;
		}
		if (!assetPath.startsWith('/')) {
			failures.push({
				source,
				target: assetPath,
				reason: 'Asset path must start with "/"',
			});
			return;
		}
		const resolvedPublic = path.resolve(publicDir);
		const resolvedAsset = path.resolve(resolvedPublic, assetPath.slice(1));
		if (
			resolvedAsset !== resolvedPublic &&
			!resolvedAsset.startsWith(`${resolvedPublic}${path.sep}`)
		) {
			failures.push({
				source,
				target: assetPath,
				reason: 'Asset path escapes public/ directory',
			});
			return;
		}
		if (!fs.existsSync(resolvedAsset) || !fs.statSync(resolvedAsset).isFile()) {
			failures.push({
				source,
				target: assetPath,
				reason: `File does not exist under public/ (${path.relative(ROOT, resolvedAsset)})`,
			});
			return;
		}
		const magic = validateMagicBytes(resolvedAsset);
		if (!magic.ok) {
			failures.push({
				source,
				target: assetPath,
				reason: magic.reason,
			});
		}
	};

	const checkedAssets = new Set();
	const checkLocalAssetOnce = (source, assetPath) => {
		const key = `${source}::${assetPath}`;
		if (checkedAssets.has(key)) return;
		checkedAssets.add(key);
		checkLocalAsset(source, assetPath);
	};

	// 1. Check RESUME_PATH from src/data/site.ts
	checkLocalAssetOnce(siteRel, siteData.RESUME_PATH);

	// 2. Check project assets: images, mediaMeta.*.poster, docs
	for (const project of projects) {
		const { data, file } = project;
		for (const imgPath of data.images || []) {
			checkLocalAssetOnce(file, imgPath);
		}
		if (data.mediaMeta && typeof data.mediaMeta === 'object') {
			for (const [mediaKey, meta] of Object.entries(data.mediaMeta)) {
				if (meta && meta.poster !== undefined && meta.poster !== '') {
					checkLocalAssetOnce(
						`${file} (mediaMeta[${mediaKey}].poster)`,
						meta.poster
					);
				}
			}
		}
		for (const docPath of data.docs || []) {
			checkLocalAssetOnce(file, docPath);
		}
	}

	// 3. Validate URLs in site.ts, home.ts, and projects/*.json
	const checkUrl = (source, url, opts) => {
		const result = validateUrlSyntax(url, opts);
		if (!result.ok) {
			failures.push({
				source,
				target: String(url),
				reason: result.reason,
			});
		}
	};

	checkUrl(siteRel, siteData.SITE_URL);
	for (const social of siteData.socials || []) {
		checkUrl(siteRel, social.href, { allowMailto: true });
	}
	for (const role of siteData.experience || []) {
		if (role.orgUrl !== undefined && role.orgUrl !== '') {
			checkUrl(siteRel, role.orgUrl);
		}
	}
	for (const pub of siteData.publications || []) {
		for (const link of pub.links || []) {
			checkUrl(siteRel, link.href);
		}
	}
	if (siteData.research?.labUrl) {
		checkUrl(siteRel, siteData.research.labUrl);
	}

	if (homeData.hero?.findingLink?.href) {
		checkUrl(homeRel, homeData.hero.findingLink.href, { allowInternal: true });
	}
	for (const entry of homeData.ledger || []) {
		for (const link of entry.links || []) {
			checkUrl(homeRel, link.href, {
				allowInternal: !link.external,
			});
		}
	}

	for (const project of projects) {
		for (const field of ['link', 'website', 'github']) {
			const val = project.data[field];
			if (val !== undefined && val !== '') {
				checkUrl(project.file, val);
			}
		}
	}

	// 4. Flag unresolved TODO comments adjacent to external URLs
	rawFailures.push(...findTodoAdjacentUrls(siteDataPath));
	rawFailures.push(...findTodoAdjacentUrls(homeDataPath));

	if (strict || !knownIssues || knownIssues.length === 0) {
		return {
			checkedAssets: checkedAssets.size,
			checkedProjects: projects.length,
			failures: rawFailures,
			warnings: [],
			resolvedKnownIssues: [],
		};
	}

	const activeFailures = [];
	const warnings = [];
	const matchedKnown = new Set();

	for (const failure of rawFailures) {
		const idx = knownIssues.findIndex(entry =>
			matchesKnownStaticIssue(failure, entry)
		);
		if (idx !== -1) {
			matchedKnown.add(idx);
			warnings.push(failure);
		} else {
			activeFailures.push(failure);
		}
	}

	const resolvedKnownIssues = knownIssues.filter(
		(_, idx) => !matchedKnown.has(idx)
	);

	return {
		checkedAssets: checkedAssets.size,
		checkedProjects: projects.length,
		failures: activeFailures,
		warnings,
		resolvedKnownIssues,
	};
}

function getFreePort() {
	return new Promise((resolve, reject) => {
		const server = net.createServer();
		server.unref();
		server.on('error', reject);
		server.listen(0, '127.0.0.1', () => {
			const address = server.address();
			const port = typeof address === 'object' && address ? address.port : 0;
			server.close(() => resolve(port));
		});
	});
}

async function waitForServer(baseUrl, child, timeoutMs = 30_000) {
	const deadline = Date.now() + timeoutMs;
	let exited = false;
	let exitCode = null;
	child.once('exit', code => {
		exited = true;
		exitCode = code;
	});

	while (Date.now() < deadline) {
		if (exited) {
			throw new Error(
				`Next.js server exited prematurely with code ${exitCode}`
			);
		}
		try {
			const res = await fetch(`${baseUrl}/`, {
				redirect: 'manual',
				signal: AbortSignal.timeout(2_000),
			});
			if (res.status > 0) return;
		} catch {
			// Server not ready yet
		}
		await new Promise(r => setTimeout(r, 250));
	}
	throw new Error(`Timed out waiting for Next.js server at ${baseUrl}`);
}

export function parseSitemapRoutes(sitemapPath = SITEMAP_PATH) {
	if (!fs.existsSync(sitemapPath)) {
		throw new Error(
			`Missing ${path.relative(ROOT, sitemapPath)}. Run "npm run build" first.`
		);
	}
	const xml = fs.readFileSync(sitemapPath, 'utf8');
	const routes = [];
	const locRe = /<loc>([^<]+)<\/loc>/gi;
	let match;
	while ((match = locRe.exec(xml)) !== null) {
		const parsed = new URL(match[1].trim());
		const pathname = parsed.pathname || '/';
		routes.push(pathname === '/' ? '/' : pathname.replace(/\/+$/, ''));
	}
	return routes;
}

function stripTagBlocks(html, tagName) {
	const lower = html.toLowerCase();
	const openPrefix = `<${tagName}`;
	const closePrefix = `</${tagName}`;
	let out = '';
	let pos = 0;

	while (pos < html.length) {
		const start = lower.indexOf(openPrefix, pos);
		if (start === -1) {
			out += html.slice(pos);
			break;
		}
		const afterName = lower[start + openPrefix.length];
		if (afterName !== undefined && !/[\s>/]/.test(afterName)) {
			out += html.slice(pos, start + openPrefix.length);
			pos = start + openPrefix.length;
			continue;
		}
		out += html.slice(pos, start);
		const openEnd = lower.indexOf('>', start + openPrefix.length);
		if (openEnd === -1) {
			break;
		}
		let searchPos = openEnd + 1;
		let closeEnd = -1;
		while (searchPos < html.length) {
			const closeStart = lower.indexOf(closePrefix, searchPos);
			if (closeStart === -1) break;
			const afterClose = lower[closeStart + closePrefix.length];
			if (afterClose === undefined || /[\s>]/.test(afterClose)) {
				const gt = lower.indexOf('>', closeStart + closePrefix.length);
				closeEnd = gt === -1 ? html.length : gt + 1;
				break;
			}
			searchPos = closeStart + closePrefix.length;
		}
		if (closeEnd === -1) {
			break;
		}
		pos = closeEnd;
	}

	return out;
}

export function extractHtmlIdsAndLinks(html) {
	const cleaned = stripTagBlocks(stripTagBlocks(html, 'script'), 'style');

	const ids = new Set();
	const idRe = /\bid\s*=\s*(?:"([^"]+)"|'([^']+)'|([^\s>]+))/gi;
	let match;
	while ((match = idRe.exec(cleaned)) !== null) {
		const idVal = match[1] ?? match[2] ?? match[3];
		if (idVal) ids.add(idVal);
	}

	const hrefs = [];
	const anchorRe = /<a\b[^>]*?\bhref\s*=\s*(?:"([^"]*)"|'([^']*)')/gi;
	while ((match = anchorRe.exec(cleaned)) !== null) {
		const raw = (match[1] ?? match[2] ?? '').replace(/&amp;/g, '&').trim();
		if (raw) hrefs.push(raw);
	}

	return { ids, hrefs };
}

function normalizeInternalPath(pathname) {
	if (!pathname || pathname === '/') return '/';
	return pathname.replace(/\/+$/, '');
}

async function verifyPdfEndpoint(
	baseUrl,
	endpointPath,
	failures,
	{ expectRedirectTo } = {}
) {
	const source = 'next.config.mjs / built-server';
	let currentPath = endpointPath;

	if (expectRedirectTo) {
		const redirectRes = await fetch(`${baseUrl}${endpointPath}`, {
			redirect: 'manual',
			signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
		});
		if (redirectRes.status < 300 || redirectRes.status >= 400) {
			failures.push({
				source,
				target: endpointPath,
				reason: `Expected 3xx redirect to ${expectRedirectTo}, got HTTP ${redirectRes.status}`,
			});
			return;
		}
		const location = redirectRes.headers.get('location') || '';
		const resolvedLocation = location.startsWith('http')
			? new URL(location).pathname
			: location;
		if (resolvedLocation !== expectRedirectTo) {
			failures.push({
				source,
				target: endpointPath,
				reason: `Expected redirect location "${expectRedirectTo}", got "${location}"`,
			});
			return;
		}
		currentPath = resolvedLocation;
	}

	const res = await fetch(`${baseUrl}${currentPath}`, {
		redirect: 'manual',
		signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
	});
	if (res.status !== 200) {
		failures.push({
			source,
			target: endpointPath,
			reason: `Expected HTTP 200 at ${currentPath}, got HTTP ${res.status}`,
		});
		return;
	}

	const nosniff = (
		res.headers.get('x-content-type-options') || ''
	).toLowerCase();
	if (nosniff !== 'nosniff') {
		failures.push({
			source,
			target: endpointPath,
			reason: `Expected X-Content-Type-Options: nosniff, got "${nosniff || '(missing)'}"`,
		});
	}

	const contentType = (res.headers.get('content-type') || '').toLowerCase();
	if (!contentType.startsWith('application/pdf')) {
		failures.push({
			source,
			target: endpointPath,
			reason: `Expected Content-Type: application/pdf, got "${contentType || '(missing)'}"`,
		});
	}

	const buf = Buffer.from(await res.arrayBuffer());
	if (buf.length < 5 || buf.subarray(0, 5).toString('ascii') !== '%PDF-') {
		failures.push({
			source,
			target: endpointPath,
			reason: `Response body does not start with %PDF- magic bytes (detected ${detectBinaryFormat(buf.subarray(0, 16))})`,
		});
	}
}

export async function runRoutesCheck() {
	const nextDir = path.join(ROOT, '.next');
	if (!fs.existsSync(nextDir)) {
		return {
			checkedRoutes: 0,
			failures: [
				{
					source: '.next',
					target: 'next build',
					reason:
						'Build output .next/ not found. Run "npm run build" before "npm run verify:routes".',
				},
			],
		};
	}

	const siteData = loadTsModule(SITE_DATA_PATH);
	const siteOrigin = new URL(siteData.SITE_URL).origin;
	const routes = parseSitemapRoutes(SITEMAP_PATH);
	const failures = [];

	if (routes.length === 0) {
		failures.push({
			source: 'public/sitemap.xml',
			target: 'sitemap.xml',
			reason: 'No <loc> routes found in public/sitemap.xml',
		});
		return { checkedRoutes: 0, failures };
	}

	const port = await getFreePort();
	const baseUrl = `http://127.0.0.1:${port}`;
	const nextBin = path.join(ROOT, 'node_modules/next/dist/bin/next');
	const stderrChunks = [];

	const serverProc = spawn(
		process.execPath,
		[nextBin, 'start', '-H', '127.0.0.1', '-p', String(port)],
		{
			cwd: ROOT,
			env: { ...process.env, NODE_ENV: 'production' },
			stdio: ['ignore', 'ignore', 'pipe'],
		}
	);
	serverProc.stderr.on('data', chunk => stderrChunks.push(chunk.toString()));

	try {
		await waitForServer(baseUrl, serverProc);

		const pageData = new Map();

		// 1. Fetch every route in sitemap.xml and assert HTTP 200
		for (const route of routes) {
			const res = await fetch(`${baseUrl}${route}`, {
				redirect: 'manual',
				signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
			});
			if (res.status !== 200) {
				failures.push({
					source: 'public/sitemap.xml',
					target: route,
					reason: `Expected HTTP 200, got HTTP ${res.status}`,
				});
				continue;
			}
			const html = await res.text();
			pageData.set(route, extractHtmlIdsAndLinks(html));
		}

		// 2. Verify all internal links and #fragment anchors on every rendered route
		const extraPathCache = new Map();

		for (const [route, { hrefs }] of pageData.entries()) {
			for (const href of hrefs) {
				let targetPath = route;
				let fragment = '';

				if (href.startsWith('#')) {
					fragment = href.slice(1);
				} else if (href.startsWith('/')) {
					const parsed = new URL(href, baseUrl);
					targetPath = normalizeInternalPath(parsed.pathname);
					fragment = parsed.hash ? parsed.hash.slice(1) : '';
				} else if (/^https?:\/\//i.test(href)) {
					let parsed;
					try {
						parsed = new URL(href);
					} catch {
						continue;
					}
					if (parsed.origin !== siteOrigin) {
						continue;
					}
					targetPath = normalizeInternalPath(parsed.pathname);
					fragment = parsed.hash ? parsed.hash.slice(1) : '';
				} else {
					continue;
				}

				if (fragment) {
					try {
						fragment = decodeURIComponent(fragment);
					} catch {
						// Keep raw fragment if not valid percent-encoding
					}
				}

				if (pageData.has(targetPath)) {
					if (fragment && !pageData.get(targetPath).ids.has(fragment)) {
						failures.push({
							source: route,
							target: href,
							reason: `Anchor "#${fragment}" not found on route "${targetPath}"`,
						});
					}
					continue;
				}

				// Non-sitemap internal path (e.g., PDF or static asset)
				if (!extraPathCache.has(targetPath)) {
					const res = await fetch(`${baseUrl}${targetPath}`, {
						redirect: 'follow',
						signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
					});
					const contentType = (
						res.headers.get('content-type') || ''
					).toLowerCase();
					let ids = null;
					if (res.status === 200 && contentType.includes('text/html')) {
						const html = await res.text();
						ids = extractHtmlIdsAndLinks(html).ids;
					}
					extraPathCache.set(targetPath, { status: res.status, ids });
				}

				const cached = extraPathCache.get(targetPath);
				if (cached.status !== 200) {
					failures.push({
						source: route,
						target: href,
						reason: `Internal link target "${targetPath}" returned HTTP ${cached.status}`,
					});
				} else if (fragment && cached.ids && !cached.ids.has(fragment)) {
					failures.push({
						source: route,
						target: href,
						reason: `Anchor "#${fragment}" not found on route "${targetPath}"`,
					});
				}
			}
		}

		// 3. Verify PDF endpoints and legacy resume redirect
		const resumePath = siteData.RESUME_PATH || '/resume-rohan-jain.pdf';
		await verifyPdfEndpoint(baseUrl, resumePath, failures);
		await verifyPdfEndpoint(baseUrl, '/docs/SER_Paper.pdf', failures);
		await verifyPdfEndpoint(baseUrl, '/resume-rohanjain.pdf', failures, {
			expectRedirectTo: resumePath,
		});

		return {
			checkedRoutes: routes.length,
			failures,
		};
	} catch (err) {
		const stderr = stderrChunks.join('').trim();
		throw new Error(
			stderr ? `${err.message}\nServer stderr:\n${stderr}` : err.message
		);
	} finally {
		if (serverProc.exitCode === null && serverProc.signalCode === null) {
			await new Promise(resolve => {
				let settled = false;
				const done = () => {
					if (settled) return;
					settled = true;
					clearTimeout(timer);
					resolve();
				};
				const timer = setTimeout(() => {
					if (serverProc.exitCode === null && serverProc.signalCode === null) {
						try {
							serverProc.kill('SIGKILL');
						} catch {
							// Process may have exited concurrently
						}
					}
					done();
				}, 3_000);
				timer.unref?.();
				serverProc.once('exit', done);
				try {
					serverProc.kill('SIGTERM');
				} catch {
					done();
				}
			});
		}
	}
}

export function isAllowlistedHost(
	urlString,
	allowlist = BOT_BLOCKING_ALLOWLIST
) {
	let hostname;
	try {
		hostname = new URL(urlString).hostname.toLowerCase();
	} catch {
		return false;
	}
	return allowlist.some(
		domain => hostname === domain || hostname.endsWith(`.${domain}`)
	);
}

export async function checkOutboundUrl(
	url,
	{
		timeoutMs = REQUEST_TIMEOUT_MS,
		maxRetries = MAX_RETRIES,
		allowlist = BOT_BLOCKING_ALLOWLIST,
		fetchImpl = fetch,
	} = {}
) {
	const allowlisted = isAllowlistedHost(url, allowlist);
	let lastError = null;

	for (let attempt = 0; attempt <= maxRetries; attempt++) {
		try {
			let res = await fetchImpl(url, {
				method: 'HEAD',
				redirect: 'follow',
				headers: { 'User-Agent': USER_AGENT },
				signal: AbortSignal.timeout(timeoutMs),
			});

			if (HEAD_FALLBACK_STATUSES.has(res.status)) {
				res = await fetchImpl(url, {
					method: 'GET',
					redirect: 'follow',
					headers: { 'User-Agent': USER_AGENT },
					signal: AbortSignal.timeout(timeoutMs),
				});
			}

			if (res.status >= 200 && res.status < 300) {
				return { ok: true, status: res.status };
			}

			if (allowlisted && BOT_BLOCK_STATUSES.has(res.status)) {
				return {
					ok: true,
					status: res.status,
					allowlisted: true,
				};
			}

			if (RETRYABLE_STATUSES.has(res.status) && attempt < maxRetries) {
				lastError = `HTTP ${res.status}`;
				await new Promise(r => setTimeout(r, 500 * (attempt + 1)));
				continue;
			}

			return { ok: false, reason: `HTTP ${res.status}` };
		} catch (err) {
			const causeCode = err?.cause?.code;
			const isTimeout =
				err?.name === 'TimeoutError' || err?.name === 'AbortError';
			const reason = isTimeout
				? `Timed out after ${timeoutMs}ms`
				: causeCode
					? `${causeCode}: ${err.message}`
					: err?.message || String(err);

			lastError = reason;

			// Do not retry permanent DNS resolution failures.
			if (causeCode === 'ENOTFOUND' || causeCode === 'EAI_NONAME') {
				return { ok: false, reason };
			}

			if (attempt < maxRetries) {
				await new Promise(r => setTimeout(r, 500 * (attempt + 1)));
				continue;
			}
			return { ok: false, reason };
		}
	}

	return { ok: false, reason: lastError || 'Unknown network error' };
}

export async function runLinksCheck(options = {}) {
	const urls = options.urls || collectExternalUrls();
	const failures = [];
	const allowlistedHits = [];

	let cursor = 0;
	const worker = async () => {
		while (cursor < urls.length) {
			const current = urls[cursor++];
			const result = await checkOutboundUrl(current.url, options);
			if (!result.ok) {
				failures.push({
					source: current.sources.join(', '),
					target: current.url,
					reason: result.reason,
				});
			} else if (result.allowlisted) {
				allowlistedHits.push({
					url: current.url,
					status: result.status,
				});
			}
		}
	};

	const concurrency = Math.min(
		options.concurrency || LINK_CONCURRENCY,
		Math.max(1, urls.length)
	);
	await Promise.all(Array.from({ length: concurrency }, () => worker()));

	return {
		checkedUrls: urls.length,
		allowlistedHits,
		failures,
	};
}

function parseCliArgs(argv) {
	let mode = null;
	let strict = false;
	for (const arg of argv) {
		if (arg === '--strict') {
			strict = true;
		} else if (arg.startsWith('--mode=')) {
			mode = arg.slice('--mode='.length);
		} else if (!arg.startsWith('-') && !mode) {
			mode = arg;
		}
	}
	return { mode, strict };
}

async function main() {
	const { mode, strict } = parseCliArgs(process.argv.slice(2));
	if (!mode || !['static', 'routes', 'links'].includes(mode)) {
		console.error(
			'Usage: node scripts/verify-integrity.mjs <static|routes|links> [--strict]'
		);
		process.exit(1);
	}

	if (mode === 'static') {
		const result = runStaticCheck({ strict });
		for (const warning of result.warnings) {
			logInfo(
				`WARN [baseline] [${warning.source}] ${warning.target}: ${warning.reason}`
			);
		}
		for (const resolved of result.resolvedKnownIssues) {
			logInfo(
				`INFO [baseline] Resolved entry can be removed from KNOWN_STATIC_ISSUES: [${resolved.source}] ${resolved.target}`
			);
		}
		if (result.failures.length > 0) {
			for (const failure of result.failures) {
				logFailure(failure);
			}
			console.error(
				`Static verification failed with ${result.failures.length} error(s) across ${result.checkedAssets} asset check(s) and ${result.checkedProjects} project(s).`
			);
			process.exit(1);
		}
		const warningNote =
			result.warnings.length > 0
				? `, ${result.warnings.length} grandfathered warning(s)`
				: '';
		logInfo(
			`Static verification passed (${result.checkedAssets} asset check(s), ${result.checkedProjects} project(s)${warningNote}).`
		);
		return;
	}

	if (mode === 'routes') {
		const result = await runRoutesCheck();
		if (result.failures.length > 0) {
			for (const failure of result.failures) {
				logFailure(failure);
			}
			console.error(
				`Route verification failed with ${result.failures.length} error(s) across ${result.checkedRoutes} route(s).`
			);
			process.exit(1);
		}
		logInfo(
			`Route verification passed (${result.checkedRoutes} sitemap route(s), internal anchors, and PDF endpoints).`
		);
		return;
	}

	if (mode === 'links') {
		const result = await runLinksCheck();
		for (const hit of result.allowlistedHits) {
			logInfo(`ALLOWLIST [${hit.status}] ${hit.url} (known bot-blocking host)`);
		}
		if (result.failures.length > 0) {
			for (const failure of result.failures) {
				logFailure(failure);
			}
			console.error(
				`Outbound link verification failed with ${result.failures.length} error(s) across ${result.checkedUrls} external URL(s).`
			);
			process.exit(1);
		}
		logInfo(
			`Outbound link verification passed (${result.checkedUrls} external URL(s)).`
		);
	}
}

const isDirectRun =
	process.argv[1] &&
	path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectRun) {
	main().catch(err => {
		console.error(`Integrity verification crashed: ${err.message}`);
		process.exit(1);
	});
}
