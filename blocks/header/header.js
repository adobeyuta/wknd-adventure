import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

/**
 * WKND header — template-slotted from the replica canon (.navbar).
 * Authored /nav: section 1 = brand link (`:wknd-mark:` icon + text),
 * section 2 = one list; each item = label + nested list(s) of
 * `link` + description pairs (one list → grid panel; two lists with a
 * label paragraph between → stories panel), section 3 = tools (CTA).
 * Authored nodes are MOVED into the template, never rebuilt from text.
 * Behaviour (stardust/chrome/header-contract.json): > 1024 px hover opens a
 * mega panel, close delayed 200 ms; <= 1024 px the toggle opens the
 * full-screen menu and a trigger click toggles its item.
 */

const DESKTOP = window.matchMedia('(width >= 1025px)');
const TABLET = window.matchMedia('(width >= 769px)');
const CLOSE_DELAY = 200;

function el(tag, className, attrs = {}) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  return node;
}

function sectionContent(section) {
  if (!section) return null;
  return section.querySelector('.default-content-wrapper') || section;
}

/** Card-as-link: read the authored link's href, move title + description in. */
function buildCard(li, kind) {
  const link = li.querySelector('a');
  if (!link) return null;
  const card = el('a', kind, { href: link.getAttribute('href') });
  const title = el('div', `${kind}-title`);
  const desc = el('div', `${kind}-desc`);
  const titleHost = link.closest('p') && li.contains(link.closest('p')) ? link.closest('p') : link;
  const rest = [];
  let node = titleHost.nextSibling;
  while (node) {
    rest.push(node);
    node = node.nextSibling;
  }
  title.append(titleHost);
  // unwrap the inner anchor (no nested links)
  link.replaceWith(...link.childNodes);
  while (rest.length && rest[0].nodeName === 'BR') rest.shift().remove();
  desc.append(...rest);
  card.append(title);
  if (desc.textContent.trim()) card.append(desc);
  return card;
}

function buildCards(list, kind, container) {
  [...list.children].forEach((li) => {
    const card = buildCard(li, kind);
    if (card) container.append(card);
  });
  list.remove();
}

function buildPanel(lists) {
  const panel = el('div', 'nav-megamenu');
  const container = el('div', 'container');
  panel.append(container);
  if (lists.length === 1) {
    const count = Math.max(3, Math.min(4, lists[0].children.length));
    const grid = el('div', `nav-megamenu-grid nav-megamenu-grid-${count}`);
    buildCards(lists[0], 'nav-megamenu-link', grid);
    container.append(grid);
    return panel;
  }
  const stories = el('div', 'nav-megamenu-stories');
  const pages = el('div', 'nav-megamenu-stories-pages');
  const articles = el('div', 'nav-megamenu-stories-articles');
  const [first, second] = lists;
  // label = whatever the author put between the two lists
  const label = el('div', 'nav-megamenu-section-label');
  let node = first.nextSibling;
  while (node && node !== second) {
    const next = node.nextSibling;
    label.append(node);
    node = next;
  }
  buildCards(first, 'nav-megamenu-link', pages);
  const grid = el('div', 'nav-megamenu-articles-grid');
  buildCards(second, 'nav-megamenu-article', grid);
  if (label.textContent.trim()) articles.append(label);
  articles.append(grid);
  stories.append(pages, articles);
  container.append(stories);
  lists.slice(2).forEach((extra) => buildCards(extra, 'nav-megamenu-article', grid));
  return panel;
}

function setOpen(item, open) {
  item.classList.toggle('mega-open', open);
  const trigger = item.querySelector('.nav-megamenu-trigger');
  if (trigger) trigger.setAttribute('aria-expanded', String(open));
}

function decorateItem(li, timers) {
  li.classList.add('nav-menu-list-item');
  const lists = [...li.querySelectorAll(':scope > ul')];
  if (!lists.length) {
    const link = li.querySelector(':scope > a, :scope > p > a');
    if (link) link.classList.add('nav-link');
    return;
  }
  li.classList.add('nav-megamenu-item');
  const trigger = el('div', 'nav-link nav-megamenu-trigger', {
    role: 'button',
    tabindex: '0',
    'aria-expanded': 'false',
    'aria-haspopup': 'true',
  });
  const labelNodes = [];
  let node = li.firstChild;
  while (node && node !== lists[0]) {
    labelNodes.push(node);
    node = node.nextSibling;
  }
  const label = el('span', 'nav-megamenu-trigger-label');
  label.append(...labelNodes);
  trigger.append(label, el('span', 'nav-caret', { 'aria-hidden': 'true' }));
  li.prepend(trigger);
  const panel = buildPanel(lists);
  li.append(panel);

  const toggle = () => {
    if (DESKTOP.matches) return;
    const open = li.classList.toggle('is-open');
    trigger.setAttribute('aria-expanded', String(open));
  };
  trigger.addEventListener('click', toggle);
  trigger.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (DESKTOP.matches) setOpen(li, !li.classList.contains('mega-open'));
      else toggle();
    }
  });
  const open = () => {
    if (!DESKTOP.matches) return;
    clearTimeout(timers.get(li));
    setOpen(li, true);
  };
  const close = () => {
    if (!DESKTOP.matches) return;
    timers.set(li, setTimeout(() => setOpen(li, false), CLOSE_DELAY));
  };
  [li, panel].forEach((target) => {
    target.addEventListener('mouseenter', open);
    target.addEventListener('mouseleave', close);
  });
}

