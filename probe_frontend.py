"""Harness2-style probe: deterministic checks, no model. Exit 1 on any fail."""
import pathlib, sys

root = pathlib.Path(__file__).parent
html = (root / 'index.html').read_text(encoding='utf-8')
css = (root / 'src/index.css').read_text(encoding='utf-8')
jsx = (root / 'src/pages/Home.jsx').read_text(encoding='utf-8')
data = (root / 'src/data/portfolioData.js').read_text(encoding='utf-8')

worker = (root / 'server/worker.js').read_text(encoding='utf-8')
checks = []


def check(name, ok, detail=''):
    checks.append((name, bool(ok), detail))


check(
    'json-ld person schema',
    'application/ld+json' in html and 'portrait.jpg' in html,
)
check('canonical url', 'rel="canonical"' in html)
check('robots.txt', (root / 'public/robots.txt').exists())
check('sitemap.xml', (root / 'public/sitemap.xml').exists())
og_abs = 'https://portfolio.iammsk.workers.dev/og.png'
check(
    'og & twitter image',
    (root / 'public/og.png').exists()
    and f'property="og:image" content="{og_abs}"' in html
    and f'name="twitter:image" content="{og_abs}"' in html,
)
p_webp = root / 'public/portrait.webp'
p_jpg = root / 'public/portrait.jpg'
check(
    'portrait assets',
    p_webp.exists()
    and p_webp.stat().st_size > 0
    and p_jpg.exists()
    and p_jpg.stat().st_size > 0
    and '/portrait.webp' in data
    and '/portrait.jpg' in data
    and 'portraitWebp' in jsx
    and 'portraitJpg' in jsx,
)
check('font display swap', 'display=swap' in html)
check('no transition all', 'transition: all' not in css)
check('reduced motion', 'prefers-reduced-motion' in css)
check('focus visible', ':focus-visible' in css)
check(
    'print styles legible',
    '@media print' in css
    and '--color-paper: oklch(99% 0.005 85);' in css
    and 'background: var(--color-ink)' not in css,
)
check('skip link', 'skip-link' in jsx and '#main-content' in jsx)
check('aria-pressed chips', 'aria-pressed' in jsx)
check('aria-live filter', 'aria-live' in jsx)
gitignore = (root / '.gitignore').read_text(encoding='utf-8')
wrangler = (root / 'wrangler.toml').read_text(encoding='utf-8') if (root / 'wrangler.toml').exists() else ''
check(
    'nodemailer backend',
    (root / 'server/contactHandler.js').exists()
    and (root / 'server/worker.js').exists()
    and (root / 'functions/api/contact.js').exists()
    and (root / 'wrangler.toml').exists()
    and 'nodejs_compat' in wrangler
    and 'name = "portfolio"' in wrangler
    and 'main = "server/worker.js"' in wrangler
    and '[assets]' in wrangler
    and 'pages_build_output_dir' not in wrangler
    and (root / '.env.example').exists()
    and '.env' in gitignore
    and '.dev.vars' in gitignore,
)
check(
    'contact form accessible',
    '/api/contact' in jsx
    and 'contact-name' in jsx
    and 'contact-email' in jsx
    and 'contact-message' in jsx
    and 'aria-live' in jsx,
)
check('touch targets 44px', 'min-height: 44px' in css)
check('no invented 10+ claim', '10+' not in data)
check(
    'dist built',
    all(
        (root / rel).exists()
        for rel in (
            'dist/index.html',
            'dist/portrait.webp',
            'dist/portrait.jpg',
            'dist/og.png',
        )
    ),
)
js = list((root / 'dist/assets').glob('*.js'))
size = sum(f.stat().st_size for f in js)
check('js bundle under 250kB', size < 250_000, f'{size} bytes')

check('sticky nav', 'position: sticky' in css)
check('active section', 'IntersectionObserver' in jsx and 'nav-on' in css)
check('project search', 'project-search' in jsx and 'useDeferredValue' in jsx)
check('theme toggle no flash', 'portfolio-theme' in html and 'dataset.theme' in jsx)
check('light colourway', 'html[data-theme="light"]' in css)
check('worker security headers', 'Content-Security-Policy' in worker and 'X-Frame-Options' in worker)
check('empty state next action', 'Clear search and filters' in jsx)
check('mobile scroll margin', 'scroll-margin-top: 13rem' in css)
check('worker wraps assets', 'run_worker_first = true' in (root / 'wrangler.toml').read_text(encoding='utf-8'))
for name, ok, detail in checks:
    print(('PASS' if ok else 'FAIL'), name, detail)
fails = [c for c in checks if not c[1]]
print(f'{len(checks) - len(fails)}/{len(checks)} passed')
sys.exit(1 if fails else 0)
