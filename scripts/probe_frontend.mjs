import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');
const existsNonEmpty = (rel) => {
  const full = path.join(root, rel);
  return fs.existsSync(full) && fs.statSync(full).size > 0;
};

const html = read('index.html');
const css = read('src/index.css');
const jsx = read('src/pages/Home.jsx');
const data = read('src/data/portfolioData.js');

const checks = [];
const check = (name, ok, detail = '') => checks.push([name, Boolean(ok), detail]);

check('json-ld person schema', html.includes('application/ld+json') && html.includes('portrait.jpg'));
check('canonical url', html.includes('rel="canonical"'));
check('robots.txt', existsNonEmpty('public/robots.txt'));
check('sitemap.xml', existsNonEmpty('public/sitemap.xml'));

const ogAbs = 'https://portfolio.iammsk.workers.dev/og.png';
check(
  'og & twitter image',
  existsNonEmpty('public/og.png') &&
    html.includes(`property="og:image" content="${ogAbs}"`) &&
    html.includes(`name="twitter:image" content="${ogAbs}"`)
);

check(
  'portrait assets',
  existsNonEmpty('public/portrait.webp') &&
    existsNonEmpty('public/portrait.jpg') &&
    data.includes('/portrait.webp') &&
    data.includes('/portrait.jpg') &&
    jsx.includes('portraitWebp') &&
    jsx.includes('portraitJpg')
);

check('font display swap', html.includes('display=swap'));
check('no transition all', !css.includes('transition: all'));
check('reduced motion', css.includes('prefers-reduced-motion'));
check('focus visible', css.includes(':focus-visible'));
check(
  'print styles legible',
  css.includes('@media print') &&
    css.includes('--color-paper: #ffffff;') &&
    !css.includes('background: var(--color-ink)')
);
check('skip link', jsx.includes('skip-link') && jsx.includes('#main-content'));
check('aria-pressed chips', jsx.includes('aria-pressed'));
check('aria-live filter', jsx.includes('aria-live'));
check(
  'nodemailer backend',
  existsNonEmpty('server/contactHandler.js') &&
    existsNonEmpty('server/worker.js') &&
    existsNonEmpty('functions/api/contact.js') &&
    existsNonEmpty('wrangler.toml') &&
    read('wrangler.toml').includes('nodejs_compat') &&
    read('wrangler.toml').includes('name = "portfolio"') &&
    read('wrangler.toml').includes('main = "server/worker.js"') &&
    read('wrangler.toml').includes('[assets]') &&
    !read('wrangler.toml').includes('pages_build_output_dir') &&
    existsNonEmpty('.env.example') &&
    read('.gitignore').includes('.env') &&
    read('.gitignore').includes('.dev.vars')
);
check(
  'contact form accessible',
  jsx.includes('/api/contact') &&
    jsx.includes('contact-name') &&
    jsx.includes('contact-email') &&
    jsx.includes('contact-message') &&
    jsx.includes('aria-live')
);
check('touch targets 44px', css.includes('min-height: 44px'));
check('no invented 10+ claim', !data.includes('10+'));

check(
  'dist built',
  existsNonEmpty('dist/index.html') &&
    existsNonEmpty('dist/portrait.webp') &&
    existsNonEmpty('dist/portrait.jpg') &&
    existsNonEmpty('dist/og.png')
);

const assetsDir = path.join(root, 'dist/assets');
const jsFiles = fs.existsSync(assetsDir)
  ? fs.readdirSync(assetsDir).filter((f) => f.endsWith('.js'))
  : [];
const size = jsFiles.reduce((sum, f) => sum + fs.statSync(path.join(assetsDir, f)).size, 0);
check('js bundle under 250kB', size < 250_000, `${size} bytes`);

let fails = 0;
for (const [name, ok, detail] of checks) {
  if (!ok) fails += 1;
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ` ${detail}` : ''}`);
}
console.log(`${checks.length - fails}/${checks.length} passed`);
process.exit(fails > 0 ? 1 : 0);
