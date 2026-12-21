import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowRight, ArrowUpRight, BriefcaseBusiness, CheckCircle2, Download, Github, Linkedin, Mail, Send } from 'lucide-react';
import { content, profile, skillGroups, projectMeta } from './content.js';
import '@fontsource-variable/geist';
import '@fontsource-variable/geist-mono';
import '@fontsource-variable/bricolage-grotesque';
import './styles.css';

const reduceMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- hooks ---------- */
const fullText = ([prefix, topic]) => `${prefix} ${topic}`;

// Digita, segura, apaga e passa para a próxima frase.
function useRotator(phrases) {
  const [view, setView] = useState({ n: 0, len: reduceMotion() ? fullText(phrases[0]).length : 0 });
  useEffect(() => {
    if (reduceMotion()) { setView({ n: 0, len: fullText(phrases[0]).length }); return; }
    let n = 0; let len = 0; let del = false; let timer;
    const step = () => {
      const size = fullText(phrases[n]).length;
      if (!del) {
        len += 1; setView({ n, len });
        if (len === size) { del = true; timer = setTimeout(step, 2200); return; }
        timer = setTimeout(step, 46);
      } else {
        len -= 1; setView({ n, len });
        if (len === 0) { del = false; n = (n + 1) % phrases.length; timer = setTimeout(step, 380); return; }
        timer = setTimeout(step, 22);
      }
    };
    setView({ n: 0, len: 0 });
    timer = setTimeout(step, 700);
    return () => clearTimeout(timer);
  }, [phrases]);
  const text = fullText(phrases[view.n]).slice(0, view.len);
  const cut = phrases[view.n][0].length + 1;
  return [text.slice(0, cut), text.slice(cut)];
}

function useInView(threshold = 0.2) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSeen(true); io.disconnect(); }
    }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [seen, threshold]);
  return [ref, seen];
}

function getInitialLang() {
  try {
    const saved = localStorage.getItem('lang');
    if (saved === 'pt' || saved === 'en') return saved;
  } catch { /* storage indisponível */ }
  return navigator.language?.toLowerCase().startsWith('en') ? 'en' : 'pt';
}


/* ---------- cursor personalizado: ponto + anel que reage a links e botões ---------- */
const INTERACTIVE = "a, button, summary, select, label, [role='button']";
const TEXT_FIELDS = 'input, textarea';

