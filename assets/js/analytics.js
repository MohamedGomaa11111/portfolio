/**
 * Mohamed Gomaa — Portfolio Analytics & Attribution Engine
 * Dual-Stack: Google Analytics 4 (GA4) + Microsoft Clarity (Heatmaps & Session Replay)
 *
 * SETUP (2 minutes, 100% free):
 *   1. Paste your GA4 Measurement ID below (format: 'G-XXXXXXXXXX')
 *   2. Paste your Microsoft Clarity Project ID below (format: 'xxxxxxxxxx')
 *   3. Push to GitHub Pages. No HTML edits required.
 *
 * Privacy-first:
 *   - Never fires broken requests when IDs are left blank.
 *   - Respects browser Do Not Track (DNT = '1').
 *   - Never sends PII (visitor names, emails, or form message contents).
 */

(function (global) {
  'use strict';

  const CONFIG = {
    ga4MeasurementId: 'G-JK9HZFBLRD',
    clarityProjectId: '102920tao48',
    debug: false
  };

  global.PORTFOLIO_ANALYTICS_CONFIG = CONFIG;

  const isDNT = navigator.doNotTrack === '1' || window.doNotTrack === '1';
  const hasGA4 = /^G-[A-Z0-9]+$/i.test(CONFIG.ga4MeasurementId.trim());
  const hasClarity = /^[a-z0-9]{6,20}$/i.test(CONFIG.clarityProjectId.trim());

  /* --------------------------------------------------------------------------
     1. UTM & REFERRER ATTRIBUTION (Persisted per browser session)
     -------------------------------------------------------------------------- */
  const ATTR_KEY = 'mg_portfolio_attribution_v1';

  function parseAttribution() {
    let saved = null;
    try {
      saved = JSON.parse(sessionStorage.getItem(ATTR_KEY) || 'null');
    } catch {}

    const params = new URLSearchParams(window.location.search);
    const fresh = {
      utm_source: params.get('utm_source') || '',
      utm_medium: params.get('utm_medium') || '',
      utm_campaign: params.get('utm_campaign') || '',
      utm_content: params.get('utm_content') || '',
      utm_term: params.get('utm_term') || '',
      ref: ''
    };

    if (document.referrer) {
      try {
        const refHost = new URL(document.referrer).hostname;
        if (refHost && refHost !== window.location.hostname) {
          fresh.ref = refHost;
        }
      } catch {}
    }

    const hasNewUTM = Boolean(fresh.utm_source || fresh.utm_medium || fresh.utm_campaign);
    const attribution = hasNewUTM
      ? fresh
      : saved || {
          utm_source: fresh.ref || 'direct',
          utm_medium: fresh.ref ? 'referral' : 'none',
          utm_campaign: '',
          utm_content: '',
          utm_term: '',
          ref: fresh.ref
        };

    try {
      sessionStorage.setItem(ATTR_KEY, JSON.stringify(attribution));
    } catch {}

    return attribution;
  }

  const attribution = parseAttribution();

  /* --------------------------------------------------------------------------
     2. SAFE SDK LOADERS (GA4 + Microsoft Clarity)
     -------------------------------------------------------------------------- */
  function loadGA4(id) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', id, {
      anonymize_ip: true,
      send_page_view: true,
      campaign_source: attribution.utm_source || undefined,
      campaign_medium: attribution.utm_medium || undefined,
      campaign_name: attribution.utm_campaign || undefined,
      campaign_content: attribution.utm_content || undefined
    });

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
    document.head.appendChild(script);
  }

  function loadClarity(id) {
    (function (c, l, a, r, i, t, y) {
      c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
      t = l.createElement(r);
      t.async = 1;
      t.src = 'https://www.clarity.ms/tag/' + encodeURIComponent(i);
      y = l.getElementsByTagName(r)[0];
      y.parentNode.insertBefore(t, y);
    })(window, document, 'clarity', 'script', id);

    // Tag Clarity sessions so you can filter replays by recruiter / company UTM link
    if (attribution.utm_source) window.clarity('set', 'utm_source', attribution.utm_source);
    if (attribution.utm_campaign) window.clarity('set', 'utm_campaign', attribution.utm_campaign);
    if (attribution.utm_medium) window.clarity('set', 'utm_medium', attribution.utm_medium);
    window.clarity('set', 'lang', document.documentElement.lang || 'en');
  }

  if (!isDNT) {
    if (hasGA4) loadGA4(CONFIG.ga4MeasurementId.trim());
    if (hasClarity) loadClarity(CONFIG.clarityProjectId.trim());
  }

  /* --------------------------------------------------------------------------
     3. UNIFIED EVENT DISPATCHER
     -------------------------------------------------------------------------- */
  function track(eventName, params) {
    if (!eventName) return;
    const payload = Object.assign(
      {
        portfolio_source: attribution.utm_source || 'direct',
        portfolio_campaign: attribution.utm_campaign || undefined,
        page_lang: document.documentElement.lang || 'en'
      },
      params || {}
    );

    if (CONFIG.debug) {
      console.info('[Analytics]', eventName, payload);
    }
    if (isDNT) return;

    if (hasGA4 && typeof window.gtag === 'function') {
      window.gtag('event', eventName, payload);
    }
    if (hasClarity && typeof window.clarity === 'function') {
      window.clarity('event', eventName);
      if (eventName === 'open_project' && payload.project_id) {
        window.clarity('set', 'last_project', String(payload.project_id));
      }
      if (eventName === 'download_cv') {
        window.clarity('set', 'cv_downloaded', 'true');
      }
    }
  }

  /* --------------------------------------------------------------------------
     4. AUTOMATIC ENGAGEMENT OBSERVERS (Scroll Depth, Sections, Global Clicks)
     -------------------------------------------------------------------------- */
  function initAutoTracking() {
    // Attribution event once per session
    track('portfolio_session_start', {
      utm_source: attribution.utm_source || 'direct',
      utm_medium: attribution.utm_medium || 'none',
      utm_campaign: attribution.utm_campaign || '',
      referrer: attribution.ref || ''
    });

    // Scroll depth milestones (25 / 50 / 75 / 100%)
    const firedDepths = new Set();
    let scrollTick = false;
    function checkScroll() {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.round(((window.scrollY || 0) / max) * 100);
      [25, 50, 75, 100].forEach((mark) => {
        if (pct >= mark && !firedDepths.has(mark)) {
          firedDepths.add(mark);
          track('scroll_depth', { percent_scrolled: mark });
        }
      });
      scrollTick = false;
    }
    window.addEventListener('scroll', () => {
      if (!scrollTick) {
        scrollTick = true;
        window.requestAnimationFrame(checkScroll);
      }
    }, { passive: true });

    // Section views (once per section)
    if ('IntersectionObserver' in window) {
      const seenSections = new Set();
      const secObs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !seenSections.has(entry.target.id)) {
            seenSections.add(entry.target.id);
            track('section_view', { section_id: entry.target.id });
          }
        });
      }, { threshold: 0.35 });
      document.querySelectorAll('main section[id]').forEach((sec) => secObs.observe(sec));
    }

    // Global delegated click tracking for CV downloads, socials, and outbound links
    document.addEventListener('click', (e) => {
      const anchor = e.target.closest('a[href]');
      if (!anchor) return;

      const href = anchor.getAttribute('href') || '';
      const locationTag = anchor.closest('header')
        ? 'header'
        : anchor.closest('#mobile-drawer')
          ? 'mobile_drawer'
          : anchor.closest('#case-study-modal')
            ? 'project_modal'
            : anchor.closest('#contact')
              ? 'contact'
              : anchor.closest('#hero')
                ? 'hero'
                : 'projects';

      if (anchor.hasAttribute('download') || href.toLowerCase().includes('cv_updated.pdf')) {
        track('download_cv', { placement: locationTag });
        return;
      }
      if (href.includes('linkedin.com')) {
        track('social_click', { network: 'linkedin', placement: locationTag });
        return;
      }
      if (href.includes('wa.me')) {
        track('social_click', { network: 'whatsapp', placement: locationTag });
        return;
      }
      if (href.startsWith('mailto:')) {
        track('social_click', { network: 'email', placement: locationTag });
        return;
      }
      if (href.includes('streamlit.app')) {
        track('click_live_demo', { destination: href, placement: locationTag });
        return;
      }
      if (href.toLowerCase().endsWith('.pdf')) {
        track('click_project_pdf', { file: href.split('/').pop(), placement: locationTag });
        return;
      }
      if (href.includes('github.com')) {
        track('click_github_repo', { destination: href, placement: locationTag });
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAutoTracking);
  } else {
    initAutoTracking();
  }

  global.PortfolioAnalytics = {
    track,
    getAttribution: () => Object.assign({}, attribution),
    isConfigured: () => ({ ga4: hasGA4, clarity: hasClarity, dnt: isDNT })
  };
})(window);
