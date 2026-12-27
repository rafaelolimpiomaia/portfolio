import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import {
  ArrowUp, ArrowUpRight, Award, Check, ChevronLeft, ChevronRight, Copy, Download,
  Github, Linkedin, Lock, Mail, MapPin, Maximize2, Moon, Send, Sun, X,
} from 'lucide-react';
import { LANGS, certificates, content, profile, projects, skillGroups } from './content.js';
import '@fontsource-variable/geist';
import '@fontsource-variable/geist-mono';
import '@fontsource-variable/fraunces';
import './styles.css';

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const pick = (value, lang) => (typeof value === 'string' ? value : value[lang] ?? value.pt);

// Troca de tema ou idioma com transição suave, onde o navegador permite.
function withTransition(update, origin) {
  if (!document.startViewTransition || reduceMotion()) { update(); return; }
  const root = document.documentElement;
  if (origin) root.classList.add('vt-circle');
  const vt = document.startViewTransition(() => flushSync(update));
  if (origin) {
    const { left, top, width, height } = origin.getBoundingClientRect();
    const x = left + width / 2;
    const y = top + height / 2;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    vt.ready.then(() => root.animate(
      { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
      { duration: 600, easing: 'cubic-bezier(.4,0,.2,1)', pseudoElement: '::view-transition-new(root)' },
    )).catch(() => {});
  } else {
    vt.ready.catch(() => {});
  }
  vt.finished.finally(() => root.classList.remove('vt-circle')).catch(() => {});
}

/* ---------- preferências ---------- */
function initialLang() {
  try {
    const saved = localStorage.getItem('lang');
    if (LANGS.includes(saved)) return saved;
  } catch { /* sem acesso ao storage */ }
  const nav = navigator.language?.toLowerCase() ?? '';
  if (nav.startsWith('es')) return 'es';
  if (nav.startsWith('en')) return 'en';
  return 'pt';
}

function useTheme() {
  // O script no index.html já aplicou o tema antes da página aparecer.
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'dark');
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('theme', theme); } catch { /* ignora */ }
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#111214' : '#f5f4f0');
  }, [theme]);
  return [theme, () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))];
}

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    // Cada aviso traz só o que mudou, então a lista do que está visível é guardada aqui.
    const visible = new Set();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) visible.add(e.target.id); else visible.delete(e.target.id); });
      const current = ids.find((id) => visible.has(id));
      if (current) setActive(current);
    }, { rootMargin: '-25% 0px -60% 0px' });
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [ids]);
  return active;
}

// Só mostra "Currículo" se o PDF existir em public/.
function useFileExists(url) {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    let alive = true;
    fetch(url, { method: 'HEAD' })
      .then((r) => { if (alive) setOk(r.ok && (r.headers.get('content-type') || '').includes('pdf')); })
      .catch(() => {});
    return () => { alive = false; };
  }, [url]);
  return ok;
}

