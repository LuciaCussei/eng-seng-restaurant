import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const outDir = path.join(root, 'dist-single');
const publicDir = path.join(root, 'public');

console.log('1/4 Building unified single-bundle app...');
execSync('npx vite build --config vite.single.config.ts', { stdio: 'inherit' });

const htmlPath = path.join(outDir, 'index.html');
let html = fs.readFileSync(htmlPath, 'utf8');

console.log('2/4 Inlining CSS and JavaScript into dist-single/index.html...');
const files = fs.readdirSync(outDir);
const cssFile = files.find((f) => f.endsWith('.css'));
const jsFile = files.find((f) => f === '__bundle.js') ?? files.find((f) => f.endsWith('.js'));

if (!jsFile) {
  throw new Error('Could not find compiled JS bundle in dist-single/');
}

const rewritePaths = (content) =>
  content
    .replaceAll('"/assets/', '"./assets/')
    .replaceAll("'/assets/", "'./assets/")
    .replaceAll('`/assets/', '`./assets/')
    .replaceAll('url(/assets/', 'url(./assets/')
    .replaceAll('"/apple-touch-icon.png"', '"./apple-touch-icon.png"')
    .replaceAll('"/pwa-192x192.png"', '"./pwa-192x192.png"')
    .replaceAll('"/pwa-512x512.png"', '"./pwa-512x512.png"')
    .replaceAll('"/pwa-maskable-512x512.png"', '"./pwa-maskable-512x512.png"');

let inlineCss = '';
if (cssFile) {
  inlineCss = rewritePaths(fs.readFileSync(path.join(outDir, cssFile), 'utf8'));
  // Remove external stylesheet link tag(s) referencing the bundled CSS
  html = html.replace(/<link[^>]+rel="stylesheet"[^>]+href="[^"]*\.css"[^>]*\/?>/gi, '');
  fs.unlinkSync(path.join(outDir, cssFile));
}

let inlineJs = rewritePaths(fs.readFileSync(path.join(outDir, jsFile), 'utf8'));
// Prevent any literal closing script tag inside strings from terminating the HTML script element
inlineJs = inlineJs.replaceAll('</script>', '<\\/script>');
// Remove external module script & modulepreload links referencing the bundled JS
html = html.replace(/<script[^>]+type="module"[^>]+src="[^"]*\.js"[^>]*><\/script>/gi, '');
html = html.replace(/<link[^>]+rel="modulepreload"[^>]*\/?>/gi, '');
fs.unlinkSync(path.join(outDir, jsFile));

// Rewrite root-absolute asset links in HTML head (preloads, icons) to relative paths
html = rewritePaths(html);

if (inlineCss) {
  html = html.replace('</head>', () => `  <style>\n${inlineCss}\n  </style>\n</head>`);
}

// Inject unified app bundle via replacement callback so `$` sequences inside minified JS stay verbatim
html = html.replace('</body>', () => `  <script type="module">\n${inlineJs}\n  </script>\n</body>`);

fs.writeFileSync(htmlPath, html, 'utf8');

// Clean up any stray temp files created by Vite
for (const entry of fs.readdirSync(outDir)) {
  if (entry.startsWith('__asset-') || entry.startsWith('__bundle-')) {
    fs.rmSync(path.join(outDir, entry), { recursive: true, force: true });
  }
}

console.log('3/4 Syncing optimized media assets...');
const assetFolders = ['optimized'];

const targetAssetsDir = path.join(outDir, 'assets');
fs.mkdirSync(targetAssetsDir, { recursive: true });
for (const folder of assetFolders) {
  const src = path.join(publicDir, 'assets', folder);
  const dst = path.join(targetAssetsDir, folder);
  if (!fs.existsSync(src)) continue;
  fs.mkdirSync(dst, { recursive: true });
  for (const name of fs.readdirSync(src)) {
    const srcFile = path.join(src, name);
    const dstFile = path.join(dst, name);
    if (!fs.existsSync(dstFile) || fs.statSync(srcFile).size !== fs.statSync(dstFile).size) {
      fs.cpSync(srcFile, dstFile, { recursive: true });
    }
  }
}

for (const icon of [
  'apple-touch-icon.png',
  'pwa-192x192.png',
  'pwa-512x512.png',
  'pwa-maskable-512x512.png',
]) {
  const src = path.join(publicDir, icon);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(outDir, icon));
  }
}

// Ensure GitHub Pages serves everything cleanly without Jekyll processing
fs.writeFileSync(path.join(outDir, '.nojekyll'), '', 'utf8');

const stat = fs.statSync(htmlPath);
console.log(
  `4/4 DONE! Single HTML file ready at dist-single/index.html (${(stat.size / 1024).toFixed(1)} KB)`,
);
