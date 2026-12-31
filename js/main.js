/* Builds the page from content.js, then adds the interactions.
   You normally don't need to edit this file. */
(() => {
  'use strict';

  const C = window.CONTENT;
  const I = window.ICONS;
  // Draft projects are reminders: hidden unless the address ends in ?drafts.
  const showDrafts = new URLSearchParams(location.search).has('drafts');
  if (C.projects?.items) C.projects.items = C.projects.items.filter((p) => !p.draft || showDrafts);
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- helpers ---------- */
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const initial = (name) => esc((name || '').trim().charAt(0).toUpperCase());
  const delay = (i) => `style="--d:${(i * 0.07).toFixed(2)}s"`;

  const icon = (name) => {
    const body = I.ui[name];
    if (!body && I.brand[name]) return brandSvg(I.brand[name]);
    return body ? `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>` : '';
  };
  const brandSvg = (d) => `<svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${d}"/></svg>`;
  const toolIcon = (name) => {
    const key = name.trim().toLowerCase();
    if (I.brand[key]) return brandSvg(I.brand[key]);
    return I.alias[key] ? icon(I.alias[key]) : '';
  };
  const tags = (list) => list?.length ? `<ul class="tags">${list.map((t) => `<li>${toolIcon(t)}${esc(t)}</li>`).join('')}</ul>` : '';
  const ext = 'target="_blank" rel="noopener noreferrer"';

  const P = C.person;

  const github = P.github ? `<a class="tile" href="${esc(P.github)}" ${ext} aria-label="GitHub">${icon('github')}</a>` : '';
  const points = (list) => list?.length ? `<ul class="points">${list.map((d) => `<li>${esc(d)}</li>`).join('')}</ul>` : '';
  const cover = (p) => {
    const draw = window.COVERS?.[p.cover];
    return draw ? `<svg class="cover" viewBox="0 0 640 400" aria-hidden="true">${draw()}</svg>` : '';
  };
  const badges = P.badges?.length ? `<ul class="badges">${P.badges.map((x) => `<li>${icon(x.icon)}<span><b>${esc(x.label)}</b>${x.note ? `<span class="mono">${esc(x.note)}</span>` : ''}</span></li>`).join('')}</ul>` : '';
  const rating = (n) => `<span class="rating" role="img" aria-label="${esc(n)} out of 5 stars">${icon('star').repeat(Math.round(n))}</span>`;
  // The field filter that is on. A project can show other media under a field: views: { mobile: { video, poster, length, text } }.
  let field = 'all';
  const media = (p) => (p.views?.[field] ? { ...p, ...p.views[field] } : p);
  const chip = (p) => p.video ? `<span class="chip chip--view mono" aria-hidden="true">Video demo${p.length ? ` · ${esc(p.length)}` : ''}</span>` : screens(p) > 1 ? `<span class="chip chip--view mono" aria-hidden="true">${screens(p)} screens</span>` : '';
  const picture = (p) => {
    // A project with a demo video shows a still from it, with a play sign. The video itself plays in the pop-up.
    if (p.video) return `<div class="shots shots--one shots--video"><img src="${esc(p.poster)}" alt="" loading="lazy" width="1600" height="1000"><span class="play" aria-hidden="true">${icon('play')}</span></div>`;
    const phones = (p.phones || []).slice(0, 2);
    const shown = (p.images || []).slice(0, p.wide && !phones.length ? 2 : 1);
    if (!shown.length && !phones.length) return cover(p);
    const imgs = shown.map((src) => `<img src="${esc(src)}" alt="" loading="lazy" width="1600" height="1000">`).join('')
      + phones.map((src) => `<img class="phone" src="${esc(src)}" alt="" loading="lazy" width="600" height="1298">`).join('');
    const style = phones.length ? ' shots--phones' : shown.length < 2 ? ' shots--one' : '';
    return `<div class="shots${style}">${imgs}</div>`;
  };
  // Where a review comes from: the logo and the name.
  const source = (key, label, date) => `<span class="source source--${esc(key)} mono">${icon(key)}${esc(label)}${date ? ` · ${esc(date)}` : ''}</span>`;
  const score = (n) => n ? `<span class="score">${rating(n)}<b>${Number(n).toFixed(1)}</b></span>` : '';
  const paragraphs = (text) => [].concat(text || []).filter(Boolean);
  const quote = (text) => paragraphs(text).map((x) => `<p>${esc(x)}</p>`).join('');
  const person = (r) => `${r.photo ? `<img class="avatar" src="${esc(r.photo)}" alt="" loading="lazy" width="48" height="48">` : `<span class="avatar" aria-hidden="true">${initial(r.name)}</span>`}<span><cite>${esc(r.name)}</cite><span class="mono">${esc(r.title || 'Upwork client')}</span></span>`;
  // A project done through Upwork: marked so, or carrying an Upwork review.
  const fromUpwork = (p) => !!(p.upwork || p.feedback?.rating || paragraphs(p.feedback?.text).length);
  // Client feedback, shown in the project's pop-up: stars always, the words and the name once they are filled in.
  const praise = (p) => {
    const f = p.feedback;
    const words = paragraphs(f?.text);
    if (!f?.rating && !words.length) return '';
    return `<figure class="praise${words.length ? '' : ' praise--stars'}">
      <div class="praise__top">${source('upwork', 'Upwork review', f.date)}${score(f.rating)}</div>
      ${words.length ? `<blockquote>${quote(words)}</blockquote>` : ''}
      ${f.name ? `<figcaption>${person(f)}</figcaption>` : ''}
    </figure>`;
  };
  // Upwork reviews are written once, on their project, and repeated in the testimonials.
  const upworkOrder = C.testimonials?.upworkOrder || [];
  const rank = (r) => { const k = upworkOrder.indexOf(r.name); return k < 0 ? upworkOrder.length : k; };
  const reviews = [
    ...(C.projects?.items || []).map((p, i) => ({ ...p.feedback, source: 'upwork', project: i })).filter((r) => paragraphs(r.text).length)
      .sort((a, b) => rank(a) - rank(b)),
    ...(C.testimonials?.items || [])
  ];
  const screens = (p) => (p.images?.length || 0) + (p.phones?.length || 0);
  const linkKinds = [['live', 'Live app', 'external-link'], ['demo', 'Demo', 'play'], ['code', 'Code', 'github']];
  // A private repo (private: true) keeps its URL for later but shows a note instead of a link that would 404.
  const projectLinks = (p, cls) => linkKinds.filter(([k]) => p[k] && !(k === 'code' && p.private)).map(([k, label, ic], i) =>
    `<a class="${cls(i)}" href="${esc(p[k])}" ${ext} aria-label="${label}: ${esc(p.name)} (opens in a new tab)">${icon(ic)}${label}</a>`).join('')
    + (p.code && p.private ? `<span class="repo-note">${icon('lock')}Private repo · code walkthrough on request</span>` : '');
  const categories = C.projects?.categories || {};
  // A project can sit in more than one field: type: ["fullstack", "mobile"].
  const types = (p) => [].concat(p.type || []).filter((k) => categories[k]);
  const fields = (p) => types(p).map((k) => categories[k]);
  // The satellite beside the introduction: each part is one kind of work, labelled with a real result.
  const heroSat = () => C.satellite?.length ? `
        <div class="hero__sat reveal" ${delay(3)}>
          ${satellite()}
          ${C.satellite.slice(0, 4).map((k, i) => `<p class="callout readout--${['tl', 'tr', 'bl', 'br'][i]} mono"><span class="accent">${esc(k.name)}</span><span>${esc(k.proof)}</span></p>`).join('')}
        </div>` : '';

  /* ---------- sections ---------- */
  const views = {
    home: () => `
      <div class="hero__in${P.photo || C.satellite?.length ? ' hero__in--side' : ''}">
        <div>
          ${P.status ? `<p class="status mono reveal"><i></i>Status · ${esc(P.status)}</p>` : ''}
          <h1 class="reveal" ${delay(1)}>${esc(P.name)}</h1>
          <p class="hero__role reveal" ${delay(2)}>${esc(P.role).replace(/[\w]+-[\w]+/g, '<span class="nowrap">$&</span>')}</p>
          ${badges ? `<div class="reveal" ${delay(3)}>${badges}</div>` : ''}
          <p class="hero__intro reveal" ${delay(3)}>${esc(P.intro)}</p>
          <div class="hero__btns reveal" ${delay(4)}>
            ${C.projects?.items?.length ? '<a class="btn" href="#projects">View programs</a>' : ''}
            ${P.tour?.video ? `<button class="btn" type="button" data-tour aria-haspopup="dialog">${icon('play')}Watch the tour${P.tour.length ? ` · ${esc(P.tour.length)}` : ''}</button>` : ''}
            ${github}
          </div>
          ${C.stats?.length ? `<div class="stats reveal" ${delay(5)}>${C.stats.map((s) => `<div class="panel"><b data-count="${esc(s.value)}">${esc(s.value)}</b><span class="mono">${esc(s.label)}</span></div>`).join('')}</div>` : ''}
        </div>
        ${P.photo ? `<img class="hero__photo reveal" ${delay(3)} src="${esc(P.photo)}" alt="Portrait of ${esc(P.name)}">` : heroSat()}
      </div>
      <p class="hero__scroll mono" aria-hidden="true">Scroll${icon('chevron-down')}</p>`,

    about: () => `
      <div class="about">
        <div class="panel panel--accent about__brief reveal">
          <div class="about__text">${[].concat(C.about.text).map((t) => `<p>${esc(t)}</p>`).join('')}</div>
          ${C.about.facts?.length ? `<dl class="facts">${C.about.facts.map((x) => `<div class="fact${x.wide ? ' fact--wide' : ''}"><span class="tile tile--accent">${icon(x.icon)}</span><div><dt class="mono">${esc(x.label)}</dt><dd>${esc(x.value)}</dd></div></div>`).join('')}</dl>` : ''}
        </div>
      </div>`,

    skills: () => `
      <div class="skills">
        <div class="panel constellation reveal">
          <div class="row mono"><span class="accent">Constellation · Ref</span><span>N = ${C.skills.items.length}</span></div>
          ${constellation(C.skills.items)}
          <div class="row row--foot mono" style="margin-top:0"><span>Active · <span id="active-skill"></span></span><span class="accent">Signal acq</span></div>
        </div>
        ${C.skills.items.map((k, i) => `
        <article class="panel panel--live skill reveal" data-skill="${i}" ${delay(i % 2 + 1)}>
          <div class="skill__top"><span class="tile tile--accent">${icon(k.icon) || icon('code-xml')}</span><h3>${esc(k.name)}</h3></div>
          <p>${esc(k.text)}</p>
          ${tags(k.tools)}
        </article>`).join('')}
      </div>`,

    experience: () => `
      <ol class="timeline" id="timeline">
        ${C.experience.items.map((j) => `
        <li class="panel panel--live job reveal">
          <i class="job__dot" aria-hidden="true"></i>
          <div class="job__head"><p class="job__meta mono">${esc(j.dates)}</p>${j.mark ? `<span class="job__mark mono">${esc(j.mark)}</span>` : ''}</div>
          <h3>${esc(j.role)}</h3>
          <p class="job__co">${esc(j.company)}</p>
          ${j.text ? `<p class="job__txt">${esc(j.text)}</p>` : ''}
          ${points(j.points)}
          ${j.earlier?.length ? `<ul class="earlier">${j.earlier.map((e) => `<li><b>${esc(e.name)}</b><span class="mono">${esc(e.dates)}</span><p>${esc(e.text)}</p></li>`).join('')}</ul>` : ''}
        </li>`).join('')}
      </ol>`,

    projects: () => {
      const items = C.projects.items;
      const count = (k) => items.filter((p) => types(p).includes(k)).length;
      // A field shows once it has a project, or before that when it is marked show: true.
      const used = Object.keys(categories).filter((k) => count(k) || categories[k].show);
      const button = (key, label, n) => `<button class="filter__btn" type="button" data-filter="${esc(key)}" aria-pressed="${key === 'all'}">${esc(label)} <span>${n}</span></button>`;
      return `
      ${used.length > 1 ? `<div class="filter reveal" role="group" aria-label="Filter projects">${button('all', 'All', items.length)}${used.map((k) => button(k, categories[k].label, count(k))).join('')}</div>` : ''}
      <p class="projects__empty" role="status" hidden></p>
      <div class="projects">
        ${items.map((p, i) => `
        <article class="project${p.wide ? ' project--wide' : ''}${p.draft ? ' project--draft' : ''} reveal" data-type="${esc(types(p).join(' '))}" ${delay(i % 2)}>
          <div class="project__pic">
            ${picture(p)}
            ${fromUpwork(p) ? `<span class="chip chip--upwork mono">${icon('upwork')}Upwork project</span>` : ''}
            ${chip(p)}
          </div>
          <div class="project__body">
            ${p.draft ? '<p class="project__draft mono">Draft · hidden from visitors</p>' : ''}
            ${fields(p).length ? `<p class="project__field mono">${icon(fields(p)[0].icon)}${fields(p).map((f) => `<b>${esc(f.label)}</b>`).join('')}${(p.labels || []).map((l) => `<span>${esc(l)}</span>`).join('')}</p>` : ''}
            <h3>${esc(p.name)}</h3>
            <p class="project__txt">${esc(p.text)}</p>
            ${p.wide ? points(p.details) : ''}
            ${p.draft ? points(p.todo) : ''}
            ${tags(p.tools)}
            <div class="project__end">
              <div class="project__bar">
                <button class="project__open mono" type="button" data-open="${i}" aria-haspopup="dialog" aria-label="Mission brief: ${esc(p.name)}">Mission brief ${icon('chevron-right')}</button>
                <span class="project__links">${projectLinks(p, () => 'project__link')}</span>
              </div>
            </div>
          </div>
        </article>`).join('')}
      </div>`;
    },

    testimonials: () => {
      const { sources = {} } = C.testimonials;
      const groups = Object.keys(sources).map((k) => ({ ...sources[k], key: k, list: reviews.filter((t) => t.source === k) })).filter((g) => g.list.length);
      const open = (t, label) => `<button class="log__open mono" type="button" data-original="${reviews.indexOf(t)}" aria-haspopup="dialog" aria-label="${label}: ${esc(t.name)}">${label} ${icon('chevron-right')}</button>`;
      return groups.map((g) => `
      ${groups.length > 1 ? `<h3 class="logs__head reveal">${esc(g.heading)}</h3>` : ''}
      <div class="logs${g.list.length % 3 ? ' logs--two' : ''}">
        ${g.list.map((t, i) => `
        <figure class="panel panel--live log reveal" ${delay(i % 3)}>
          <div class="log__top">${source(g.key, g.label, t.date)}${t.rating ? score(t.rating) : icon('quote')}</div>
          ${t.project >= 0 ? `<p class="log__project">${esc(C.projects.items[t.project].name)}</p>` : ''}
          <blockquote${t.project >= 0 ? ' class="is-cut"' : ''}>${esc(paragraphs(t.text).join(' '))}</blockquote>
          <figcaption>${person(t)}</figcaption>
          ${t.screenshot ? open(t, 'View original') : t.project >= 0 ? open(t, 'Read full review') : ''}
        </figure>`).join('')}
      </div>`).join('');
    },

    contact: () => `
      <div class="contact">
        <div class="panel panel--accent contact__card reveal">
          ${C.contact.heading ? `<h3>${esc(C.contact.heading)}</h3>` : ''}
          ${C.contact.note ? `<p>${esc(C.contact.note)}</p>` : ''}
          ${badges}
          <div class="contact__btns">
            ${P.upwork ? `<a class="btn btn--solid" href="${esc(P.upwork)}" ${ext}>${icon('upwork')} Open Upwork</a>` : ''}
            ${P.github ? `<a class="btn" href="${esc(P.github)}" ${ext}>${icon('github')} View GitHub</a>` : ''}
            ${P.resume ? `<a class="btn" href="${esc(P.resume)}" ${ext}>${icon('file-text')} Resume</a>` : ''}
          </div>
        </div>
        ${(C.contact.cards || []).map((c, i) => `
        <div class="panel contact__card reveal" ${delay(i + 1)}>
          <h3>${esc(c.title)}</h3>
          ${points(c.items)}
        </div>`).join('')}
      </div>`
  };

  /* ---------- drawings ---------- */
  // Each part is one of Steve's disciplines: the left wing holds data, the antenna is AI,
  // the right wing is an application window, and the devices below feed the ground link.
  function satellite() {
    const n = (k) => Array.from({ length: k }, (_, i) => i);
    const cells = n(12).map((i) => `<rect class="cell" style="--i:${(i * 5) % 12}" x="${71 + (i % 4) * 22.5}" y="${193 + Math.floor(i / 4) * 19}" width="18.5" height="15" stroke="none" fill="var(--accent)"/>`).join('');
    const devices = [116, 168, 220, 272, 324].map((x, i) => {
      const y = 376 - Math.abs(i - 2) * 12;
      return `<path class="uplink" style="--i:${i}" d="M${x} ${y - 8}L220 278"/><rect x="${x - 7}" y="${y - 5}" width="14" height="10" rx="2" fill="var(--core)"/><circle cx="${x}" cy="${y}" r="1.8" fill="var(--accent)" stroke="none"/>`;
    }).join('');
    return `<svg viewBox="0 0 440 440" fill="none" stroke="var(--accent)" stroke-width="1.3" aria-hidden="true">
      <circle cx="220" cy="220" r="172" stroke-dasharray="2 4" opacity=".35"/><circle cx="220" cy="220" r="112" opacity=".14"/>
      <path d="M92 54V184M348 54L256 132M92 386V352L112 366M348 386V256" opacity=".4"/>
      <g opacity=".85">${devices}</g>
      <g class="sat">
        <rect x="68" y="190" width="92" height="60" fill="var(--core)"/>${cells}
        <rect x="280" y="190" width="92" height="60" fill="var(--core)"/><path d="M280 202h92M304 202v48"/><path d="M286 196h1M292 196h1M298 196h1" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M286 212h12M286 220h12M286 228h12" opacity=".6"/><path d="M312 242v-12M322 242v-22M332 242v-16M342 242v-28M352 242v-20M362 242v-32" stroke-width="5" opacity=".75"/>
        <path d="M160 214h18M160 226h18M262 214h18M262 226h18"/>
        <path d="M178 196l10-10h64l10 10v48l-10 10h-64l-10-10z" fill="var(--core)"/>
        <path d="M200 208L220 200L240 208M200 208L220 220L240 208M200 232L220 220L240 232M200 232L220 240L240 232M200 208V232M240 208V232" opacity=".55"/>
        ${[[200, 208], [220, 200], [240, 208], [200, 232], [220, 240], [240, 232]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="var(--core)"/>`).join('')}<circle class="core" cx="220" cy="220" r="5" fill="var(--accent)" stroke="none"/>
        <path d="M220 186v-20M194 138c4 20 48 20 52 0M194 138q26-9 52 0M220 153v-24"/><circle cx="220" cy="126" r="3" fill="var(--accent)" stroke="none"/>
        ${n(3).map((i) => `<path class="wave" style="--i:${i}" d="M${209 - i * 8} ${116 - i * 8}q${11 + i * 8}-${9 + i * 4} ${22 + i * 16} 0"/>`).join('')}
        <path d="M206 254l-5 14h12l-2-14M234 254l5 14h-12l2-14"/>
      </g>
      <g class="orbit__spin" style="--t:26s;transform-origin:220px 220px"><circle cx="392" cy="220" r="10" fill="var(--accent)" stroke="none" opacity=".2"/><circle cx="392" cy="220" r="4" fill="var(--accent)" stroke="none"/></g>
    </svg>`;
  }

  function constellation(items) {
    const n = items.length;
    const wobble = [0, -16, 8, -22, 4, -12, 12, -6];   // keeps the shape from being a perfect polygon
    const pts = items.map((_, i) => {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
      const r = 168 + wobble[i % wobble.length];
      return [220 + Math.cos(a) * r, 220 + Math.sin(a) * r].map((v) => +v.toFixed(1));
    });
    const edges = n > 2 ? `<polygon class="edge" points="${pts.map((p) => p.join()).join(' ')}"/>` : '';
    return `<svg viewBox="0 0 440 440" fill="none" role="group" aria-label="Skill areas">
      ${edges}
      ${pts.map((p, i) => `<line class="spoke" data-spoke="${i}" x1="220" y1="220" x2="${p[0]}" y2="${p[1]}"/>`).join('')}
      <circle class="pulse" cx="220" cy="220" r="28"/><circle class="pulse" cx="220" cy="220" r="28"/>
      <circle cx="220" cy="220" r="20" fill="var(--bg)" stroke="var(--accent)" stroke-width="2" opacity=".8"/><circle cx="220" cy="220" r="9" fill="var(--accent)"/>
      ${pts.map((p, i) => `<g class="node" data-node="${i}" tabindex="0" role="button" aria-label="${esc(items[i].name)}"><circle class="halo" cx="${p[0]}" cy="${p[1]}" r="24"/><circle class="dot" cx="${p[0]}" cy="${p[1]}" r="8"/></g>`).join('')}
    </svg>`;
  }

  /* ---------- build the page ---------- */
  const navNames = { home: 'Home', about: 'About', skills: 'Skills', experience: 'Experience', projects: 'Projects', testimonials: 'Testimonials', contact: 'Open comms' };
  const narrow = new Set(['experience', 'contact']);
  const hasContent = (id) => id === 'home' || id === 'contact' || (id === 'about' ? C.about?.text?.length : id === 'testimonials' ? reviews.length : C[id]?.items?.length);
  const ids = Object.keys(navNames).filter(hasContent);

  $('#main').innerHTML = ids.map((id) => {
    if (id === 'home') return `<section class="hero" id="home" aria-label="Introduction">${views.home()}</section>`;
    const s = C[id];
    return `<section class="section" id="${id}" aria-labelledby="h-${id}"><div class="wrap${narrow.has(id) ? ' wrap--narrow' : ''}">
      <header class="head reveal"><h2 id="h-${id}">${esc(s.title)}</h2>${s.subtitle ? `<p>${esc(s.subtitle)}</p>` : ''}</header>
      ${views[id]()}</div></section>`;
  }).join('');

  $('#nav').innerHTML = `<div class="nav__in">
    <a class="brand" href="#home" aria-label="${esc(P.name)}: back to the top"><span class="brand__mark">${window.LOGO || icon('radio')}</span></a>
    <nav class="nav__links" id="menu" aria-label="Main">${ids.map((id) => `<a href="#${id}"${id === 'contact' ? ' class="only-menu"' : ''}>${navNames[id]}</a>`).join('')}</nav>
    <div class="nav__side">
    <button class="nav__theme" type="button"></button>
    <a class="nav__cta" href="#contact">Open comms</a>
    <button class="nav__toggle" type="button" aria-expanded="false" aria-controls="menu" aria-label="Menu">${icon('menu')}</button></div></div>`;

  $('#footer').innerHTML = `<div class="footer__in">
    <div><p class="footer__name">${esc(P.name)}</p><p class="mono dim">© ${new Date().getFullYear()}</p>${P.privacy ? `<p class="mono dim footer__privacy">${esc(P.privacy)}</p>` : ''}</div>
    <div class="footer__right">${github}</div></div>`;

  /* ---------- menu ---------- */
  const nav = $('#nav');
  const toggle = $('.nav__toggle');
  const setMenu = (open) => {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', open);
    toggle.innerHTML = icon(open ? 'x' : 'menu');
  };
  toggle.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
  $('#menu').addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  // composedPath, not contains(): the tapped icon has already been swapped out by now.
  document.addEventListener('click', (e) => { if (!e.composedPath().includes(nav)) setMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); toggle.focus(); }
  });

  /* ---------- scroll: active link, timeline line, header ---------- */
  const sections = ids.map((id) => document.getElementById(id));
  const navLinks = $$('#menu a, .nav__cta');
  const timeline = $('#timeline');
  const jobs = $$('.job');
  let current = '';
  const onScroll = () => {
    nav.classList.toggle('is-solid', scrollY > 24);
    const mark = innerHeight * 0.4;
    let active = sections.filter((s) => s.getBoundingClientRect().top <= mark).pop() || sections[0];
    if (scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 4) active = sections[sections.length - 1];
    if (active.id !== current) {
      current = active.id;
      navLinks.forEach((a) => a.getAttribute('href') === `#${current}` ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
    }
    if (timeline) {
      const r = timeline.getBoundingClientRect();
      const line = innerHeight * 0.65;
      timeline.style.setProperty('--p', calm ? 1 : Math.min(1, Math.max(0, (line - r.top) / r.height)).toFixed(3));
      jobs.forEach((j) => j.classList.toggle('is-past', calm || j.getBoundingClientRect().top + 24 < line));
    }
  };
  let queued = false;
  const queueScroll = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; onScroll(); }); } };
  addEventListener('scroll', queueScroll, { passive: true });
  addEventListener('resize', queueScroll);
  onScroll();

  /* ---------- reveal on scroll + counting numbers ---------- */
  const countUp = (el) => {
    const [, before, digits, after] = el.dataset.count.match(/^(\D*)(\d+)(.*)$/) || [];
    if (calm || !digits) return;
    const end = Number(digits);
    const t0 = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - t0) / 1100);
      el.textContent = before + Math.round(end * (1 - (1 - k) ** 3)) + after;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    // Also reveal anything already scrolled past, so jumping down the page leaves no gaps.
    if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
    e.target.classList.add('is-in');
    $$('[data-count]', e.target).forEach(countUp);
    io.unobserve(e.target);
  }), { rootMargin: '0px 0px -8% 0px' });
  $$('.reveal').forEach((el) => io.observe(el));

  /* ---------- skills: cards and constellation light up together ---------- */
  const cards = $$('[data-skill]');
  const nodes = $$('[data-node]');
  const spokes = $$('[data-spoke]');
  const pick = (i) => {
    [cards, nodes, spokes].forEach((set) => set.forEach((el, k) => el.classList.toggle('is-on', k === i)));
    nodes.forEach((el, k) => $('.dot', el).setAttribute('r', k === i ? 12 : 8));
    $('#active-skill').textContent = C.skills.items[i].name;
  };
  if (cards.length) {
    cards.forEach((el, i) => { el.addEventListener('mouseenter', () => pick(i)); el.addEventListener('click', () => pick(i)); });
    nodes.forEach((el, i) => {
      ['mouseenter', 'focus', 'click'].forEach((ev) => el.addEventListener(ev, () => pick(i)));
      el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(i); } });
    });
    pick(0);
  }

  /* ---------- project pop-up ---------- */
  const brief = $('#brief');
  let shots = [];
  let shot = 0;
  const showShot = (i) => {
    shot = (i + shots.length) % shots.length;
    const { name, files, phone } = shots[shot];
    const imgs = files.map((src) => `<img${phone ? ' class="phone"' : ''} src="${esc(src)}" alt="${phone ? 'Phone screen' : 'Screenshot'} of ${esc(name)}">`).join('');
    $('.brief__pic', brief).innerHTML = phone ? `<div class="phones">${imgs}</div>` : imgs;
    // Diagrams and screenshots have small text, so each one can open at full size. Phone screens are readable as they are.
    const zoom = $('.brief__zoom', brief);
    if (zoom) { zoom.hidden = !!phone; zoom.href = files[0]; $('.brief__label', brief).hidden = !phone; }
    const c = $('.brief__count', brief);
    if (c) c.textContent = `${shot + 1} / ${shots.length}`;
  };
  const showBrief = () => {
    document.documentElement.style.overflow = 'hidden';
    if (!brief.open) brief.showModal();
    $('[data-close]', brief).focus();
    brief.scrollTop = 0;
  };
  // Anonymous counts of what visitors open (GoatCounter events), sent to their own site so they stay out of the visit totals.
  // Nothing happens if the counter did not load.
  const track = (path) => {
    const g = window.goatcounter;
    if (!g?.count || !g.events) return;
    const visits = g.endpoint;
    try { g.endpoint = g.events; g.count({ path, title: path, event: true }); } catch {} finally { g.endpoint = visits; }
  };
  const openBrief = (i) => {
    const p = media(C.projects.items[i]);
    track(`Opened: ${p.name}`);
    const kind = fields(p).map((f) => f.label).join(' + ');
    // Phone screens share a slide, as many as fit side by side. Every other image gets its own.
    const fit = innerWidth < 700 ? 2 : 3;
    const phones = p.video ? [] : p.phones || [];
    shots = p.video ? [] : [
      ...phones.filter((_, k) => k % fit === 0).map((_, k) => ({ name: p.name, phone: true, files: phones.slice(k * fit, k * fit + fit) })),
      ...(p.images || []).map((src) => ({ name: p.name, files: [src] }))
    ];
    // The demo video has its captions drawn in, so it can start without sound.
    const video = p.video ? `<video class="brief__video" src="${esc(p.video)}" poster="${esc(p.poster)}" controls playsinline muted autoplay preload="metadata" aria-label="Video demo of ${esc(p.name)}"></video>` : '';
    brief.innerHTML = `
      <button class="sq brief__close" type="button" data-close aria-label="Close">${icon('x')}</button>
      <div class="brief__pic${phones.length ? ' brief__pic--phones' : ''}${video ? ' brief__pic--video' : ''}">${video || (shots.length ? '' : cover(p))}</div>
      ${shots.length > 1 || shots.some((s) => !s.phone) ? `<div class="brief__nav"><span class="brief__label mono">Screens</span><a class="brief__zoom mono" href="#" ${ext} aria-label="Open the full-size picture in a new tab">${icon('external-link')}Full size</a>${shots.length > 1 ? `<button class="sq" type="button" data-step="-1" aria-label="Previous screens">${icon('chevron-left')}</button><span class="brief__count mono" role="status"></span><button class="sq" type="button" data-step="1" aria-label="Next screens">${icon('chevron-right')}</button>` : ''}</div>` : ''}
      <div class="brief__body">
        <p class="mono accent" style="margin:0;font-size:10px">${[kind, fromUpwork(p) && 'Upwork project'].filter(Boolean).map(esc).join(' · ')}</p>
        <h2 id="brief-title">${esc(p.name)}</h2>
        ${p.role ? `<p class="brief__role">${esc(p.role)}</p>` : ''}
        <p>${esc(p.text)}</p>
        ${points(p.details)}
        ${praise(p)}
        ${tags(p.tools)}
        ${p.live || p.demo || p.code ? `<div class="brief__links">${projectLinks(p, (k) => `btn${k ? '' : ' btn--solid'}`)}</div>` : ''}
        ${p.internal && !p.demo && !p.live ? `<p class="brief__note">${icon('lock')}${esc(C.projects.internalNote)}</p>` : ''}
      </div>`;
    if (shots.length) showShot(0);
    showBrief();
  };
  // The same pop-up shows a review in full: the original screenshot, or all of its text.
  const openOriginal = (i) => {
    const t = reviews[i];
    const from = C.testimonials.sources[t.source].label;
    shots = [];
    brief.innerHTML = `
      <button class="sq brief__close" type="button" data-close aria-label="Close">${icon('x')}</button>
      <div class="brief__body">
        <p style="margin:0">${source(t.source, from, t.date)}</p>
        <h2 id="brief-title">${esc(t.name)}</h2>
        ${t.screenshot ? '' : `${t.title ? `<p class="brief__role">${esc(t.title)}</p>` : ''}
        <div class="review__score">${score(t.rating)}</div>
        <blockquote class="review">${quote(t.text)}</blockquote>
        ${t.project >= 0 ? `<div class="brief__links"><button class="btn btn--solid" type="button" data-project="${t.project}">See the project ${icon('arrow-right')}</button></div>` : ''}`}
        ${t.screenshot ? `<div class="original" tabindex="0" role="group" aria-label="Original screenshot"><img src="${esc(t.screenshot)}" alt="${esc(from)} screenshot of the review by ${esc(t.name)}. The card has the same text."></div>
        <p class="original__note">Screenshot from ${esc(from)}, with the account owner's private controls cropped out.</p>` : ''}
      </div>`;
    showBrief();
  };
  // The tour: short clips from every project video, with captions drawn in.
  const openTour = () => {
    const t = P.tour;
    track('Opened: tour');
    shots = [];
    brief.innerHTML = `
      <button class="sq brief__close" type="button" data-close aria-label="Close">${icon('x')}</button>
      <div class="brief__pic brief__pic--video"><video class="brief__video" src="${esc(t.video)}" poster="${esc(t.poster)}" controls playsinline muted autoplay preload="metadata" aria-label="Video tour of the projects"></video></div>
      <div class="brief__body">
        <p class="mono accent" style="margin:0;font-size:10px">Portfolio tour</p>
        <h2 id="brief-title">Twelve projects in under 90 seconds</h2>
        <p>Each clip comes from the project's full demo. Open any project card for the whole walkthrough.</p>
        <div class="brief__links"><a class="btn btn--solid" href="#projects" data-close>See the projects ${icon('arrow-right')}</a></div>
      </div>`;
    showBrief();
  };
  $$('[data-tour]').forEach((b) => b.addEventListener('click', openTour));
  $$('[data-original]').forEach((b) => b.addEventListener('click', () => openOriginal(+b.dataset.original)));
  $$('[data-open]').forEach((b) => b.addEventListener('click', () => openBrief(+b.dataset.open)));
  // A video watched to the end, and links out to code or live apps.
  brief.addEventListener('ended', (e) => { if (e.target.tagName === 'VIDEO') track(`Watched to the end: ${$('#brief-title', brief)?.textContent || 'video'}`); }, true);
  document.addEventListener('click', (e) => { const a = e.target.closest?.('a[href^="http"]'); if (a) track(`Link: ${a.href}`); });
  // Each section is counted once per visit, once scrolling has stopped for a second with it between a fifth and half of the way down the screen.
  // So a jump from the menu counts only where it lands. At the very end of the page, the sections still on screen count too.
  const unseen = new Set(ids.filter((id) => id !== 'home'));
  let still;
  const look = () => {
    const end = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
    unseen.forEach((id) => {
      const r = document.getElementById(id)?.getBoundingClientRect();
      if (r && r.top < (end ? innerHeight : innerHeight / 2) && r.bottom > innerHeight / 5) { unseen.delete(id); track(`Viewed: ${navNames[id]}`); }
    });
    if (!unseen.size) removeEventListener('scroll', wait);
  };
  const wait = () => { clearTimeout(still); still = setTimeout(look, 1000); };
  addEventListener('scroll', wait, { passive: true });
  wait();
  brief.addEventListener('close', () => { document.documentElement.style.overflow = ''; $('video', brief)?.pause(); });
  brief.addEventListener('click', (e) => {
    if (e.target === brief || e.target.closest('[data-close]')) return brief.close();
    const go = e.target.closest('[data-project]');
    if (go) return openBrief(+go.dataset.project);
    const s = e.target.closest('[data-step]');
    if (s) showShot(shot + +s.dataset.step);
  });
  brief.addEventListener('keydown', (e) => {
    if (shots.length < 2) return;
    if (e.key === 'ArrowRight') showShot(shot + 1);
    if (e.key === 'ArrowLeft') showShot(shot - 1);
  });

  /* ---------- project filter ---------- */
  const filters = $$('[data-filter]');
  filters.forEach((b) => b.addEventListener('click', () => {
    filters.forEach((x) => x.setAttribute('aria-pressed', x === b));
    const f = b.dataset.filter;
    // Projects with media for this field swap their picture, chip and text.
    field = f;
    $$('.project').forEach((el) => {
      const p = C.projects.items[+$('[data-open]', el).dataset.open];
      if (!p.views) return;
      const m = media(p), pic = $('.project__pic', el);
      const old = $('.shots, .cover', pic);
      if (old) old.outerHTML = picture(m); else pic.insertAdjacentHTML('afterbegin', picture(m));
      const c = $('.chip--view', pic);
      if (c) c.outerHTML = chip(m); else pic.insertAdjacentHTML('beforeend', chip(m));
      $('.project__txt', el).textContent = m.text;
    });
    let shown = 0;
    $$('.project').forEach((el) => { el.hidden = f !== 'all' && !el.dataset.type.split(' ').includes(f); shown += !el.hidden; });
    // A field with no projects yet says so, instead of leaving a blank space.
    const empty = $('.projects__empty');
    if (empty) { empty.hidden = !!shown; empty.textContent = shown ? '' : (C.projects.categories[f]?.empty || 'More projects are on the way.'); }
    queueScroll();
  }));

  /* ---------- starfield ---------- */
  const cv = $('#stars');
  const ctx = cv.getContext('2d');
  let stars = [];
  let W = 0;
  let H = 0;
  let starColor = '#dcebff';
  let starAlpha = 1;
  const sizeStars = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(150, (W * H) / 11000));
    stars = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, z: 0.2 + Math.random() * 0.8, p: Math.random() * 6.28 }));
    if (calm) drawStars(0);
  };
  const drawStars = (t) => {
    ctx.clearRect(0, 0, W, H);
    if (!starAlpha) return;
    ctx.fillStyle = starColor;
    for (const s of stars) {
      const x = (((s.x + t * 0.003 * s.z) % W) + W) % W;
      const y = (((s.y - (calm ? 0 : scrollY) * 0.12 * s.z) % H) + H) % H;
      ctx.globalAlpha = starAlpha * (0.16 + 0.5 * s.z) * (0.7 + 0.3 * Math.sin(t * 0.0014 + s.p));
      ctx.beginPath();
      ctx.arc(x, y, 0.4 + s.z * 0.8, 0, 6.29);
      ctx.fill();
    }
  };
  sizeStars();
  let lastW = innerWidth;
  addEventListener('resize', () => { if (innerWidth !== lastW || innerHeight > H) { lastW = innerWidth; sizeStars(); } });
  if (!calm) {
    const loop = (t) => { drawStars(t); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  }

  /* ---------- light / dark theme ----------
     index.html sets the saved theme before the page draws; this handles the rest. */
  const root = document.documentElement;
  const themeBtn = $('.nav__theme');
  const setTheme = (name) => {
    root.dataset.theme = name;
    ['accent', 'accent2'].forEach((k) => {
      const value = C.theme?.[name]?.[k];
      if (value) root.style.setProperty(`--${k}`, value); else root.style.removeProperty(`--${k}`);
    });
    const css = getComputedStyle(root);
    starColor = css.getPropertyValue('--star').trim();
    const alpha = parseFloat(css.getPropertyValue('--star-alpha'));
    starAlpha = Number.isFinite(alpha) ? alpha : 1;
    $('meta[name="theme-color"]').content = css.getPropertyValue('--bg').trim();
    const next = name === 'dark' ? 'light' : 'dark';
    themeBtn.innerHTML = icon(next === 'light' ? 'sun' : 'moon');
    themeBtn.setAttribute('aria-label', `Switch to ${next} theme`);
    themeBtn.title = `Switch to ${next} theme`;
    if (calm) drawStars(0);
  };
  setTheme(root.dataset.theme === 'light' ? 'light' : 'dark');
  themeBtn.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('sk-theme', next); } catch { /* storage blocked: the choice lasts until reload */ }
    if (document.startViewTransition && !calm) document.startViewTransition(() => setTheme(next)); else setTheme(next);
  });

  // The page is built by script, so a link such as site.com/#projects needs a nudge.
  if (location.hash.length > 1) {
    try { document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView({ behavior: 'instant' }); } catch { /* malformed hash */ }
  }
})();
