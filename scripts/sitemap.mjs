// Writes public/sitemap.xml from the project files before each build.
import fs from 'node:fs';
import path from 'node:path';

const SITE = 'https://rohan-jain.com';
const slugs = fs
	.readdirSync(path.join(process.cwd(), 'src/projects'))
	.filter(f => f.endsWith('.json'))
	.map(f => f.replace(/\.json$/, ''));
const urls = ['', '/projects', ...slugs.map(s => `/projects/${s}`)];
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${SITE}${u}</loc></url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(process.cwd(), 'public/sitemap.xml'), xml);
