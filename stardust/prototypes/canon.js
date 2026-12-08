/* WKND Adventures — replica canon behaviour (mirrors source js/site.js).
   - Mobile menu toggle #nav-toggle → #nav-menu.is-open (≤ 1024 px layout)
   - Mega menus: > 1024 px hover adds .mega-open, removal delayed 200 ms;
     ≤ 1024 px the trigger click toggles .is-open on the item
   - [data-tabs] tabs and .faq-question accordion via one delegated click */
(() => {
  const MOBILE_MAX = 1024;
  const CLOSE_DELAY = 200;
  const isDesktop = () => window.innerWidth > MOBILE_MAX;

  function onDocumentClick(event) {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    const tab = target.closest('[data-tabs] .tab-menu-link');
    if (tab) {
      const tabs = tab.closest('[data-tabs]');
      const paneId = tab.getAttribute('data-tab');
      if (!tabs || !paneId) return;
      if (event.cancelable) event.preventDefault();
      tabs.querySelectorAll('.tab-menu-link').forEach((link) => link.classList.remove('is-active'));
      tabs.querySelectorAll('.tab-pane').forEach((pane) => pane.classList.remove('is-active'));
      tab.classList.add('is-active');
      const pane = document.getElementById(paneId);
      if (pane) pane.classList.add('is-active');
      return;
    }

    const question = target.closest('.faq-question');
    if (question) {
      const item = question.closest('.faq-item');
      if (!item) return;
      item.classList.toggle('is-open');
      question.setAttribute('aria-expanded', String(item.classList.contains('is-open')));
    }
  }

  function initMobileMenu() {
    const toggle = document.getElementById('nav-toggle');
    const menu = document.getElementById('nav-menu');
    if (!toggle || !menu) return;
    toggle.addEventListener('click', () => {
      const open = menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }

  function initMegaMenus() {
    document.querySelectorAll('.nav-megamenu-trigger').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        if (isDesktop()) return;
        const item = trigger.closest('.nav-megamenu-item');
        if (!item) return;
        const open = item.classList.toggle('is-open');
        trigger.setAttribute('aria-expanded', String(open));
      });
    });

    const timers = new Map();
    document.querySelectorAll('.nav-megamenu-item').forEach((item) => {
      const panel = item.querySelector('.nav-megamenu');
      if (!panel) return;
      const open = () => {
        clearTimeout(timers.get(item));
        item.classList.add('mega-open');
      };
      const close = () => {
        timers.set(item, setTimeout(() => item.classList.remove('mega-open'), CLOSE_DELAY));
      };
      [item, panel].forEach((el) => {
        el.addEventListener('mouseenter', () => { if (isDesktop()) open(); });
        el.addEventListener('mouseleave', () => { if (isDesktop()) close(); });
      });
    });
  }

  function init() {
    initMobileMenu();
    initMegaMenus();
    document.addEventListener('click', onDocumentClick);
    document.querySelectorAll('form[data-subscribe]').forEach((form) => {
      form.addEventListener('submit', (event) => event.preventDefault());
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
