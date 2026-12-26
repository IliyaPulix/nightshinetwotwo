// Makes the finished website in dist/ : same page, compressed. Upload the CONTENTS of dist/ to the web host.
//   npm install      (once)
//   npm run build    (after every change)
import { createRequire } from 'node:module';
import { createHash } from 'node:crypto';
import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

// The website's address, e.g. 'https://www.example.com.au' (no slash at the end). Fill this in before launch:
// Google's main-address tag, the site map and the picture shown on shared links all need it.
const SITE_URL = '';

const esbuild = createRequire(import.meta.url)('esbuild');
const read = (f) => readFileSync(new URL(f, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const out = new URL('dist/', import.meta.url);
const put = (f, s) => writeFileSync(new URL(f, out), s);
const small = (code, loader) => esbuild.transformSync(code, { loader, minify: true, target: loader === 'js' ? 'es2020' : ['chrome100', 'safari15', 'firefox100'], legalComments: 'none' }).code.trim();
const swap = (s, from, to) => { if (s.split(from).length !== 2) throw new Error('expected exactly once in index.html: ' + from); return s.replace(from, () => to); };

mkdirSync(new URL('media/', out), { recursive: true });

const js = small(read('script.js'), 'js'), css = small(read('styles.css'), 'css');
put('script.js', js);   // files are always overwritten in place, never deleted; the ?v= part changes with the script, so visitors never get an old copy
const jsName = `script.js?v=${createHash('sha256').update(js).digest('hex').slice(0, 10)}`;

let html = read('index.html');
html = swap(html, html.match(/<link rel="stylesheet" href="styles\.css[^"]*" \/>/)[0], `<style>${css}</style>`);   // in the page itself: one trip less before anything shows
html = swap(html, html.match(/src="script\.js[^"]*"/)[0], `src="${jsName}"`);
if (SITE_URL) {
  html = swap(html, 'content="assets/share.jpg"', `content="${SITE_URL}/assets/share.jpg"`);
  html = swap(html, '"@type": "AutomotiveBusiness",', `"@type": "AutomotiveBusiness", "@id": "${SITE_URL}/#business", "url": "${SITE_URL}/", "image": "${SITE_URL}/assets/share.jpg",`);
  html = html.replace(/<!-- site-url:.*?-->/, `<link rel="canonical" href="${SITE_URL}/" />\n<meta property="og:url" content="${SITE_URL}/" />`);
  put('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${SITE_URL}/</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod></url></urlset>\n`);
}
html = html.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/, (_, a, b, c) => a + JSON.stringify(JSON.parse(b)) + c);
html = html.replace(/<!--[\s\S]*?-->/g, '').replace(/\s*\n\s*/g, '\n').trim();
put('index.html', html);
put('robots.txt', 'User-agent: *\nAllow: /\n' + (SITE_URL ? `\nSitemap: ${SITE_URL}/sitemap.xml\n` : ''));

cpSync(new URL('assets/', import.meta.url), new URL('assets/', out), { recursive: true });
const media = [...new Set([...html.matchAll(/media\/[\w.-]+/g)].map((m) => m[0]))];   // only what the page uses
media.forEach((f) => cpSync(new URL(f, import.meta.url), new URL(f, out)));

// Compression and caching, for the two common kinds of host (each ignores the other's file).
put('_headers', `/assets/*\n  Cache-Control: public, max-age=2592000\n/media/*\n  Cache-Control: public, max-age=2592000\n/*.js\n  Cache-Control: public, max-age=31536000, immutable\n/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n`);
put('.htaccess', `AddType video/mp4 .mp4\nAddType image/webp .webp\n<IfModule mod_deflate.c>\n  AddOutputFilterByType DEFLATE text/html text/css text/javascript application/javascript image/svg+xml application/xml text/plain\n</IfModule>\n<IfModule mod_expires.c>\n  ExpiresActive On\n  ExpiresByType text/html "access"\n  ExpiresByType text/javascript "access plus 1 year"\n  ExpiresByType application/javascript "access plus 1 year"\n  ExpiresByType image/webp "access plus 30 days"\n  ExpiresByType image/jpeg "access plus 30 days"\n  ExpiresByType image/png "access plus 30 days"\n  ExpiresByType image/svg+xml "access plus 30 days"\n  ExpiresByType video/mp4 "access plus 30 days"\n</IfModule>\n<IfModule mod_headers.c>\n  Header set X-Content-Type-Options "nosniff"\n  Header set Referrer-Policy "strict-origin-when-cross-origin"\n</IfModule>\n`);
console.log(`dist/ ready: page ${(html.length / 1024).toFixed(0)} KB, script ${(js.length / 1024).toFixed(0)} KB, media: ${media.join(', ')}${SITE_URL ? '' : '\nNOTE: SITE_URL in build.mjs is still empty.'}`);
