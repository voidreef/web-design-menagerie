const fs = require('fs');
const path = require('path');
const root = process.cwd();
const html = [path.join(root, 'index.html'), ...fs.readdirSync(path.join(root, 'pages')).filter(f => f.endsWith('.html')).map(f => path.join(root, 'pages', f))];
let ok = true;
for (const file of html) {
  const text = fs.readFileSync(file, 'utf8');
  for (const need of ['<!doctype html>', '<html lang="en">', '<meta name="viewport"', '<title>', '</html>']) {
    if (!text.toLowerCase().includes(need.toLowerCase())) { console.error(`${path.relative(root,file)} missing ${need}`); ok = false; }
  }
  const links = [...text.matchAll(/href="([^"]+)"/g)].map(m => m[1]).filter(h => !h.startsWith('http') && !h.startsWith('#'));
  for (const link of links) {
    const target = path.resolve(path.dirname(file), link.split('#')[0]);
    if (!fs.existsSync(target)) { console.error(`${path.relative(root,file)} broken link ${link}`); ok = false; }
  }
}
const css = fs.readFileSync(path.join(root, 'styles.css'), 'utf8');
if (!css.includes('@media')) { console.error('styles.css missing responsive media query'); ok = false; }
console.log(`Checked ${html.length} HTML files and stylesheet.`);
process.exit(ok ? 0 : 1);
