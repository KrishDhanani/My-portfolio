const $ = selector => document.querySelector(selector);
const el = (tag, cls = '', value) => { const node = document.createElement(tag); if (cls) node.className = cls; if (value !== undefined) node.textContent = value; return node; };
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const entranceSequence = [
  ['.landing-nav', 40],
  ['.landing-photo', 120],
  ['.landing-eyebrow', 170],
  ['.landing-role', 570],
  ['.float-chip', 380],
  ['.landing-note', 620],
  ['.landing-about', 710],
  ['.landing-facts', 900],
  ['.landing-plaque', 1030],
  ['.landing-feature', 1120],
  ['.landing-bar .shell', 1240]
];
if (!reducedMotion.matches) entranceSequence.forEach(([selector, delay]) => {
  const node = document.querySelector(selector);
  if (node) { node.classList.add('hero-enter'); node.style.setProperty('--enter-delay', delay + 'ms'); }
});

const heroLines = [...document.querySelectorAll('.landing-left h1 > span')];
heroLines.forEach((line, lineIndex) => {
  const letters = [...line.textContent];
  line.replaceChildren(...letters.map((letter, index) => {
    const mask = el('span', 'hero-letter-mask');
    const glyph = el('span', 'hero-letter', letter);
    glyph.style.setProperty('--letter-delay', (120 + lineIndex * 330 + index * 75) + 'ms');
    mask.style.setProperty('--hover-delay', (index * 35) + 'ms');
    mask.append(glyph);
    return mask;
  }));
});


// Staggered letter reveal; the full heading stays available through its aria label.
document.querySelectorAll('[data-split]').forEach((target, lineIndex) => {
  [...target.dataset.split].forEach((letter, index) => {
    const mask = el('span', 'letter-mask');
    const glyph = el('span', 'letter', letter === ' ' ? '\u00a0' : letter);
    glyph.style.setProperty('--delay', (lineIndex * 170 + index * 48) + 'ms');
    mask.append(glyph); target.append(mask);
  });
});

portfolio.projects.forEach((project, index) => {
  const card = el('button', 'project-row reveal'); card.type = 'button';
  card.setAttribute('aria-label', 'View ' + project.name + ' case study');
  const image = el('span', 'project-image');
  const img = el('img'); img.src = project.image; img.alt = project.imageAlt || ''; img.loading = 'lazy'; image.append(img);
  const copy = el('span', 'project-copy');
  copy.append(el('span', 'project-category', project.category + ' / ' + project.code), el('span', 'project-name', project.name), el('span', 'project-description', project.description));
  card.append(el('span', 'project-number', String(index + 1).padStart(2, '0')), image, copy, el('span', 'project-arrow', '↗'));
  card.addEventListener('click', () => openProject(project));
  $('#project-list').append(card);
});

portfolio.journey.forEach(item => {
  const row = el('div', 'timeline-row reveal');
  const body = el('div'); body.append(el('h3', '', item.title), el('p', '', item.place));
  if (item.description) body.append(el('p', 'timeline-detail', item.description));
  row.append(el('span', 'timeline-date', item.date), body); $('#timeline').append(row);
});
portfolio.skills.forEach(group => {
  const row = el('div', 'skill-group reveal'); row.append(el('h3', '', group.name));
  const items = el('div', 'skill-tags'); group.items.forEach(skill => items.append(el('span', '', skill)));
  row.append(items); $('#skill-list').append(row);
});

