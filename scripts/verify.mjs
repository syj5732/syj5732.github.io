import { readdirSync, readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const origin = 'https://syj5732.github.io';
const files = new Set(readdirSync('dist', { recursive: true, withFileTypes: true })
  .filter(f => f.isFile()).map(f => (f.parentPath + '/' + f.name).replaceAll('\\','/').slice(5)));
const read = file => readFileSync('dist/' + file, 'utf8');
const email = 'chengshi_57@qq.com';
for (const file of ['index.html', 'about/index.html', '404.html']) assert(files.has(file), file);
assert(read('about/index.html').includes('mailto:' + email), 'Missing contact');
let checked = 0;
for (const file of files) {
  assert(!/(?:^|\/)\.|\.map$|\.(?:docx?|zip|pem|sql|pdf|env)$/i.test(file), 'Unexpected file ' + file);
  if (!/\.(html|css|js|svg|xml|json|txt)$/.test(file)) continue;
  const text = read(file);
  assert(!/(?:[A-Z]:[\\/]Users[\\/]|file:\/\/|localhost:|127\.0\.0\.1|BEGIN [\w ]*PRIVATE KEY|gh[pousr]_\w{30}|github_pat_|大学|学院|学号|(?<!\d)1[3-9]\d{9}(?!\d))/i.test(text), 'Check privacy in ' + file);
  const addresses = text.match(/[\w.+-]+@[\w.-]+\.[a-z]{2,}/gi) ?? [];
  assert(addresses.every(a => a === email), 'Check email in ' + file);
  if (!file.endsWith('.html') && !file.endsWith('.css')) continue;
  const urls = file.endsWith('.html')
    ? [...text.matchAll(/\s(?:href|src)="([^"]+)"/g), ...text.matchAll(/property="og:image" content="([^"]+)"/g)]
    : text.matchAll(/url\(["']?([^"')]+)["']?\)/g);
  for (const [, value] of urls) {
    const url = new URL(value, origin + '/' + file);
    if (url.protocol === 'mailto:' || url.protocol === 'data:') continue;
    assert.equal(url.protocol, 'https:', 'Unsafe link in ' + file);
    if (url.origin !== origin) continue;
    const target = decodeURIComponent(url.pathname.slice(1)) + (url.pathname.endsWith('/') ? 'index.html' : '');
    assert(files.has(target), file + ' links to missing ' + target);
    if (url.hash && target.endsWith('.html')) {
      assert(read(target).includes('id="' + decodeURIComponent(url.hash.slice(1)) + '"'), 'Missing anchor in ' + target);
    }
    checked++;
  }
}
console.log('Verified', files.size, 'files and', checked, 'local links.');
