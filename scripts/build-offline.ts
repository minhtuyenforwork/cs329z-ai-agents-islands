import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const root = process.cwd();
const outDir = path.join(root, 'dist-offline');

execSync('npx tsx scripts/generate-notebooks-bundle.ts', { stdio: 'inherit', cwd: root });
execSync('npx vite build --outDir dist-offline', {
  stdio: 'inherit',
  cwd: root,
  env: {
    ...process.env,
    VITE_STATIC_MODE: 'true',
    VITE_BASE_PATH: './',
  },
});

const htmlPath = path.join(outDir, 'index.html');
let html = fs.readFileSync(htmlPath, 'utf-8');

// Inline CSS stylesheets
html = html.replace(
  /<link\s+rel="stylesheet"[^>]*href="([^"]+)"[^>]*\/?>/g,
  (_match, href: string) => {
    const clean = href.replace(/^\.\//, '').replace(/^\//, '');
    const cssPath = path.join(outDir, clean);
    if (!fs.existsSync(cssPath)) return _match;
    const css = fs.readFileSync(cssPath, 'utf-8');
    return `<style>${css}</style>`;
  }
);

// Inline module script(s) right before </body> so #root always exists even in strict mobile file viewers
const inlinedScripts: string[] = [];
html = html.replace(
  /<script\s+type="module"[^>]*src="([^"]+)"[^>]*><\/script>\s*/g,
  (_match, src: string) => {
    const clean = src.replace(/^\.\//, '').replace(/^\//, '');
    const jsPath = path.join(outDir, clean);
    if (!fs.existsSync(jsPath)) return _match;
    const js = fs.readFileSync(jsPath, 'utf-8').replace(/<\/script>/gi, '<\\/script>');
    inlinedScripts.push(`<script type="module">${js}</script>`);
    return '';
  }
);
if (inlinedScripts.length > 0) {
  html = html.replace('</body>', `${inlinedScripts.join('\n')}\n</body>`);
}

// Inline SVG favicon and remove external manifest link in standalone single-file HTML
html = html.replace(/<link\s+rel="manifest"[^>]*\/?>\s*/g, '');
const iconPath = path.join(outDir, 'icon.svg');
if (fs.existsSync(iconPath)) {
  const iconB64 = fs.readFileSync(iconPath).toString('base64');
  html = html.replace('href="./icon.svg"', `href="data:image/svg+xml;base64,${iconB64}"`);
}

const singleFile = path.join(outDir, 'cs329z-offline.html');
fs.writeFileSync(singleFile, html, 'utf-8');
const kb = (fs.statSync(singleFile).size / 1024).toFixed(1);
console.log(`Built single-file offline app: ${singleFile} (${kb} KB)`);
