/* ============================================================
   THOMAS CAMBRON — PORTFOLIO v3
   script.js
   ============================================================ */

(function () {
  'use strict';

  const html = document.documentElement;

  /* --------------------------------------------------------
     1. THEME TOGGLE (Light / Dark)
     -------------------------------------------------------- */
  const themeBtn = document.getElementById('themeToggle');

  const savedTheme = localStorage.getItem('tc-theme');
  if (savedTheme) {
    html.dataset.theme = savedTheme;
  } else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
    html.dataset.theme = 'light';
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = html.dataset.theme === 'dark' ? 'light' : 'dark';
      html.dataset.theme = next;
      try { localStorage.setItem('tc-theme', next); } catch (e) {}
    });
  }

  /* --------------------------------------------------------
     2. LANGUAGE TOGGLE (FR / EN)
     -------------------------------------------------------- */
  const btnFr = document.getElementById('btnFr');
  const btnEn = document.getElementById('btnEn');

  const savedLang = localStorage.getItem('tc-lang');
  if (savedLang === 'en') {
    html.dataset.lang = 'en';
    btnEn.classList.add('active');
    btnFr.classList.remove('active');
  }

  function setLang(lang) {
    html.dataset.lang = lang;
    btnFr.classList.toggle('active', lang === 'fr');
    btnEn.classList.toggle('active', lang === 'en');
    try { localStorage.setItem('tc-lang', lang); } catch (e) {}
  }

  if (btnFr) btnFr.addEventListener('click', () => setLang('fr'));
  if (btnEn) btnEn.addEventListener('click', () => setLang('en'));

  /* --------------------------------------------------------
     3. EXPERIENCE VIEW TOGGLE
     -------------------------------------------------------- */
  const viewToggle = document.getElementById('viewToggle');
  if (viewToggle) {
    viewToggle.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        const view = btn.dataset.view;
        html.dataset.view = view;
        viewToggle.querySelectorAll('button').forEach((b) =>
          b.classList.toggle('active', b === btn)
        );
      });
    });
  }

  /* --------------------------------------------------------
     4. SKILLS TABS — filtrage + animation des barres
     -------------------------------------------------------- */
  const tabsContainer = document.getElementById('skillsTabs');
  const skillItems = document.querySelectorAll('.skill-item');

  function filterSkills(category) {
    skillItems.forEach((item) => {
      const match = category === 'all' || item.dataset.cat === category;
      item.classList.toggle('show', match);

      // Re-déclencher l'animation à chaque réaffichage
      if (match) {
        item.classList.remove('in-view');
        // Forcer un reflow puis ajouter la classe pour rejouer la transition
        void item.offsetWidth;
        requestAnimationFrame(() => {
          item.classList.add('in-view');
        });
      }
    });
  }

  // Affichage initial : tout
  filterSkills('all');

  if (tabsContainer) {
    tabsContainer.querySelectorAll('.tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        tabsContainer.querySelectorAll('.tab').forEach((t) =>
          t.classList.toggle('active', t === tab)
        );
        filterSkills(tab.dataset.cat);
      });
    });
  }

  /* --------------------------------------------------------
     5. SCROLL REVEAL (cards exp / edu)
     -------------------------------------------------------- */
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const idx = Array.from(entry.target.parentNode.children).indexOf(entry.target);
          setTimeout(() => entry.target.classList.add('visible'), idx * 80);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll('.exp-card, .edu-card').forEach((el) => {
    observer.observe(el);
  });

  /* --------------------------------------------------------
     6. NAV ACTIVE AU SCROLL
     -------------------------------------------------------- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-center a');

  window.addEventListener(
    'scroll',
    () => {
      let current = '';
      sections.forEach((section) => {
        if (window.scrollY >= section.offsetTop - 120) {
          current = section.id;
        }
      });

      navLinks.forEach((link) => {
        const isActive = link.getAttribute('href') === '#' + current;
        link.style.color = isActive ? 'var(--terra)' : '';
      });
    },
    { passive: true }
  );
})();
