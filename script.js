// Portfolio interactions: language switch, scroll reveal, header state, active nav link.
(function () {
  'use strict';

  const root = document.documentElement;
  root.classList.add('js');

  // EN / DE switch. English lives in the HTML; German comes from i18n-de.js.
  const LANG_KEY = 'lang';
  const german = window.I18N_DE || {};
  const translatable = Array.from(document.querySelectorAll('[data-i18n]'));
  const english = new Map(translatable.map((el) => [el, el.innerHTML]));
  const langButtons = Array.from(document.querySelectorAll('[data-lang]'));

  const readSavedLang = () => {
    const fromUrl = new URLSearchParams(window.location.search).get('lang');
    if (fromUrl === 'de' || fromUrl === 'en') return fromUrl;
    try {
      return window.localStorage.getItem(LANG_KEY) === 'de' ? 'de' : 'en';
    } catch (err) {
      return 'en'; // storage blocked (private mode): fall back to English
    }
  };

  const applyLang = (lang) => {
    translatable.forEach((el) => {
      const de = german[el.dataset.i18n];
      el.innerHTML = lang === 'de' && de ? de : english.get(el);
    });
    root.lang = lang;
    langButtons.forEach((btn) => btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang)));
  };

  langButtons.forEach((btn) =>
    btn.addEventListener('click', () => {
      const lang = btn.dataset.lang;
      applyLang(lang);
      try {
        window.localStorage.setItem(LANG_KEY, lang);
      } catch (err) {
        // storage blocked: the switch still works for this visit
      }
    })
  );

  const initialLang = readSavedLang();
  if (initialLang !== 'en') applyLang(initialLang);

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealables = document.querySelectorAll('.reveal');

  // Reveal sections (and grow meter bars) as they enter the viewport.
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealables.forEach((el) => el.classList.add('is-in'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealables.forEach((el) => revealObserver.observe(el));
  }

  // Header gets a border once the page is scrolled.
  const header = document.querySelector('[data-header]');
  const onScroll = () => {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Highlight the nav link of the section currently in view.
  const navLinks = Array.from(document.querySelectorAll('.site-nav a'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = '#' + entry.target.id;
          navLinks.forEach((link) => {
            const active = link.getAttribute('href') === id;
            link.classList.toggle('is-active', active);
            if (active) link.setAttribute('aria-current', 'true');
            else link.removeAttribute('aria-current');
          });
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((section) => navObserver.observe(section));
  }
})();
