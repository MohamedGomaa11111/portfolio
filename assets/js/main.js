/**
 * Mohamed Gomaa — Luxury Animated Portfolio Engine
 * 14 Projects · Aviation Flagships · Live Motion · Bilingual EN/AR
 */

(function () {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const PROJECTS = Array.isArray(window.PROJECTS_DATA) ? window.PROJECTS_DATA : [];
  const CATEGORIES = Array.isArray(window.FILTER_CATEGORIES) ? window.FILTER_CATEGORIES : [];

  const state = {
    lang: localStorage.getItem('mg_portfolio_lang') === 'AR' ? 'AR' : 'EN',
    filter: 'all',
    lastTrigger: null,
    countersDone: false
  };

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const esc = (v) => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  const loc = (o, en, ar) => (state.lang === 'AR' && o[ar]) ? o[ar] : (o[en] ?? '');
  const trackEvent = (name, params) => {
    if (window.PortfolioAnalytics && typeof window.PortfolioAnalytics.track === 'function') {
      window.PortfolioAnalytics.track(name, params);
    }
  };

  function filteredList(cat) {
    return cat === 'all' ? PROJECTS.slice() : PROJECTS.filter((p) => (p.categories || []).includes(cat));
  }

  /* 1. FAST INTRO CURTAIN */
  function initIntro() {
    const curtain = $('#intro-curtain');
    if (!curtain) return;
    if (reducedMotion.matches) { curtain.style.display = 'none'; return; }
    window.setTimeout(() => curtain.classList.add('done'), 620);
    window.setTimeout(() => { curtain.style.display = 'none'; }, 1300);
  }

  /* 2. FOOTER YEAR */
  function initYear() {
    const el = $('#current-year');
    if (el) el.textContent = String(new Date().getFullYear());
  }

  /* 3. NAVBAR, SCROLL PROGRESS & MOBILE DRAWER */
  function initNav() {
    const header = $('#site-header');
    const bar = $('#scroll-progress');
    const navLinks = $$('.primary-nav .nav-link');
    const sections = $$('main section[id]');
    const toggle = $('#nav-toggle');
    const drawer = $('#mobile-drawer');

    let ticking = false;
    function onScroll() {
      const y = window.scrollY || 0;
      if (header) header.classList.toggle('scrolled', y > 30);
      if (bar) {
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        bar.style.transform = `scaleX(${Math.min(1, y / max)})`;
      }
      let cur = 'hero';
      sections.forEach((s) => { if (y >= s.offsetTop - 180) cur = s.id; });
      navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${cur}`));
      ticking = false;
    }
    window.addEventListener('scroll', () => {
      if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
    }, { passive: true });
    onScroll();

    function setDrawer(open) {
      if (!toggle || !drawer) return;
      toggle.setAttribute('aria-expanded', String(open));
      drawer.setAttribute('aria-hidden', String(!open));
      drawer.classList.toggle('open', open);
    }
    if (toggle && drawer) {
      toggle.addEventListener('click', () => setDrawer(toggle.getAttribute('aria-expanded') !== 'true'));
      $$('.mobile-link', drawer).forEach((a) => a.addEventListener('click', () => setDrawer(false)));
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setDrawer(false); });
      window.addEventListener('resize', () => { if (window.innerWidth > 980) setDrawer(false); });
    }

    const topBtn = $('#back-to-top');
    if (topBtn) topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'auto' : 'smooth' }));
  }

  /* 4. TYPING ROLE EFFECT */
  const ROLES_EN = ['Aviation BI Systems', 'SQL Server Warehouses', 'Executive Power BI', 'Python & ML Pipelines', 'AI Analytics Platforms'];
  const ROLES_AR = ['ذكاء أعمال الطيران', 'مستودعات SQL Server', 'لوحات Power BI التنفيذية', 'مسارات Python وتعلم الآلة', 'تطبيقات الذكاء الاصطناعي'];
  let roleIdx = 0, charIdx = 0, deleting = false, typeTimer = null;

  function runTyping() {
    const el = $('#typing-text');
    if (!el) return;
    const list = state.lang === 'AR' ? ROLES_AR : ROLES_EN;
    if (reducedMotion.matches) { el.textContent = list[0]; return; }
    const word = list[roleIdx % list.length];
    if (deleting) {
      charIdx = Math.max(0, charIdx - 1);
      el.textContent = word.slice(0, charIdx);
    } else {
      charIdx = Math.min(word.length, charIdx + 1);
      el.textContent = word.slice(0, charIdx);
    }
    let delay = deleting ? 40 : 75;
    if (!deleting && charIdx === word.length) { deleting = true; delay = 1800; }
    else if (deleting && charIdx === 0) { deleting = false; roleIdx = (roleIdx + 1) % list.length; delay = 320; }
    typeTimer = window.setTimeout(runTyping, delay);
  }

  /* 5. HERO PORTRAIT 3D TILT */
  function initPortrait() {
    const card = $('#hero-tilt-card');
    if (card && !reducedMotion.matches) {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(1000px) rotateY(${x * 11}deg) rotateX(${-y * 11}deg)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg)';
      });
    }
  }

  /* 6. HERO PARTICLE CANVAS + CURSOR SPOTLIGHT */
  function initParticles() {
    const canvas = $('#hero-particles');
    if (!canvas || reducedMotion.matches) return;
    const ctx = canvas.getContext('2d');
    let w, h;
    function resize() {
      w = canvas.width = canvas.parentElement.offsetWidth;
      h = canvas.height = canvas.parentElement.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const pts = Array.from({ length: Math.min(48, Math.floor(window.innerWidth / 28)) }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.45, vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 2 + 0.8,
      c: Math.random() > 0.35 ? '245,185,66' : '56,189,248'
    }));

    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.c}, 0.55)`; ctx.fill();
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j];
          const dx = p.x - q.x, dy = p.y - q.y;
          const d = Math.hypot(dx, dy);
          if (d < 120) {
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(245,185,66,${0.12 * (1 - d / 120)})`;
            ctx.lineWidth = 0.7; ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    }
    draw();
  }

  function initSpotlights() {
    if (reducedMotion.matches) return;
    const glow = $('#cursor-glow');
    document.addEventListener('pointermove', (e) => {
      if (glow) {
        glow.style.opacity = '1';
        glow.style.left = `${e.clientX}px`;
        glow.style.top = `${e.clientY}px`;
      }
      const card = e.target.closest('.spotlight-card');
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      }
    }, { passive: true });
  }

  /* 7. SCROLL REVEAL & COUNTERS */
  let revObs = null;
  function initReveals() {
    const els = $$('.reveal');
    if (reducedMotion.matches || !('IntersectionObserver' in window)) {
      els.forEach((e) => e.classList.add('is-visible')); return;
    }
    revObs = new IntersectionObserver((entries, obs) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-visible'); obs.unobserve(en.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    els.forEach((e) => revObs.observe(e));
  }

  function observeInside(root) {
    $$('.reveal', root).forEach((el) => {
      if (reducedMotion.matches || !revObs) el.classList.add('is-visible');
      else revObs.observe(el);
    });
  }

  function initCounters() {
    const stats = $('#stats');
    const nodes = $$('.counter');
    if (!stats || !nodes.length) return;
    const finish = () => nodes.forEach((n) => {
      const t = parseFloat(n.dataset.target || '0'), d = parseInt(n.dataset.decimals || '0', 10);
      n.textContent = d > 0 ? t.toFixed(d) : String(Math.round(t));
    });
    if (reducedMotion.matches || !('IntersectionObserver' in window)) { finish(); return; }
    const obs = new IntersectionObserver((ens) => {
      if (!ens.some((e) => e.isIntersecting) || state.countersDone) return;
      state.countersDone = true;
      const start = performance.now(), dur = 1500;
      function tick(now) {
        const p = Math.min(1, (now - start) / dur);
        const ease = 1 - Math.pow(1 - p, 3);
        nodes.forEach((n) => {
          const t = parseFloat(n.dataset.target || '0'), d = parseInt(n.dataset.decimals || '0', 10);
          const v = t * ease;
          n.textContent = d > 0 ? v.toFixed(d) : String(Math.floor(v));
        });
        if (p < 1) requestAnimationFrame(tick); else finish();
      }
      requestAnimationFrame(tick);
      obs.disconnect();
    }, { threshold: 0.25 });
    obs.observe(stats);
  }

  /* 8. PROJECTS RENDER + SLIDING PILL FILTER */
  function aiBlueprintMarkup() {
    const ar = state.lang === 'AR';
    return `<div class="ai-blueprint">
      <div class="bp-row"><span style="font-family:var(--font-mono);font-size:10px;color:var(--gold)">AI PIPELINE</span><span class="bp-live">${ar ? 'تطبيق حي' : 'LIVE APP'}</span></div>
      <div class="bp-grid">
        <div class="bp-box"><b>01</b>${ar ? 'تنظيف' : 'Auto-Clean'}</div>
        <div class="bp-box"><b>02</b>${ar ? 'استكشاف' : 'Auto-EDA'}</div>
        <div class="bp-box"><b>03</b>${ar ? 'نص → رسم' : 'Text→Chart'}</div>
      </div>
      <span class="bp-cap">${ar ? 'تطبيق Streamlit بدمج Gemini' : 'Streamlit + Google Gemini'}</span>
    </div>`;
  }

  function mediaHtml(p) {
    if (!p.thumbnail && p.fallbackVariant === 'ai_blueprint') return aiBlueprintMarkup();
    const ribbon = p.spotlight ? `<span class="spotlight-ribbon">★ AVIATION FLAGSHIP</span>` : '';
    return `${ribbon}<img src="${esc(p.thumbnail)}" alt="${esc(p.thumbnailAlt)}" loading="lazy" decoding="async"><span class="media-badge">${esc(p.scaleLabel || '')}</span>`;
  }

  function buildFeaturedCard(p) {
    const ar = state.lang === 'AR';
    const el = document.createElement('article');
    el.className = `featured-card spotlight-card reveal${p.spotlight ? ' is-spotlight' : ''}`;
    el.dataset.projectId = p.id;
    const kpis = (p.kpis || []).map((k) => `<div class="kpi-box"><b>${esc(k.value)}</b><span>${esc(k.label)}</span></div>`).join('');
    const tech = (p.techStack || []).slice(0, 6).map((t) => `<span class="tech-chip">${esc(t)}</span>`).join('');
    const ghLbl = p.githubLabel || 'GitHub';
    const pdfBtn = p.pdfDoc ? `<a href="${esc(p.pdfDoc)}" target="_blank" rel="noopener noreferrer" class="card-link">${ar ? 'تقرير PDF ↗' : 'Report PDF ↗'}</a>` : '';
    el.innerHTML = `
      <button type="button" class="media-btn featured-media" data-open-modal="${esc(p.id)}" aria-label="Open ${esc(p.title)}">${mediaHtml(p)}</button>
      <div class="featured-body">
        <div class="card-top"><span class="idx-pill">CASE ${esc(p.index)}</span><span class="cat-pill">${esc(loc(p, 'categoryLabel', 'categoryLabelAr'))}</span></div>
        <h3 class="featured-title">${esc(loc(p, 'title', 'titleAr'))}</h3>
        <p class="featured-sub">${esc(p.subtitle)}</p>
        <div class="kpi-strip">${kpis}</div>
        <div class="oao-block">
          <p><strong>${ar ? 'الهدف:' : 'Objective:'}</strong>${esc(loc(p, 'objective', 'objectiveAr'))}</p>
          <p><strong>${ar ? 'النتيجة:' : 'Impact:'}</strong>${esc(loc(p, 'achievement', 'achievementAr'))}</p>
        </div>
        <div class="tech-row">${tech}</div>
        <div class="card-actions">
          <button type="button" class="btn btn-gold btn-sm" data-open-modal="${esc(p.id)}">${ar ? 'عرض التفاصيل' : 'Inspect Project'} →</button>
          <a href="${esc(p.github)}" target="_blank" rel="noopener noreferrer" class="card-link">${esc(ghLbl)} ↗</a>
          ${pdfBtn}
        </div>
      </div>`;
    return el;
  }

  function buildArchiveCard(p) {
    const ar = state.lang === 'AR';
    const el = document.createElement('article');
    el.className = 'archive-card spotlight-card reveal';
    el.dataset.projectId = p.id;
    const tech = (p.techStack || []).slice(0, 3).map((t) => `<span class="tech-chip">${esc(t)}</span>`).join('');
    const live = p.liveDemo ? `<a href="${esc(p.liveDemo)}" target="_blank" rel="noopener noreferrer" class="card-link">${ar ? 'حي ↗' : 'Live ↗'}</a>` : '';
    const ghLbl = p.githubLabel === 'GitHub Profile' ? (ar ? 'الحساب' : 'Profile') : 'GitHub';
    el.innerHTML = `
      <button type="button" class="media-btn archive-media" data-open-modal="${esc(p.id)}" aria-label="Open ${esc(p.title)}">${mediaHtml(p)}</button>
      <div class="archive-body">
        <div class="card-top"><span class="idx-pill">${esc(p.index)}</span><span class="cat-pill">${esc(loc(p, 'categoryLabel', 'categoryLabelAr'))}</span></div>
        <h3 class="archive-title">${esc(loc(p, 'title', 'titleAr'))}</h3>
        <p class="archive-excerpt">${esc(loc(p, 'achievement', 'achievementAr'))}</p>
        <div class="tech-row">${tech}</div>
        <div class="card-actions">
          <button type="button" class="card-link" style="color:var(--gold);padding-inline-start:0;" data-open-modal="${esc(p.id)}">${ar ? 'التفاصيل →' : 'Details →'}</button>
          <div style="margin-inline-start:auto;display:flex;gap:8px;">${live}<a href="${esc(p.github)}" target="_blank" rel="noopener noreferrer" class="card-link">${esc(ghLbl)} ↗</a></div>
        </div>
      </div>`;
    return el;
  }

  function positionFilterIndicator() {
    const tabs = $('#filter-tabs');
    const indicator = $('#filter-indicator');
    const active = tabs ? $('.filter-tab.active', tabs) : null;
    if (!tabs || !indicator || !active) return;
    indicator.style.width = `${active.offsetWidth}px`;
    indicator.style.transform = `translateX(${active.offsetLeft - 6}px)`;
  }

  function renderFilterTabs() {
    const tabs = $('#filter-tabs');
    if (!tabs) return;
    let indicator = $('#filter-indicator');
    tabs.innerHTML = '';
    if (!indicator) {
      indicator = document.createElement('span');
      indicator.id = 'filter-indicator';
      indicator.className = 'filter-pill-indicator';
    }
    tabs.appendChild(indicator);

    CATEGORIES.forEach((cat) => {
      const count = filteredList(cat.id).length;
      const active = state.filter === cat.id;
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `filter-tab${active ? ' active' : ''}`;
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', String(active));
      b.dataset.filter = cat.id;
      b.innerHTML = `<span>${esc(state.lang === 'AR' ? cat.labelAr : cat.labelEn)}</span><span class="tab-count">${count}</span>`;
      b.addEventListener('click', () => setFilter(cat.id));
      tabs.appendChild(b);
    });

    tabs.onkeydown = (e) => {
      const list = $$('.filter-tab', tabs);
      const i = list.indexOf(document.activeElement);
      if (i === -1) return;
      let next = i;
      const rtl = document.documentElement.dir === 'rtl';
      if (e.key === 'ArrowRight') next = (i + (rtl ? -1 : 1) + list.length) % list.length;
      else if (e.key === 'ArrowLeft') next = (i + (rtl ? 1 : -1) + list.length) % list.length;
      else return;
      e.preventDefault();
      list[next].focus();
      setFilter(list[next].dataset.filter);
    };

    requestAnimationFrame(positionFilterIndicator);
  }

  function renderProjects(animate) {
    const fTier = $('#featured-tier'), aTier = $('#archive-tier');
    const fHost = $('#featured-projects'), aHost = $('#standard-projects');
    const empty = $('#projects-empty'), status = $('#filter-status');
    const list = filteredList(state.filter);
    const feat = list.filter((p) => p.featured);
    const arch = list.filter((p) => !p.featured);

    const draw = () => {
      fHost.innerHTML = ''; aHost.innerHTML = '';
      feat.forEach((p) => fHost.appendChild(buildFeaturedCard(p)));
      arch.forEach((p) => aHost.appendChild(buildArchiveCard(p)));
      fTier.hidden = feat.length === 0;
      aTier.hidden = arch.length === 0;
      if (empty) empty.hidden = list.length > 0;
      $('#featured-count').textContent = String(feat.length).padStart(2, '0');
      $('#archive-count').textContent = String(arch.length).padStart(2, '0');
      if (status) status.textContent = state.lang === 'AR' ? `عرض ${list.length} من أصل ${PROJECTS.length} مشروع` : `SHOWING ${list.length} OF ${PROJECTS.length} PROJECTS`;
      observeInside(fHost); observeInside(aHost);
      if (animate) $$('.reveal', fHost).concat($$('.reveal', aHost)).forEach((el) => el.classList.add('is-visible'));
    };

    if (animate && !reducedMotion.matches) {
      fHost.classList.add('is-filtering'); aHost.classList.add('is-filtering');
      setTimeout(() => {
        draw();
        requestAnimationFrame(() => { fHost.classList.remove('is-filtering'); aHost.classList.remove('is-filtering'); });
      }, 150);
    } else draw();
  }

  function setFilter(cat) {
    if (state.filter === cat) return;
    state.filter = cat;
    $$('#filter-tabs .filter-tab').forEach((b) => {
      const a = b.dataset.filter === cat;
      b.classList.toggle('active', a);
      b.setAttribute('aria-selected', String(a));
    });
    positionFilterIndicator();
    renderProjects(true);
    trackEvent('filter_projects', { category: cat, result_count: filteredList(cat).length });
  }

  function initProjects() {
    renderFilterTabs();
    renderProjects(false);
    window.addEventListener('resize', positionFilterIndicator);
    const reset = $('#reset-filter-btn');
    if (reset) reset.addEventListener('click', () => setFilter('all'));
    const sec = $('#projects');
    if (sec) sec.addEventListener('click', (e) => {
      const t = e.target.closest('[data-open-modal]');
      if (!t) return;
      e.preventDefault();
      openModal(t.dataset.openModal, t);
    });
  }

  /* 9. MODAL & LIGHTBOX */
  const modal = $('#case-study-modal'), lightbox = $('#lightbox');

  function setTab(id) {
    $$('.modal-tab', modal).forEach((b) => {
      const a = b.dataset.tab === id;
      b.classList.toggle('active', a); b.setAttribute('aria-selected', String(a));
    });
    $$('.modal-pane', modal).forEach((p) => {
      const a = p.id === `tab-${id}`;
      p.classList.toggle('active', a); p.hidden = !a;
    });
    if (modal.classList.contains('open')) {
      trackEvent('view_project_tab', { tab: id, project_id: state.activeProjectId || '' });
    }
  }

  function openModal(id, trigger) {
    const p = PROJECTS.find((x) => x.id === id);
    if (!p || !modal) return;
    state.lastTrigger = trigger || document.activeElement;
    state.activeProjectId = p.id;
    trackEvent('open_project', {
      project_id: p.id,
      project_title: p.title,
      category: p.categoryLabel,
      tier: p.featured ? 'featured' : 'archive'
    });
    $('#modal-index').textContent = `CASE ${p.index}`;
    $('#modal-category').textContent = loc(p, 'categoryLabel', 'categoryLabelAr');
    $('#modal-title').textContent = loc(p, 'title', 'titleAr');
    $('#modal-subtitle').textContent = p.subtitle || '';
    $('#modal-tech-list').innerHTML = (p.techStack || []).map((t) => `<span class="tech-chip">${esc(t)}</span>`).join('');
    const kpiRow = $('#modal-kpi-row');
    kpiRow.innerHTML = (p.kpis || []).map((k) => `<div class="modal-kpi-box"><b>${esc(k.value)}</b><span>${esc(k.label)}</span></div>`).join('');
    kpiRow.hidden = !(p.kpis && p.kpis.length);
    $('#modal-challenge').textContent = loc(p, 'objective', 'objectiveAr');
    $('#modal-approach').textContent = loc(p, 'approach', 'approachAr');
    $('#modal-impact').textContent = loc(p, 'achievement', 'achievementAr');
    $('#modal-arch-desc').textContent = p.architecture?.description || '';
    $('#modal-arch-components').innerHTML = (p.architecture?.components || []).map((c) => `<li>${esc(c)}</li>`).join('');
    $('#modal-findings-list').innerHTML = (p.findings || []).map((f) => `<li>${esc(f)}</li>`).join('');

    const gal = $('#modal-gallery'); gal.innerHTML = '';
    if (p.visuals && p.visuals.length) {
      p.visuals.forEach((v) => {
        const fig = document.createElement('figure');
        fig.className = 'gallery-item'; fig.tabIndex = 0;
        fig.innerHTML = `<img src="${esc(v.src)}" alt="${esc(v.caption)}" loading="lazy"><figcaption>${esc(v.caption)}</figcaption>`;
        fig.addEventListener('click', () => openLightbox(v.src, v.caption));
        gal.appendChild(fig);
      });
    } else {
      gal.innerHTML = `<div class="gallery-fallback">${esc(p.visualFallbackNote || 'Explore repository to view details.')}</div>`;
    }

    const pdf = $('#modal-pdf-link'); pdf.hidden = !p.pdfDoc; if (p.pdfDoc) pdf.href = p.pdfDoc;
    const live = $('#modal-live-link'); live.hidden = !p.liveDemo; if (p.liveDemo) live.href = p.liveDemo;
    $('#modal-github-link').href = p.github;
    $('#modal-github-label').textContent = p.githubLabel || (state.lang === 'AR' ? 'عرض المستودع' : 'View Repository');

    setTab('overview');
    modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    $('.modal-panel', modal).focus({ preventScroll: true });
  }

  function closeModal() {
    if (!modal || !modal.classList.contains('open')) return;
    modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (state.lastTrigger?.focus) state.lastTrigger.focus({ preventScroll: true });
  }

  function openLightbox(src, cap) {
    $('#lightbox-img').src = src; $('#lightbox-img').alt = cap || ''; $('#lightbox-caption').textContent = cap || '';
    lightbox.classList.add('open'); lightbox.setAttribute('aria-hidden', 'false');
  }
  function closeLightbox() {
    if (!lightbox.classList.contains('open')) return;
    lightbox.classList.remove('open'); lightbox.setAttribute('aria-hidden', 'true');
    $('#lightbox-img').removeAttribute('src');
  }

  function initModals() {
    $('#modal-close-btn').addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
    $$('.modal-tab', modal).forEach((b) => b.addEventListener('click', () => setTab(b.dataset.tab)));
    $('#lightbox-close').addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (lightbox.classList.contains('open')) closeLightbox();
        else closeModal();
      }
    });
  }

  /* 10. BILINGUAL TOGGLE */
  function applyLang(lang) {
    state.lang = lang === 'AR' ? 'AR' : 'EN';
    localStorage.setItem('mg_portfolio_lang', state.lang);
    const ar = state.lang === 'AR';
    document.body.classList.toggle('rtl', ar);
    document.documentElement.lang = ar ? 'ar' : 'en';
    document.documentElement.dir = ar ? 'rtl' : 'ltr';
    $('#lang-label').textContent = ar ? 'EN' : 'AR';

    $$('[data-en][data-ar]').forEach((el) => {
      const val = ar ? el.getAttribute('data-ar') : el.getAttribute('data-en');
      const sp = el.querySelector(':scope > span');
      if (sp && (el.children.length === 1 || el.querySelector(':scope > svg'))) sp.innerHTML = val;
      else el.innerHTML = val;
    });

    if (typeTimer) clearTimeout(typeTimer);
    roleIdx = 0; charIdx = 0; deleting = false;
    runTyping();
    renderFilterTabs();
    renderProjects(false);
    $$('#featured-projects .reveal, #standard-projects .reveal').forEach((e) => e.classList.add('is-visible'));
    requestAnimationFrame(positionFilterIndicator);
  }

  /* 11. CONTACT */
  function initContact() {
    const copy = $('#copy-email-btn');
    if (copy) copy.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(copy.dataset.copy); } catch {}
      copy.textContent = state.lang === 'AR' ? 'تم النسخ' : 'Copied!';
      copy.classList.add('copied');
      trackEvent('copy_email', { placement: 'contact' });
      setTimeout(() => { copy.textContent = state.lang === 'AR' ? 'نسخ' : 'Copy'; copy.classList.remove('copied'); }, 2000);
    });
    const form = $('#contact-form'), fb = $('#form-feedback');
    if (form) form.addEventListener('submit', (e) => {
      e.preventDefault();
      const n = $('#form-name').value.trim(), em = $('#form-email').value.trim(), s = $('#form-subject').value.trim(), m = $('#form-message').value.trim();
      if (!n || !em || !s || !m) { fb.textContent = state.lang === 'AR' ? 'يرجى تعبئة جميع الحقول.' : 'Please complete all fields.'; fb.classList.add('is-error'); return; }
      fb.textContent = state.lang === 'AR' ? 'جاري فتح تطبيق البريد...' : 'Opening your email client...'; fb.classList.remove('is-error');
      trackEvent('contact_form_submit', { method: 'mailto' });
      window.location.href = `mailto:mohamed.gomaa.da@gmail.com?subject=${encodeURIComponent(s)}&body=${encodeURIComponent(`Name: ${n}\nEmail: ${em}\n\n${m}`)}`;
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initIntro();
    initYear();
    initNav();
    runTyping();
    initPortrait();
    initParticles();
    initSpotlights();
    initReveals();
    initCounters();
    initProjects();
    initModals();
    initContact();
    $('#lang-toggle').addEventListener('click', () => {
      const next = state.lang === 'EN' ? 'AR' : 'EN';
      applyLang(next);
      trackEvent('language_switch', { language: next });
    });
    if (state.lang === 'AR') applyLang('AR');
  });
})();
