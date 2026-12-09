// Turns the Astro build (dist/) into the folder we hand to the client: "Prominance UPVC website handover".
//
//   npm run handover        (= astro build, then this script)
//
// What the folder is: plain static files that work from ANY place:
//   - double-clicked on a computer (file://), and
//   - uploaded to the root of any web hosting.
// To get there, this script
//   1. makes every internal link/asset path relative to the page that uses it (no leading "/"),
//   2. bundles the page scripts as classic scripts (browsers refuse ES-module scripts opened from a disk),
//   3. when opened from a disk, points folder links ("windows/casement/") at their index.html,
//   4. drops the build's redirect stub pages and Netlify files; the old-URL redirects go to .htaccess instead.
import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const out = path.join(root, 'Prominance UPVC website handover');

if (!fs.existsSync(path.join(dist, 'index.html'))) throw new Error('Run "astro build" first (dist/ is missing).');
// empty the folder rather than delete it (Windows refuses to delete a folder another program has open)
fs.mkdirSync(out, { recursive: true });
for (const e of fs.readdirSync(out)) fs.rmSync(path.join(out, e), { recursive: true, force: true });
fs.cpSync(dist, out, { recursive: true });
fs.rmSync(path.join(out, '_redirects'), { force: true });

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));
/** remove every folder that has nothing in it, at any depth */
function pruneEmptyDirs(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) if (e.isDirectory()) pruneEmptyDirs(path.join(dir, e.name));
  if (dir !== out && fs.readdirSync(dir).length === 0) fs.rmdirSync(dir);
}
const slash = (p) => p.split(path.sep).join('/');

/* ---------- 1. redirect stubs -> .htaccess rules, then delete the stubs ---------- */
const legacy = []; // [old folder, where it pointed]
const stubTarget = new Map(); // "/resources/faqs/what-is-upvc/" -> "/resources/faqs/#what-is-upvc"

for (const f of walk(out).filter((f) => f.endsWith('.html'))) {
  const html = fs.readFileSync(f, 'utf8');
  const m = html.match(/http-equiv="refresh"\s+content="0;\s*url=([^"]+)"/i);
  if (!m) continue;
  const rel = slash(path.relative(out, path.dirname(f)));
  stubTarget.set(`/${rel}/`, m[1]);
  legacy.push([rel, m[1]]);
  fs.rmSync(f);
}
pruneEmptyDirs(out); // folders the redirect stubs left empty

/* ---------- 1b. every page except the home page becomes a named file ----------
   windows/casement/index.html -> windows/casement.html, contact/index.html -> contact.html, ...  */