const dialog = $('#detail');
function openProject(project) {
  const body = $('#detailbody'); body.replaceChildren();
  body.append(el('span', 'dialog-kicker', project.code), el('h2', '', project.name), el('p', 'dialog-lead', project.description));
  if (project.image) { const image = el('img', 'dialog-image'); image.src = project.image; image.alt = project.imageAlt || ''; body.append(image); }
  const section = (label, value) => { const block = el('section', 'dialog-section'); block.append(el('h3', '', label), el('p', '', value)); body.append(block); };
  section('The challenge', project.problem || project.description);
  section('The approach', project.details || project.description);
  if (project.contribution) section('My contribution', project.contribution);
  const links = el('div', 'dialog-links');
  if (project.url) { const link = el('a', '', 'View source ↗'); link.href = project.url; link.target = '_blank'; link.rel = 'noopener noreferrer'; links.append(link); }
  if (project.liveUrl) { const link = el('a', '', 'Live demo ↗'); link.href = project.liveUrl; link.target = '_blank'; link.rel = 'noopener noreferrer'; links.append(link); }
  body.append(links);
  dialog.append(cursorOrbit);
  dialog.showModal();
}
$('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => document.body.append(cursorOrbit));
const tabs = [...document.querySelectorAll('.landing-tabs a')];
const navPill = document.querySelector('.nav-pill');
const setPill = index => { navPill.style.transform = 'translateX(' + (index * 100) + '%)'; tabs.forEach((tab, i) => tab.classList.toggle('pill-current', i === index)); };
tabs.forEach((tab, index) => {
  tab.addEventListener('mouseenter', () => setPill(index));
  tab.addEventListener('focus', () => setPill(index));
  tab.addEventListener('click', () => { tabs.forEach(item => item.classList.remove('active')); tab.classList.add('active'); setPill(index); });
});
document.querySelector('.landing-tabs').addEventListener('mouseleave', () => setPill(tabs.findIndex(tab => tab.classList.contains('active'))));
document.querySelector('.landing-tabs').addEventListener('focusout', event => { if (!event.currentTarget.contains(event.relatedTarget)) setPill(tabs.findIndex(tab => tab.classList.contains('active'))); });

const statement = document.querySelector('#statement-copy');
const sourceText = statement.textContent.trim();
statement.replaceChildren(...sourceText.split(/\s+/).map((word, index) => {
  const span = el('span', 'statement-word' + (/^(intelligent|human|curiosity|useful\.)$/i.test(word) ? ' warm' : ''), word);
  if (index < sourceText.split(/\s+/).length - 1) span.append(document.createTextNode(' '));
  return span;
}));
const statementWords = [...statement.querySelectorAll('.statement-word')];
const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
let scrollTicking = false;
function updateScrollEffects() {
  const rect = statement.getBoundingClientRect();
  const progress = reducedMotion.matches ? 1 : clamp((innerHeight * .82 - rect.top) / (rect.height + innerHeight * .38));
  const activeCount = Math.round(progress * statementWords.length);
  statementWords.forEach((word, index) => word.classList.toggle('lit', index < activeCount));
  const photo = document.querySelector('.landing-photo img');
  if (!reducedMotion.matches && innerWidth > 760) photo.style.translate = '0 ' + (Math.min(scrollY, innerHeight) * .075) + 'px';
  scrollTicking = false;
}
window.addEventListener('scroll', () => { if (!scrollTicking) { scrollTicking = true; requestAnimationFrame(updateScrollEffects); } }, {passive:true});
window.addEventListener('resize', updateScrollEffects);
reducedMotion.addEventListener('change', updateScrollEffects);
updateScrollEffects();

const cursorOrbit = document.querySelector('.cursor-orbit');
if (matchMedia('(hover: hover) and (pointer: fine)').matches && !reducedMotion.matches) {
  document.documentElement.classList.add('has-custom-cursor');
  document.addEventListener('pointermove', event => {
    cursorOrbit.style.left = event.clientX + 'px'; cursorOrbit.style.top = event.clientY + 'px';
    cursorOrbit.classList.add('is-visible');
    cursorOrbit.classList.toggle('is-hover', Boolean(event.target.closest('a, button')));
  }, {passive:true});
  document.addEventListener('pointerleave', () => cursorOrbit.classList.remove('is-visible'));
}
const timeNode = document.querySelector('#local-time');
const yearNodes = [document.querySelector('#portfolio-year'), document.querySelector('#year')].filter(Boolean);
function updateDateTime() {
  const now = new Date();
  const berlinTime = new Intl.DateTimeFormat('en-GB', {timeZone:'Europe/Berlin',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}).format(now);
  const berlinYear = new Intl.DateTimeFormat('en-GB', {timeZone:'Europe/Berlin',year:'numeric'}).format(now);
  if (timeNode) timeNode.textContent = berlinTime + ' LOCAL TIME';
  yearNodes.forEach(node => { node.textContent = berlinYear; });
}
updateDateTime();
setInterval(updateDateTime, 1000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) updateDateTime(); });
document.querySelectorAll('.statement-kicker, .statement-copy, .statement-sub, .section-meta, .section-heading > *, .about-stamp, .about-main > *, .journey-grid > h2, .toolkit-grid > h2, .contact-section .shell > p, .contact-section h2, .contact-email, .contact-bottom, .site-footer > *').forEach(node => node.classList.add('reveal'));
if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), { threshold: .12 });
  document.querySelectorAll('.reveal').forEach(node => observer.observe(node));
} else document.querySelectorAll('.reveal').forEach(node => node.classList.add('visible'));

// A bare local static server lists cv/; resolve its sole PDF without a build.
// Published builds contain cv/current.pdf and keep using that stable path.
async function resolveCvLinks() {
  const links = [...document.querySelectorAll('[data-cv-link]')];
  const directory = new URL('cv/', document.baseURI);
  try {
    const response = await fetch(directory, { cache: 'no-store' });
    if (!response.ok || !(response.headers.get('content-type') || '').includes('text/html')) return;
    const listing = new DOMParser().parseFromString(await response.text(), 'text/html');
    const pdfs = [...listing.querySelectorAll('a[href]')]
      .map(anchor => new URL(anchor.getAttribute('href'), directory))
      .filter(url => url.origin === directory.origin && url.pathname.startsWith(directory.pathname) && /\.pdf$/i.test(url.pathname));
    const sources = pdfs.filter(url => !url.pathname.endsWith('/current.pdf'));
    const selected = sources.length === 1 ? sources[0] : pdfs.length === 1 ? pdfs[0] : null;
    if (selected) links.forEach(link => { link.href = selected.href; });
  } catch { /* The built site already has the stable cv/current.pdf URL. */ }
}
resolveCvLinks();