function CustomCursor() {
  const dot = useRef(null);
  const ring = useRef(null);

  useEffect(() => {
    if (!window.matchMedia('(hover:hover) and (pointer:fine)').matches) return undefined;
    const root = document.documentElement;
    const calm = reduceMotion();
    let x = -100; let y = -100; let rx = -100; let ry = -100; let raf = 0; let shown = false;

    const draw = () => {
      rx = calm ? x : rx + (x - rx) * 0.18;
      ry = calm ? y : ry + (y - ry) * 0.18;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px,${y}px,0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px,${ry}px,0)`;
      raf = requestAnimationFrame(draw);
    };

    const onMove = (e) => {
      x = e.clientX; y = e.clientY;
      if (!shown) { shown = true; rx = x; ry = y; root.classList.add('has-cursor', 'cursor-on'); }
    };
    const onOver = (e) => {
      const el = e.target instanceof Element ? e.target : null;
      root.classList.toggle('cursor-text', !!el?.closest(TEXT_FIELDS));
      root.classList.toggle('cursor-link', !!el?.closest(INTERACTIVE));
    };
    const onDown = () => root.classList.add('cursor-down');
    const onUp = () => root.classList.remove('cursor-down');
    const onLeave = () => root.classList.remove('cursor-on');
    const onEnter = () => { if (shown) root.classList.add('cursor-on'); };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.documentElement.addEventListener('mouseleave', onLeave);
    document.documentElement.addEventListener('mouseenter', onEnter);
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      document.documentElement.removeEventListener('mouseenter', onEnter);
      root.classList.remove('has-cursor', 'cursor-on', 'cursor-link', 'cursor-text', 'cursor-down');
    };
  }, []);

  return (
    <>
      <div ref={ring} className="cursor-ring" aria-hidden="true" />
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
    </>
  );
}

/* ---------- pieces ---------- */
function Skill({ name, level, labels, go, index, lang }) {
  const text = typeof name === 'string' ? name : name[lang];
  const label = level >= 85 ? labels[2] : level >= 65 ? labels[1] : labels[0];
  return (
    <li className="skill">
      <div className="skill-row"><span>{text}</span><small>{label}</small></div>
      <div className="track" role="img" aria-label={`${text}: ${label}`}>
        <i style={{ transform: go ? `scaleX(${level / 100})` : 'scaleX(0)', transitionDelay: `${index * 80}ms` }} />
      </div>
    </li>
  );
}

function Project({ meta, desc, ui }) {
  return (
    <li className="row project">
      <div className="project-main">
        <h3>
          <a href={meta.url} target="_blank" rel="noreferrer" className="project-link">
            {meta.id}
            <ArrowUpRight size={18} aria-hidden="true" />
            <span className="sr">— {ui.view}</span>
          </a>
        </h3>
        <p>{desc}</p>
        <ul className="tags" aria-label="Tecnologias">
          {meta.stack.map((s) => <li key={s}>{s}</li>)}
        </ul>
      </div>
    </li>
  );
}

function SectionTitle({ id, children }) {
  return <h2 className="sec-title" id={id}>{children}</h2>;
}

function App() {
  const [lang, setLang] = useState(getInitialLang);
  const [active, setActive] = useState('sobre');
  const [photoFailed, setPhotoFailed] = useState(false);
  const [sent, setSent] = useState(false);
  const [progress, setProgress] = useState(0);
  const [skillsRef, skillsSeen] = useInView(0.15);
  const t = content[lang];
  const [pre, topic] = useRotator(t.hero.phrases);

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    try { localStorage.setItem('lang', lang); } catch { /* ignora */ }
  }, [lang]);

  useEffect(() => {
    const ids = ['sobre', 'trajetoria', 'projetos', 'skills', 'contato'];
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.dataset.sec); });
    }, { rootMargin: '-30% 0px -60% 0px' });
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setProgress(max > 0 ? h.scrollTop / max : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => { io.disconnect(); window.removeEventListener('scroll', onScroll); };
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]');
    if (reduceMotion()) { els.forEach((el) => el.classList.add('in')); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const subject = lang === 'pt' ? 'Contato pelo portfólio' : 'Contact from your portfolio';
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${encodeURIComponent(subject)}`;

  const onSubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = `${f.get('message')}\n\n— ${f.get('name')} (${f.get('email')})`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(f.get('subject'))}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <>
      <CustomCursor />
      <div className="progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
      <div className="layout">
        <header className="side">
          <div className="side-top">
            <h1>{profile.name}</h1>
            <p className="role">{t.hero.role}</p>
            <p className="sub">{t.hero.sub}</p>
            <p className="focus" aria-label={fullText(t.hero.phrases[0])}>
              <span aria-hidden="true">{pre}<strong>{topic}</strong><i className="caret" /></span>
            </p>
            <p className="lead">{t.hero.lead}</p>

            <a className="open-badge" href="#contato">
              <span className="open-ico"><BriefcaseBusiness size={18} aria-hidden="true" /></span>
              <span className="open-text">{t.hero.available}</span>
              <ArrowRight size={18} className="open-arrow" aria-hidden="true" />
            </a>

            <nav className="nav" aria-label="Principal">
              <ul>
                {t.nav.map(([id, label]) => (
                  <li key={id}>
                    <a href={`#${id}`} className={active === id ? 'is-active' : ''} aria-current={active === id ? 'true' : undefined}>
                      <span className="nav-line" />{label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="lang" role="group" aria-label="Idioma / Language">
                {['pt', 'en'].map((l) => (
                  <button key={l} className={lang === l ? 'is-on' : ''} aria-pressed={lang === l} onClick={() => setLang(l)}>
                    {content[l].langName}
                  </button>
                ))}
              </div>
            </nav>
          </div>

          <ul className="socials" aria-label="Redes">
            <li><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={22} /></a></li>
            <li><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={22} /></a></li>
            <li><a href={gmailUrl} target="_blank" rel="noreferrer" aria-label="Gmail"><Mail size={22} /></a></li>
          </ul>
        </header>

        <main className="content">
          <section className="sec" id="sobre" data-sec="sobre" aria-labelledby="t-sobre" data-reveal>
            <SectionTitle id="t-sobre">{t.about.title}</SectionTitle>
            <div className="about">
              <div className="about-text">
                {t.about.body.map((p) => <p key={p}>{p}</p>)}
                <a className="btn" href={profile.cv} download><Download size={16} /> {t.about.cv}</a>
              </div>
              <figure className="photo">
                {photoFailed
                  ? <div className="photo-fallback" role="img" aria-label={t.about.photoAlt}>{profile.initials}</div>
                  : <img src={profile.photo} alt={t.about.photoAlt} width="240" height="300" loading="lazy" onError={() => setPhotoFailed(true)} />}
              </figure>
            </div>
          </section>

          <section className="sec" id="trajetoria" data-sec="trajetoria" aria-labelledby="t-traj" data-reveal>
            <SectionTitle id="t-traj">{t.journey.title}</SectionTitle>
            <ol className="rows">
              {t.journey.items.map((it) => (
                <li className="row journey" key={it.title}>
                  <p className="meta">{it.kind}<br /><span>{it.state}</span></p>
                  <div>
                    <h3>{it.title}</h3>
                    <p className="place">{it.place}</p>
                    <p className="copy">{it.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="sec" id="projetos" data-sec="projetos" aria-labelledby="t-proj" data-reveal>
            <SectionTitle id="t-proj">{t.projects.title}</SectionTitle>
            <ul className="rows">
              {projectMeta.map((m) => <Project key={m.id} meta={m} desc={t.projects.items[m.id]} ui={t.projects} />)}
            </ul>
            <a className="link-out" href={`${profile.github}?tab=repositories`} target="_blank" rel="noreferrer">
              {t.projects.all} <ArrowUpRight size={16} />
            </a>
            <p className="note">{t.projects.note}</p>
          </section>

          <section className="sec" id="skills" data-sec="skills" aria-labelledby="t-skills" ref={skillsRef} data-reveal>
            <SectionTitle id="t-skills">{t.skills.title}</SectionTitle>
            <div className="skills">
              {skillGroups.map((g) => (
                <div className="skill-group" key={g.id}>
                  <h3>{t.skills.groups[g.id]}</h3>
                  <ul>
                    {g.items.map(([name, level], i) => (
                      <Skill key={typeof name === 'string' ? name : name.pt} name={name} level={level} labels={t.skills.levels} go={skillsSeen} index={i} lang={lang} />
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="sec" id="contato" data-sec="contato" aria-labelledby="t-contato" data-reveal>
            <SectionTitle id="t-contato">{t.contact.title}</SectionTitle>
            <p className="contact-headline">{t.contact.headline}</p>
            <p className="copy">{t.contact.text}</p>

            <ul className="connect">
              <li>
                <a className="conn conn-gmail" href={gmailUrl} target="_blank" rel="noreferrer">
                  <span className="conn-ico"><Mail size={24} aria-hidden="true" /></span>
                  <ArrowUpRight className="conn-arrow" size={20} aria-hidden="true" />
                  <strong>Gmail</strong><small>{t.contact.gmail}</small>
                </a>
              </li>
              <li>
                <a className="conn conn-github" href={profile.github} target="_blank" rel="noreferrer">
                  <span className="conn-ico"><Github size={24} aria-hidden="true" /></span>
                  <ArrowUpRight className="conn-arrow" size={20} aria-hidden="true" />
                  <strong>GitHub</strong><small>{t.contact.github}</small>
                </a>
              </li>
              <li>
                <a className="conn conn-linkedin" href={profile.linkedin} target="_blank" rel="noreferrer">
                  <span className="conn-ico"><Linkedin size={24} aria-hidden="true" /></span>
                  <ArrowUpRight className="conn-arrow" size={20} aria-hidden="true" />
                  <strong>LinkedIn</strong><small>{t.contact.linkedin}</small>
                </a>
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
                <input id="f-subject" name="subject" required placeholder={t.contact.phSubject} />
              </div>
              <div className="field wide">
                <label htmlFor="f-message">{t.contact.message}</label>
                <textarea id="f-message" name="message" rows="5" required placeholder={t.contact.phMessage} />
              </div>
              <div className="form-foot">
                {sent && <p className="sent" role="status"><CheckCircle2 size={18} aria-hidden="true" />{t.contact.sent}</p>}
                <button className="btn btn-solid btn-send" type="submit"><Send size={17} aria-hidden="true" />{t.contact.send}</button>
              </div>
            </form>
          </section>

          <footer className="footer">
            <p>{t.footer}</p>
            <p>© {new Date().getFullYear()} {profile.fullName}</p>
          </footer>
        </main>
      </div>
    </>
  );
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