const pageMap = new Map(); // "/windows/casement/" -> "/windows/casement.html"
for (const f of walk(out).filter((f) => f.endsWith('index.html'))) {
  const rel = slash(path.relative(out, path.dirname(f)));
  if (rel) pageMap.set(`/${rel}/`, `/${rel}.html`);
}
/** an internal address (with any #hash / ?query) -> the address of the named file */
const resolveRoute = (u) => {
  const [, pathPart, rest] = u.match(/^([^?#]*)(.*)$/);
  const stub = stubTarget.get(pathPart); // a removed redirect page: go where it pointed
  if (stub) return resolveRoute(stub);
  const to = pageMap.get(pathPart);
  return to ? to + rest : u;
};

/* ---------- 2. scripts: ES modules -> classic scripts ---------- */
const jsOut = new Map(); // entry key -> output file name (in _astro)
async function bundle(key, { entry, source }) {
  if (jsOut.has(key)) return jsOut.get(key);
  const name = entry ? path.basename(entry).replace(/\.js$/, '.classic.js') : `inline-${createHash('sha1').update(source).digest('hex').slice(0, 8)}.js`;
  const result = await build({
    ...(entry ? { entryPoints: [path.join(dist, entry)] } : { stdin: { contents: source, resolveDir: dist, loader: 'js' } }),
    bundle: true,
    format: 'iife',
    platform: 'browser',
    target: 'es2020',
    minify: true,
    write: false,
    legalComments: 'none',
    logLevel: 'warning',
    define: { 'import.meta.url': 'document.baseURI', 'import.meta.resolve': 'undefined' },
  });
  let code = result.outputFiles[0].text;
  // Vite's preload helper builds absolute "/"+path URLs; make them follow the page's own root instead
  code = code.replace(/return`\/`\+(\w)/g, 'return(window.__R||`/`)+$1');
  fs.writeFileSync(path.join(out, '_astro', name), code);
  jsOut.set(key, name);
  return name;
}

/* ---------- 3. HTML + CSS: relative paths ---------- */
// The window designer paints these small pictures into WebGL; a browser will not do that with files opened from a disk,
// so they travel inside the page as data: URIs (a few KB each).
const EMBED = /^\s(?:data-photo|data-cw-handle|data-cw-plate|data-cw-lever)=$/;
const MIME = { '.webp': 'image/webp', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.avif': 'image/avif' };
function dataUri(u) {
  const file = path.join(out, decodeURIComponent(u.split(/[?#]/)[0]));
  const mime = MIME[path.extname(file).toLowerCase()];
  if (!mime || !fs.existsSync(file) || fs.statSync(file).size > 80_000) return null;
  return `data:${mime};base64,${fs.readFileSync(file).toString('base64')}`;
}

const relRoot = (depth) => (depth ? '../'.repeat(depth) : './');
const toRel = (u, R) => {
  u = resolveRoute(u); // a link to a page folder or a removed redirect page -> the named page file
  return u === '/' ? R : R + u.slice(1); // u starts with a single "/"
};
const isRootPath = (u) => u.startsWith('/') && !u.startsWith('//');

function fixCss(css, R) {
  return css.replace(/url\(\s*(&quot;|["']?)(\/(?!\/)[^)"'&\s]*)/g, (_, q, u) => `url(${q}${toRel(u, R)}`);
}

const FIX_LINKS = `function f(a){var h=a.getAttribute('href');if(!h||h.charAt(0)==='#'||/^[a-z][a-z0-9+.-]*:/i.test(h))return;var m=h.match(/^([^?#]*)(.*)$/);if(m[1]&&m[1].slice(-1)==='/')a.setAttribute('href',m[1]+'index.html'+m[2])}
document.addEventListener('DOMContentLoaded',function(){var l=document.querySelectorAll('a[href]');for(var i=0;i<l.length;i++)f(l[i])});
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(a)f(a)},true);`;

function headScript(R, is404) {
  const lines = [`window.__R=${JSON.stringify(R)};`];
  if (is404) {
    // The 404 page is served at any depth (/nothing/here/), so it uses <base href="/">; from a disk it uses its own folder.
    lines.push(`if(location.protocol==='file:')document.querySelector('base').setAttribute('href',location.href.replace(/[?#].*$/,'').replace(/[^/]*$/,''));`);
    lines.push(`document.addEventListener('DOMContentLoaded',function(){var l=document.querySelectorAll('a[href^="#"]');for(var i=0;i<l.length;i++)l[i].setAttribute('href',location.href.replace(/#.*$/,'')+l[i].getAttribute('href'))});`);
  }
  lines.push(`(function(){if(location.protocol!=='file:')return;${FIX_LINKS}})();`);
  return `<script>${lines.join('')}</script>`;
}

for (const f of walk(out).filter((f) => f.endsWith('.html'))) {
  const relPath = slash(path.relative(out, f));
  const is404 = relPath === '404.html';
  const newRel = pageMap.get(`/${relPath.replace(/index\.html$/, '')}`)?.slice(1) ?? relPath;
  const R = relRoot(newRel.split('/').length - 1);
  let html = fs.readFileSync(f, 'utf8');

  // keep <script> blocks aside while the markup is rewritten
  const blocks = [];
  html = html.replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/g, (all, attrs, body) => {
    blocks.push({ attrs, body });
    return `\u0000${blocks.length - 1}\u0000`;
  });

  html = html.replace(/<link\b[^>]*rel="modulepreload"[^>]*>\s*/g, '');
  html = html.replace(/(<link\b[^>]*rel="stylesheet"[^>]*?)\s+crossorigin(?:="[^"]*")?/g, '$1');
  html = html.replace(/(\s(?:srcset|imagesrcset)=)"([^"]*)"/g, (_, a, v) =>
    `${a}"${v.split(',').map((part) => { const p = part.trim(); return isRootPath(p) ? toRel(p.split(/\s+/)[0], R) + p.slice(p.split(/\s+/)[0].length) : p; }).join(', ')}"`);
  html = html.replace(/(\s[\w:-]+=)"(\/(?!\/)[^"]*)"/g, (_, a, u) => `${a}"${EMBED.test(a) ? dataUri(u) ?? toRel(u, R) : toRel(u, R)}"`);
  html = html.replace(/(\s[\w:-]+=)'([^']*)'/g, (_, a, v) => `${a}'${v.replace(/(["']|&quot;)(\/(?!\/)[^"'&\s]*)/g, (m, q, u) => (/^\/[\w_.-]/.test(u) ? q + toRel(u, R) : m))}'`);
  // a custom property such as --img:url(...) is resolved against the stylesheet that uses it (in _astro/), not the page
  html = html.replace(/(--[\w-]+\s*:\s*url\(\s*(?:&quot;|["']?))(\/(?!\/)[^)"'&\s]*)/g, (_, pre, u) => pre + toRel(u, '../'));
  html = fixCss(html, R);

  const scripts = [];
  for (let i = 0; i < blocks.length; i++) {
    const { attrs, body } = blocks[i];
    if (/type="module"/.test(attrs)) {
      const src = attrs.match(/src="([^"]+)"/)?.[1];
      const name = src
        ? await bundle(src, { entry: src.replace(/^\//, '') })
        : await bundle(`inline:${body}`, { source: body });
      scripts[i] = `<script defer src="${R}_astro/${name}"></script>`;
    } else {
      scripts[i] = `<script${attrs}>${body}</script>`;
    }
  }
  html = html.replace(/\u0000(\d+)\u0000/g, (_, i) => scripts[+i]);

  const base = is404 ? '<base href="/">' : '';
  html = html.replace(/<head([^>]*)>/, (m) => `${m}${base}${headScript(is404 ? './' : R, is404)}`);
  // addresses written in full (canonical, og:url, structured data) follow the new file names too
  html = html.replace(/https:\/\/prominance\.com(\/[^"'\s<>\\]*)/g, (m, u) => `https://prominance.com${resolveRoute(u)}`);
  fs.writeFileSync(path.join(out, newRel), html);
  if (newRel !== relPath) fs.rmSync(f);
}
pruneEmptyDirs(out);

for (const f of walk(path.join(out, '_astro')).filter((f) => f.endsWith('.css'))) {
  const R = relRoot(slash(path.relative(out, f)).split('/').length - 1);
  fs.writeFileSync(f, fixCss(fs.readFileSync(f, 'utf8'), R));
}

// the original ES-module files are no longer used by any page
const keep = new Set(jsOut.values());
for (const f of fs.readdirSync(path.join(out, '_astro')).filter((n) => n.endsWith('.js') && !keep.has(n))) fs.rmSync(path.join(out, '_astro', f));

/* ---------- 3b. drop build leftovers nothing refers to ---------- */
{
  const text = walk(out).filter((f) => /\.(html|css|js|xml)$/.test(f)).map((f) => fs.readFileSync(f, 'utf8')).join(' ');
  let removed = 0;
  for (const f of walk(path.join(out, '_astro'))) {
    if (/\.(html|css|js)$/.test(f) && !f.includes('fonts')) continue;
    if (!text.includes(path.basename(f))) { fs.rmSync(f); removed++; }
  }
  console.log(`Removed ${removed} unused build files`);
}

/* ---------- 4. .htaccess (optional, Apache only) ---------- */
fs.writeFileSync(
  path.join(out, '.htaccess'),
  `# Optional. Used only if the host runs Apache (most cPanel hosting); other hosts simply ignore this file.
# The website itself needs nothing from the server: it is plain HTML, CSS, JavaScript and images.

# Our own "page not found" page
ErrorDocument 404 /404.html

# The folder-style addresses (/windows/casement/) and the old prominance.com addresses -> the named page files
<IfModule mod_rewrite.c>
  RewriteEngine On
${[...pageMap].map(([from, to]) => `  RewriteRule ^${from.slice(1, -1).replace(/[.]/g, '\\.')}/?$ ${to} [R=301,L]`).join('\n')}
${legacy.map(([rel, to]) => `  RewriteRule ^${rel.replace(/[.]/g, '\\.')}/?$ ${resolveRoute(to)} [R=301,L,NE]`).join('\n')}
</IfModule>

<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css application/javascript image/svg+xml application/json
</IfModule>

<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/webp "access plus 1 year"
  ExpiresByType image/avif "access plus 1 year"
  ExpiresByType font/woff2 "access plus 1 year"
  ExpiresByType text/css "access plus 1 year"
  ExpiresByType application/javascript "access plus 1 year"
  ExpiresByType text/html "access plus 0 seconds"
</IfModule>
`,
);

// the sitemap lists only pages that exist in this folder
const sm = path.join(out, 'sitemap-0.xml');
fs.writeFileSync(
  sm,
  fs.readFileSync(sm, 'utf8').replace(/<url><loc>https:\/\/prominance\.com(\/[^<]*)<\/loc>.*?<\/url>/g, (all, p) => (p === '/' || pageMap.has(p) ? all.replace(`prominance.com${p}`, `prominance.com${resolveRoute(p)}`) : '')),
);

const pages = walk(out).filter((f) => f.endsWith('.html')).length;
console.log(`Handover ready: ${pages} pages, ${walk(out).length} files -> ${out}`);