// A foto só ocupa espaço quando existe em public/img/.
function useImageExists(url) {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const img = new Image();
    img.onload = () => setOk(true);
    img.src = url;
    return () => { img.onload = null; };
  }, [url]);
  return ok;
}

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]');
    if (reduceMotion()) { els.forEach((el) => el.setAttribute('data-in', '')); return undefined; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.setAttribute('data-in', ''); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -10% 0px' });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ---------- peças pequenas ---------- */
function LangSwitch({ lang, setLang }) {
  return (
    <div className="lang" role="group" aria-label="Idioma / Language / Idioma">
      {LANGS.map((l) => (
        <button key={l} type="button" aria-pressed={lang === l} title={content[l].langName} onClick={() => { if (l !== lang) withTransition(() => setLang(l)); }}>
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

function ThemeToggle({ theme, toggle, t }) {
  const label = theme === 'dark' ? t.theme.light : t.theme.dark;
  return (
    <button type="button" className="icon-btn" onClick={(e) => { const el = e.currentTarget; withTransition(toggle, el); }} aria-label={label} title={label}>
      {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
    </button>
  );
}

function CopyButton({ text, label, done, className = 'btn btn-ghost' }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${text}`;
    }
  };
  return (
    <button type="button" className={className} onClick={copy} aria-live="polite">
      {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
      {copied ? done : label}
    </button>
  );
}

function Section({ id, title, children, lead }) {
  return (
    <section className="sec" id={id} aria-labelledby={`t-${id}`}>
      <header className="sec-head" data-reveal>
        <h2 id={`t-${id}`} className="rv">{title}</h2>
        {lead && <p className="rv">{lead}</p>}
      </header>
      {children}
    </section>
  );
}

/* ---------- galeria de telas (abre por cima da página) ---------- */
function Gallery({ open, onClose, lang, t }) {
  const ref = useRef(null);
  const [i, setI] = useState(0);
  const images = open?.images ?? [];
  const go = useCallback((d) => setI((n) => (n + d + images.length) % images.length), [images.length]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open) {
      setI(open.start ?? 0);
      if (!dialog.open) dialog.showModal();
      document.documentElement.classList.add('no-scroll');
    } else if (dialog.open) {
      dialog.close();
    }
    return () => document.documentElement.classList.remove('no-scroll');
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, go]);

  const img = images[i];
  return (
    <dialog
      ref={ref}
      className="gallery"
      onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) onClose(); }}
      aria-label={open ? content[lang].projects.items[open.id].name : undefined}
    >
      {img && (
        <div className="gallery-inner">
          <div className="gallery-top">
            <p className="gallery-count">{i + 1} {t.gallery.of} {images.length}</p>
            <button type="button" className="icon-btn" onClick={onClose} aria-label={t.gallery.close} autoFocus><X size={18} /></button>
          </div>
          <figure className="gallery-figure">
            <img key={img.src} src={img.src} alt={pick(img.alt, lang)} width="1440" height="900" />
            <figcaption>{pick(img.alt, lang)}</figcaption>
          </figure>
          {images.length > 1 && (
            <>
              <button type="button" className="icon-btn gallery-nav prev" onClick={() => go(-1)} aria-label={t.gallery.prev}><ChevronLeft size={20} /></button>
              <button type="button" className="icon-btn gallery-nav next" onClick={() => go(1)} aria-label={t.gallery.next}><ChevronRight size={20} /></button>
              <div className="gallery-thumbs">
                {images.map((im, n) => (
                  <button key={im.src} type="button" aria-current={n === i ? 'true' : undefined} aria-label={`${n + 1}: ${pick(im.alt, lang)}`} onClick={() => setI(n)}>
                    <img src={im.src} alt="" loading="lazy" width="144" height="90" />
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </dialog>
  );
}

/* ---------- projeto ---------- */
function ProjectCard({ project, lang, t, openGallery }) {
  const info = t.projects.items[project.id];
  const { images } = project;
  const [i, setI] = useState(0);
  const go = (d) => setI((n) => (n + d + images.length) % images.length);
  const thumbsRef = useRef(null);

  // Mantém a miniatura ativa visível, sem mexer na rolagem da página.
  useEffect(() => {
    const list = thumbsRef.current;
    const el = list?.children[i];
    if (!el) return;
    list.scrollTo({ left: el.offsetLeft - (list.clientWidth - el.offsetWidth) / 2, behavior: reduceMotion() ? 'auto' : 'smooth' });
  }, [i]);

  return (
    <article className="project">
      <div className="stage" data-reveal>
        <button type="button" className="frame rv" onClick={() => openGallery(project, i)} aria-label={`${t.projects.gallery}: ${info.name}`}>
          <span className="frame-bar" aria-hidden="true"><i /><i /><i /></span>
          <span className="frame-view">
            <img key={images[i].src} src={images[i].src} alt={pick(images[i].alt, lang)} width="1440" height="900" loading="lazy" />
          </span>
          <span className="frame-badge" aria-hidden="true"><Maximize2 size={14} />{t.projects.gallery}</span>
        </button>

        <div className="stage-bar rv">
          <p className="stage-caption" aria-live="polite">
            <span className="mono">{String(i + 1).padStart(2, '0')}/{images.length}</span>{pick(images[i].alt, lang)}
          </p>
          <div className="stage-nav">
            <button type="button" className="icon-btn" onClick={() => go(-1)} aria-label={t.gallery.prev}><ChevronLeft size={18} /></button>
            <button type="button" className="icon-btn" onClick={() => go(1)} aria-label={t.gallery.next}><ChevronRight size={18} /></button>
          </div>
        </div>

        <div className="stage-thumbs rv" ref={thumbsRef}>
          {images.map((im, n) => (
            <button key={im.src} type="button" aria-current={n === i ? 'true' : undefined} aria-label={`${n + 1}: ${pick(im.alt, lang)}`} onClick={() => setI(n)}>
              <img src={im.src} alt="" width="144" height="90" loading="lazy" />
            </button>
          ))}
        </div>
      </div>

      <div className="project-body" data-reveal>
        <div className="rv">
          <p className="project-meta"><span className="mono">{project.id}</span><span>{project.year}</span></p>
          <h3>{info.name}</h3>
          <p className="project-summary">{info.summary}</p>
          <div className="project-about">
            {info.about.map((p) => <p key={p}>{p}</p>)}
          </div>
          <div className="project-actions">
            {project.private ? (
              <p className="private"><Lock size={15} aria-hidden="true" />{t.projects.privateRepo}</p>
            ) : (
              <a className="btn btn-solid btn-sm" href={project.url} target="_blank" rel="noreferrer">
                <Github size={16} aria-hidden="true" />{t.projects.repo}<ArrowUpRight size={14} aria-hidden="true" className="nudge" />
              </a>
            )}
          </div>
        </div>
        <div className="rv">
          <h4 className="group-title">{t.projects.highlights}</h4>
          <ul className="points">
            {info.points.map((p) => <li key={p}>{p}</li>)}
          </ul>
          <ul className="tags" aria-label="Stack">
            {project.stack.map((s) => <li key={s}>{s}</li>)}
          </ul>
        </div>
      </div>
    </article>
  );
}

function Timeline({ title, items, t }) {
  return (
    <div className="timeline-group" data-reveal>
      <h3 className="group-title rv">{title}</h3>
      <ol className="timeline">
        {items.map((it) => (
          <li key={it.title} className={it.current ? 'rv is-current' : 'rv'}>
            <p className="tl-period">{it.period}</p>
            <div className="tl-body">
              <h4>
                {it.title}
                {it.current && it.period !== t.experience.current && <span className="pill">{t.experience.current}</span>}
              </h4>
              <p className="tl-place">{it.place}</p>
              {it.text && <p className="tl-text">{it.text}</p>}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ---------- página ---------- */
const SECTION_IDS = content.pt.nav.map(([id]) => id);

function App() {
  const [lang, setLang] = useState(initialLang);
  const [theme, toggleTheme] = useTheme();
  const [sent, setSent] = useState(false);
  const [gallery, setGallery] = useState(null);
  const active = useActiveSection(SECTION_IDS);
  const hasCv = useFileExists(profile.cv);
  const hasPhoto = useImageExists(profile.photo);
  const t = content[lang];
  const chipsRef = useRef(null);
  useReveal();

  // Na barra do celular, mantém a seção ativa visível.
  useEffect(() => {
    const list = chipsRef.current;
    const link = list?.querySelector('[aria-current="true"]');
    if (!list || !link || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo({ left: link.offsetLeft - (list.clientWidth - link.offsetWidth) / 2, behavior: 'smooth' });
  }, [active]);

  useEffect(() => {
    document.documentElement.lang = { pt: 'pt-BR', en: 'en', es: 'es' }[lang];
    try { localStorage.setItem('lang', lang); } catch { /* ignora */ }
  }, [lang]);

  const openGallery = (project, start) => setGallery({ ...project, start });

  const onSubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = `${f.get('message')}\n\n${f.get('name')}\n${f.get('email')}`;
    const subject = f.get('subject') || t.contact.defaultSubject;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const controls = (
    <div className="controls">
      <LangSwitch lang={lang} setLang={setLang} />
      <ThemeToggle theme={theme} toggle={toggleTheme} t={t} />
    </div>
  );

  const nav = (variant) => (
    <nav className={variant} aria-label={t.navLabel}>
      <ul ref={variant === 'chips' ? chipsRef : undefined}>
        {t.nav.map(([id, label]) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={active === id ? 'true' : undefined}>
              <span className="nav-line" aria-hidden="true" />{label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );

  return (
    <>
      <a className="skip" href="#main">{t.skip}</a>

      {/* Barra do topo: só em celular e tablet */}
      <div className="topbar">
        <div className="topbar-row">
          <a href="#top" className="topbar-name"><span className="mono-badge" aria-hidden="true">{profile.initials}</span>{profile.name}</a>
          {controls}
        </div>
        {nav('chips')}
      </div>

      <div className="layout" id="top">
        <header className="side">
          <div className="side-top">
            <div className="side-brand">
              <span className="mono-badge" aria-hidden="true">{profile.initials}</span>
              {controls}
            </div>

            <h1>{profile.name}</h1>
            <p className="role">{t.hero.role}</p>
            <p className="sub">{t.hero.sub} · {profile.location}</p>
            <p className="lead">{t.hero.lead}</p>
            <p className="status"><span className="dot" aria-hidden="true" />{t.hero.available}</p>

            <div className="cta">
              <a className="btn btn-solid" href="#contato"><Mail size={16} aria-hidden="true" />{t.hero.contact}</a>
              {hasCv && <a className="btn btn-ghost" href={profile.cv} download><Download size={16} aria-hidden="true" />{t.hero.cv}</a>}
            </div>

            {nav('rail')}
          </div>

          <ul className="socials" aria-label="Links">
            <li><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub"><Github size={19} /></a></li>
            <li><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn"><Linkedin size={19} /></a></li>
            <li><a href={`mailto:${profile.email}`} aria-label={t.contact.emailLabel} title={profile.email}><Mail size={19} /></a></li>
          </ul>
        </header>

        <main className="content" id="main">
          <Section id="sobre" title={t.about.title}>
            <div className="about" data-photo={hasPhoto ? '' : undefined}>
              <div className="prose" data-reveal>
                {t.about.body.map((p) => <p key={p} className="rv">{p}</p>)}
              </div>
              <aside className="about-side" data-reveal>
                {hasPhoto && (
                  <figure className="photo rv"><img src={profile.photo} alt={t.about.photoAlt} width="240" height="300" /></figure>
                )}
                <dl className="facts">
                  {t.about.facts.map(([k, v]) => (
                    <div key={k} className="rv"><dt>{k}</dt><dd>{v}</dd></div>
                  ))}
                </dl>
              </aside>
            </div>
          </Section>

          <Section id="experiencia" title={t.experience.title}>
            <div className="timelines">
              <Timeline title={t.experience.work} items={t.experience.jobs} t={t} />
              <Timeline title={t.experience.education} items={t.experience.schools} t={t} />
            </div>
          </Section>

          <Section id="projetos" title={t.projects.title} lead={t.projects.lead}>
            <div className="projects">
              {projects.map((p) => <ProjectCard key={p.id} project={p} lang={lang} t={t} openGallery={openGallery} />)}
            </div>
            <a className="link-out" href={`${profile.github}?tab=repositories`} target="_blank" rel="noreferrer">
              {t.projects.all}<ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </Section>

          <Section id="skills" title={t.skills.title}>
            <dl className="skills" data-reveal>
              {skillGroups.map((g) => (
                <div className="skill-row rv" key={g.id}>
                  <dt>{t.skills.groups[g.id]}</dt>
                  <dd>
                    <ul className="tags">
                      {g.items.map((it) => <li key={pick(it, 'pt')}>{pick(it, lang)}</li>)}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section id="certificados" title={t.certs.title}>
            <ul className="certs" data-reveal>
              {certificates.map((c) => (
                <li className="cert rv" key={c.id}>
                  <span className="cert-ico" aria-hidden="true"><Award size={20} /></span>
                  <div>
                    <p className="cert-issuer">{c.issuer}</p>
                    <h3>{pick(c.title, lang)}</h3>
                    <p className="cert-meta">{pick(c.date, lang)}{c.hours ? ` · ${c.hours} ${t.certs.hours}` : ''}</p>
                    {c.credential && <p className="cert-id">{t.certs.credential} <code>{c.credential}</code></p>}
                    <ul className="tags">
                      {c.skills.map((s) => <li key={pick(s, 'pt')}>{pick(s, lang)}</li>)}
                    </ul>
                    {(c.url || c.file) && (
                      <a className="text-link" href={c.url || c.file} aria-label={`${t.certs.view}: ${pick(c.title, lang)}`} target="_blank" rel="noreferrer">
                        {t.certs.view}<ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="contato" title={t.contact.title}>
            <div data-reveal>
            <div className="contact rv">
              <div className="contact-mail">
                <p className="contact-headline">{t.contact.headline}</p>
                <p className="contact-text">{t.contact.text}</p>
                <a className="contact-address" href={`mailto:${profile.email}`}>{profile.email}</a>
                <div className="contact-actions">
                  <a className="btn btn-solid" href={`mailto:${profile.email}`}><Mail size={16} aria-hidden="true" />{t.contact.write}</a>
                  <CopyButton text={profile.email} label={t.contact.copy} done={t.contact.copied} />
                </div>
              </div>

              <ul className="channels">
                <li>
                  <a href={profile.linkedin} target="_blank" rel="noreferrer">
                    <Linkedin size={18} aria-hidden="true" />
                    <span><strong>LinkedIn</strong><small>{profile.linkedinHandle}</small></span>
                    <ArrowUpRight size={16} aria-hidden="true" className="ch-arrow" />
                  </a>
                </li>
                <li>
                  <a href={profile.github} target="_blank" rel="noreferrer">
                    <Github size={18} aria-hidden="true" />
                    <span><strong>GitHub</strong><small>{profile.githubHandle}</small></span>
                    <ArrowUpRight size={16} aria-hidden="true" className="ch-arrow" />
                  </a>
                </li>
                <li>
                  <span className="ch-static">
                    <MapPin size={18} aria-hidden="true" />
                    <span><strong>{t.contact.location}</strong><small>{profile.location}</small></span>
                  </span>
                </li>
              </ul>

              <form className="form" onSubmit={onSubmit}>
                <div className="form-head">
                  <h3>{t.contact.formTitle}</h3>
                  <p>{t.contact.formSub}</p>
                </div>
                <div className="field">
                  <label htmlFor="f-name">{t.contact.name}</label>
                  <input id="f-name" name="name" required autoComplete="name" placeholder={t.contact.phName} />
                </div>
                <div className="field">
                  <label htmlFor="f-email">{t.contact.email}</label>
                  <input id="f-email" name="email" type="email" required autoComplete="email" placeholder={t.contact.phEmail} />
                </div>
                <div className="field wide">
                  <label htmlFor="f-subject">{t.contact.subject}</label>
                  <input id="f-subject" name="subject" placeholder={t.contact.phSubject} />
                </div>
                <div className="field wide">
                  <label htmlFor="f-message">{t.contact.message}</label>
                  <textarea id="f-message" name="message" rows="5" required placeholder={t.contact.phMessage} />
                </div>
                <div className="form-foot">
                  <button className="btn btn-solid" type="submit"><Send size={16} aria-hidden="true" />{t.contact.send}</button>
                  {sent && <p className="sent" role="status"><Check size={16} aria-hidden="true" />{t.contact.sent}</p>}
                </div>
              </form>
            </div>
            </div>
          </Section>

          <footer className="footer">
            <p>© {new Date().getFullYear()} {profile.fullName}. {t.footer.built}</p>
            <a href="#top" className="text-link"><ArrowUp size={14} aria-hidden="true" />{t.footer.top}</a>
          </footer>
        </main>
      </div>

      <Gallery open={gallery} onClose={() => setGallery(null)} lang={lang} t={t} />
    </>
  );
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