function buildToggle(menu) {
  const button = el('button', 'nav-mobile-menu-button', {
    type: 'button',
    'aria-label': 'Toggle navigation',
    'aria-expanded': 'false',
    'aria-controls': 'nav-menu',
  });
  const ns = 'http://www.w3.org/2000/svg';
  const svg = (cls, paths) => {
    const s = document.createElementNS(ns, 'svg');
    s.setAttribute('class', cls);
    ['width', 'height'].forEach((a) => s.setAttribute(a, '24'));
    s.setAttribute('viewBox', '0 0 24 24');
    s.setAttribute('fill', 'none');
    s.setAttribute('aria-hidden', 'true');
    paths.forEach((attrs) => {
      const shape = document.createElementNS(ns, attrs.d ? 'path' : 'rect');
      Object.entries(attrs).forEach(([k, v]) => shape.setAttribute(k, v));
      s.append(shape);
    });
    return s;
  };
  const bar = (y) => ({
    x: '3', y, width: '18', height: '2', fill: 'currentColor',
  });
  button.append(
    svg('nav-icon-hamburger', [bar('6'), bar('11'), bar('16')]),
    svg('nav-icon-close', [{
      d: 'M5 5L19 19M19 5L5 19',
      stroke: 'currentColor',
      'stroke-width': '2',
      'stroke-linecap': 'round',
    }]),
  );
  button.addEventListener('click', () => {
    const open = menu.classList.toggle('is-open');
    button.setAttribute('aria-expanded', String(open));
  });
  return button;
}

/**
 * loads and decorates the header
 * @param {Element} block The header block element
 */
export default async function decorate(block) {
  const navMeta = getMetadata('nav');
  const navPath = navMeta ? new URL(navMeta, window.location).pathname : '/nav';
  const fragment = await loadFragment(navPath);
  if (!fragment) return;
  const [brandSection, navSection, toolsSection] = [...fragment.querySelectorAll(':scope > .section')]
    .map(sectionContent);

  block.textContent = '';
  const navbar = el('div', 'navbar');
  const container = el('div', 'container');
  const inner = el('div', 'nav-inner');
  navbar.append(container);
  container.append(inner);

  // brand slot
  if (brandSection) {
    const brand = el('div', 'nav-brand');
    const logo = brandSection.querySelector('a');
    if (logo) {
      logo.classList.add('logo');
      logo.removeAttribute('title');
      const icon = logo.querySelector('.icon');
      const iconWrap = el('div', 'nav-logo-icon');
      const text = el('span', 'logo-text');
      text.append(...[...logo.childNodes].filter((n) => n !== icon));
      if (icon) iconWrap.append(icon);
      logo.append(iconWrap, text);
    }
    brand.append(...brandSection.childNodes);
    inner.append(brand);
  }

  // nav slot
  const menu = el('nav', 'nav-menu', { id: 'nav-menu', 'aria-label': 'Main navigation' });
  const list = navSection && navSection.querySelector('ul');
  if (list) {
    const timers = new Map();
    list.classList.add('nav-menu-list');
    [...list.children].forEach((li) => decorateItem(li, timers));
    menu.append(list);
  }
  inner.append(menu);

  // tools slot
  const right = el('div', 'nav-right');
  const cta = el('div', 'nav-cta');
  if (toolsSection) cta.append(...toolsSection.childNodes);
  right.append(cta, buildToggle(menu));
  inner.append(right);

  // R-02 (inconsistency register): below 769 px the bar cannot hold the CTA
  // beside the toggle, so the CTA moves into the menu and the toggle stays in view.
  const placeCta = () => {
    if (TABLET.matches) right.prepend(cta);
    else menu.append(cta);
  };
  placeCta();
  TABLET.addEventListener('change', placeCta);

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    menu.querySelectorAll('.nav-megamenu-item.mega-open').forEach((item) => setOpen(item, false));
  });
  DESKTOP.addEventListener('change', () => {
    menu.classList.remove('is-open');
    const button = right.querySelector('.nav-mobile-menu-button');
    if (button) button.setAttribute('aria-expanded', 'false');
  });

  block.append(navbar);
}
