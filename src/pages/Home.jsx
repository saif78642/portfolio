import React, { useState, useRef, useEffect, useDeferredValue } from 'react';
import { OWNER, READINGS, CLIENT_WORK, PROJECTS, SKILLS, TIMELINE, CERTIFICATES, METHOD } from '../data/portfolioData';

const GROUPS = ['All', ...new Set(PROJECTS.map((p) => p.group))];

export default function Home() {
  const [group, setGroup] = useState('All');
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    website: '',
  });
  const [mailState, setMailState] = useState({ status: 'idle', notice: '' });
  const copyTimerRef = useRef(null);

  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const [active, setActive] = useState('');
  const [theme, setTheme] = useState(() => {
    try { const t = localStorage.getItem('portfolio-theme'); return t === 'light' || t === 'dark' ? t : (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'); }
    catch { return 'dark'; }
  });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('portfolio-theme', theme); } catch { /* private mode */ }
  }, [theme]);
  useEffect(() => {
    const sections = ['work', 'projects', 'skills', 'record', 'contact']
      .map((id) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: '-40% 0px -55% 0px' },
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  const shown = PROJECTS.filter((p) =>
    (group === 'All' || p.group === group) &&
    (p.title + p.kind + p.group + p.summary + p.stack.join(' '))
      .toLowerCase().includes(deferredQuery.toLowerCase()));

  useEffect(() => () => {
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
  }, []);

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (mailState.status === 'error' || mailState.status === 'sent') {
      setMailState({ status: 'idle', notice: '' });
    }
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedMessage = form.message.trim();

    if (trimmedName.length < 2) {
      setMailState({
        status: 'error',
        notice: 'Please enter your name (at least 2 characters).',
      });
      document.getElementById('contact-name')?.focus();
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) {
      setMailState({
        status: 'error',
        notice: 'Please enter a valid email address.',
      });
      document.getElementById('contact-email')?.focus();
      return;
    }
    if (trimmedMessage.length < 10) {
      setMailState({
        status: 'error',
        notice: 'Please write a short message (at least 10 characters).',
      });
      document.getElementById('contact-message')?.focus();
      return;
    }

    setMailState({ status: 'sending', notice: '' });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      let payload = null;
      try {
        payload = await res.json();
      } catch {
        payload = null;
      }

      if (res.ok && payload?.ok) {
        setForm({ name: '', email: '', subject: '', message: '', website: '' });
        setMailState({
          status: 'sent',
          notice: 'Message sent. Thank you — I will reply to your email shortly.',
        });
      } else {
        setMailState({
          status: 'error',
          notice:
            payload?.error ||
            'Could not send message right now. Use the pre-filled email link below instead.',
        });
      }
    } catch {
      setMailState({
        status: 'error',
        notice:
          'Could not reach the mail server right now. Use the pre-filled email link below instead.',
      });
    }
  };

  const fallbackMailto = `mailto:${OWNER.email}?subject=${encodeURIComponent(
    form.subject.trim() || 'Portfolio inquiry'
  )}&body=${encodeURIComponent(
    [
      form.name.trim() ? `From: ${form.name.trim()}` : '',
      form.email.trim() ? `Reply email: ${form.email.trim()}` : '',
      '',
      form.message.trim(),
    ]
      .filter((line, idx) => idx >= 2 || line !== '')
      .join('\n')
  )}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(OWNER.email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = OWNER.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
      } finally {
        document.body.removeChild(textarea);
      }
    }
    setCopied(true);
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setCopied(false), 2500);
  };

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="masthead" id="top">
        <a className="wordmark" href="#top">{OWNER.name}</a>
        <nav aria-label="Sections">
          <a href="#work" className={active === 'work' ? 'nav-on' : ''} aria-current={active === 'work' ? 'location' : undefined}>Client work</a>
          <a href="#projects" className={active === 'projects' ? 'nav-on' : ''} aria-current={active === 'projects' ? 'location' : undefined}>Projects</a>
          <a href="#skills" className={active === 'skills' ? 'nav-on' : ''} aria-current={active === 'skills' ? 'location' : undefined}>Skills</a>
          <a href="#record" className={active === 'record' ? 'nav-on' : ''} aria-current={active === 'record' ? 'location' : undefined}>Record</a>
          <a href="#contact" className={active === 'contact' ? 'nav-on' : ''} aria-current={active === 'contact' ? 'location' : undefined}>Contact</a>
        </nav>
        <button type="button" className="btn" aria-pressed={theme === 'light'}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
          {theme === 'dark' ? 'Light' : 'Dark'}
        </button>
        <a className="btn btn-primary" href={`mailto:${OWNER.email}`}>Email me</a>
      </header>

      <main id="main-content">
        <section className="hero wrap">
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="hero-eyebrow measured">{OWNER.role}</p>
              <h1>{OWNER.lead}</h1>
              <p className="lede">{OWNER.intro}</p>
              <p className="hero-meta measured">
                <span className="status-dot" aria-hidden="true" />
                {OWNER.location}, {OWNER.availability.toLowerCase()}
              </p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#projects">See the projects</a>
                <a className="btn" href={OWNER.resumeUrl} target="_blank" rel="noopener noreferrer">Resume PDF</a>
                <a className="btn" href={OWNER.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                <a className="btn" href={OWNER.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              </div>
            </div>

            <figure className="hero-portrait">
              <picture>
                <source srcSet={OWNER.portraitWebp} type="image/webp" />
                <img
                  className="portrait-img"
                  src={OWNER.portraitJpg}
                  alt={OWNER.portraitAlt}
                  width="640"
                  height="800"
                  fetchPriority="high"
                  decoding="async"
                />
              </picture>
              <figcaption className="portrait-caption measured">
                <span>{OWNER.name}</span>
                <span>Indore, IN</span>
              </figcaption>
            </figure>
          </div>

          <div className="panels readings" role="list" aria-label="Key readings">
            {READINGS.map((r) => (
              <div className="panel" role="listitem" key={r.label}>
                <p className="reading">{r.value}</p>
                <p className="panel-label">{r.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="wrap section" id="work">
          <h2>Client work, with the proof attached</h2>
          <p className="section-lede">
            Tracking audits and fixes for clients in the United States and Europe, through Rampiq
            alongside my A2Z role. Client names stay private; the defects and the evidence do not.
          </p>
          <div className="trail">
            {CLIENT_WORK.map((c) => (
              <article className="trail-row" key={c.sector}>
                <h3>{c.sector}</h3>
                <p>{c.work}</p>
                <p className="proof"><span className="proof-tag">Verified</span> {c.proof}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="band">
          <div className="wrap section" id="projects">
            <h2>Projects, from audit tools to ray tracing</h2>
            <label className="search-label" htmlFor="project-search">Search projects</label>
            <input id="project-search" className="search" type="search" value={query}
              onChange={(e) => setQuery(e.target.value)} placeholder="Rust, GTM, WebGPU" />
            <div className="chips" role="group" aria-label="Filter projects">
              {GROUPS.map((g) => (
                <button
                  key={g}
                  type="button"
                  className={g === group ? 'chip chip-on' : 'chip'}
                  aria-pressed={g === group}
                  onClick={() => setGroup(g)}
                >
                  {g}
                </button>
              ))}
            </div>
            <p className="panel-label" aria-live="polite">
              {shown.length} {shown.length === 1 ? 'project' : 'projects'} shown
            </p>
            {shown.length === 0 ? (
              <p className="empty">No project matches. <button type="button" className="text-link"
                onClick={() => { setQuery(''); setGroup('All'); }}>Clear search and filters</button></p>
            ) : null}
            <div className="panels project-grid">
              {shown.map((p) => (
                <article className="panel project" key={p.title}>
                  <h3>{p.title}</h3>
                  <p className="panel-label">{p.kind}, <span className="measured">{p.year}</span></p>
                  <p>{p.summary}</p>
                  <div className="project-foot">
                    <p className="stack measured">{p.stack.join(' · ')}</p>
                    {p.link ? (
                      <a
                        className="text-link"
                        href={p.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${p.linkLabel}: ${p.title}`}
                      >
                        {p.linkLabel}
                      </a>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="wrap section" id="skills">
          <h2>Skills, grouped by where I use them</h2>
          <div className="panels skills-grid">
            {SKILLS.map((s) => (
              <div className="panel" key={s.group}>
                <h3>{s.group}</h3>
                <ul className="skill-list">
                  {s.items.map((i) => <li key={i}>{i}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="wrap section" id="record">
          <h2>Record</h2>
          <div className="record-grid">
            <div className="trail">
              {TIMELINE.map((t) => (
                <article className="trail-row" key={t.role}>
                  <p className="panel-label measured">{t.period}</p>
                  <h3>{t.role}</h3>
                  <p className="org">{t.org}</p>
                  {t.points.length ? (
                    <ul className="points">{t.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
                  ) : null}
                </article>
              ))}
            </div>
            <div>
              <h3 className="subhead">Certificates</h3>
              {CERTIFICATES.map((c) => (
                <article className="cert" key={c.title}>
                  <p className="panel-label measured">{c.period}</p>
                  <h4>{c.title}</h4>
                  <p>{c.org}</p>
                  {c.link ? (
                    <a className="text-link" href={c.link} target="_blank" rel="noopener noreferrer">Verify</a>
                  ) : null}
                </article>
              ))}
              <h3 className="subhead">How I work</h3>
              <ol className="method">
                {METHOD.map((m) => (
                  <li key={m.step}><strong>{m.step}.</strong> {m.text}</li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="wrap close" id="contact">
          <div className="contact-grid">
            <div className="contact-copy">
              <h2>Have a tracking problem, or a tool that should exist?</h2>
              <p className="lede">
                Send a message right here or email me directly. I reply with what I would check first.
              </p>
              <div className="hero-actions">
                <a className="btn btn-primary" href={`mailto:${OWNER.email}`}>{OWNER.email}</a>
                <button type="button" className="btn" onClick={handleCopyEmail} aria-live="polite">
                  {copied ? 'Copied to clipboard' : 'Copy email'}
                </button>
                <a className="btn" href={OWNER.resumeUrl} target="_blank" rel="noopener noreferrer">Resume PDF</a>
              </div>
            </div>

            <form
              className="panel contact-form"
              onSubmit={handleContactSubmit}
              noValidate
              aria-label="Send a message"
            >
              <div className="field-row">
                <div className="field">
                  <label htmlFor="contact-name">Name</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    required
                    maxLength={100}
                    value={form.name}
                    onChange={handleFieldChange}
                  />
                </div>
                <div className="field">
                  <label htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    required
                    maxLength={254}
                    value={form.email}
                    onChange={handleFieldChange}
                  />
                </div>
              </div>

              <div className="field">
                <label htmlFor="contact-subject">Subject (optional)</label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="GA4 audit, role, or project"
                  maxLength={140}
                  value={form.subject}
                  onChange={handleFieldChange}
                />
              </div>

              <div className="field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  placeholder="Tell me what you want to check or build..."
                  required
                  maxLength={5000}
                  value={form.message}
                  onChange={handleFieldChange}
                />
              </div>

              <div className="hp-field" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={handleFieldChange}
                />
              </div>

              <div className="form-actions">
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={mailState.status === 'sending'}
                >
                  {mailState.status === 'sending' ? 'Sending...' : 'Send message'}
                </button>
              </div>

              <div className="form-feedback" aria-live="polite">
                {mailState.status === 'sent' ? (
                  <p className="form-status-ok">{mailState.notice}</p>
                ) : null}
                {mailState.status === 'error' ? (
                  <p className="form-status-err">
                    {mailState.notice}{' '}
                    <a className="text-link" href={fallbackMailto}>
                      Open pre-filled email instead
                    </a>
                  </p>
                ) : null}
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer wrap">
        <div className="footer-top">
          <div>
            <p className="wordmark">{OWNER.name}</p>
            <p>{OWNER.role}, {OWNER.location}</p>
          </div>
          <nav className="footer-links" aria-label="Footer links">
            <a href={`mailto:${OWNER.email}`}>Email</a>
            <a href={OWNER.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={OWNER.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={OWNER.resumeUrl} target="_blank" rel="noopener noreferrer">Resume PDF</a>
            <a href="#top">Back to top</a>
          </nav>
        </div>
        <p className="measured">Built with React and Vite. No invented metrics on this page.</p>
      </footer>
    </>
  );
}
