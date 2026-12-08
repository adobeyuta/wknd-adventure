/**
 * Activity tabs — section heading + a tab row of activity labels, one pane of
 * article cards per activity (canon `.tab-container[data-tabs]` with
 * `.grid-layout.desktop-3-column` of card-as-link `a.article-card`), reconstructive.
 *
 * Authored shape: an optional heading row, then one row per tab:
 *   label | card | card | …  (a card cell = picture, tag paragraph(s), linked
 *   title heading, summary paragraph(s)).
 * The label is the cell without a heading or picture; card cells are classified
 * by content, never by fixed index. A flattened card cell is segmented on its
 * heading. The title link's href becomes the card link and the inner anchor is
 * unwrapped (EW6); every authored element is MOVED (EW1). Tabs are
 * `div[role=tab]` hosting the moved label `<p>` (EW7); click, Enter/Space,
 * Arrow keys, Home/End switch panes.
 *
 * @variants none
 */

const HEADING = 'h1, h2, h3, h4, h5, h6';

function el(tag, className) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  return node;
}

function cellNodes(cell) {
  let kids = [...cell.children];
  if (kids.length === 1 && kids[0].tagName === 'P' && kids[0].querySelector('picture, img')
    && kids[0].children.length > 1) {
    kids = [...kids[0].children];
  }
  return kids;
}

function mediaOf(node) {
  const pic = node.matches('picture, img') ? node : node.querySelector('picture, img');
  return pic ? (pic.closest('picture') || pic) : null;
}

/** Splits a card cell's nodes into card groups, one per heading. */
function segment(nodes) {
  const groups = [];
  let current = null;
  let pending = [];
  nodes.forEach((node) => {
    if (node.matches(HEADING)) {
      current = [...pending, node];
      pending = [];
      groups.push(current);
      return;
    }
    if (current && !pending.length && !mediaOf(node)) {
      current.push(node);
      return;
    }
    pending.push(node);
  });
  if (pending.length) {
    if (current) current.push(...pending);
    else groups.push(pending);
  }
  return groups;
}

/** Builds one card-as-link article card from its ordered authored nodes. */
function buildCard(nodes) {
  const titleNode = nodes.find((n) => n.matches(HEADING));
  const link = titleNode?.querySelector('a[href]')
    || nodes.find((n) => n.matches('p') && n.querySelector('a[href]'))?.querySelector('a[href]');
  const card = el(link ? 'a' : 'div', 'article-card');
  if (link) {
    card.href = link.getAttribute('href');
    if (titleNode?.contains(link)) link.replaceWith(...link.childNodes);
  }
  const image = el('div', 'article-card-image');
  const body = el('div', 'article-card-body');
  const meta = el('div', 'article-card-meta');
  const title = el('div', 'article-card-title');
  const summary = el('div', 'article-card-summary');

  let seenTitle = false;
  nodes.forEach((node) => {
    const media = !node.matches(HEADING) && !node.textContent.trim() ? mediaOf(node) : null;
    if (media && !image.children.length) {
      image.append(media);
      if (node !== media) node.remove();
      return;
    }
    if (node === titleNode) {
      seenTitle = true;
      title.append(node);
      return;
    }
    if (!seenTitle && node.tagName === 'P') {
      meta.append(node);
      return;
    }
    summary.append(node);
  });

  if (image.children.length) card.append(image);
  [meta, title, summary].forEach((slot) => {
    if (slot.children.length) body.append(slot);
  });
  card.append(body);
  return card;
}

function activate(block, index, focus) {
  const tabs = [...block.querySelectorAll('.tab-menu-link')];
  const panes = [...block.querySelectorAll('.tab-pane')];
  tabs.forEach((tab, i) => {
    const on = i === index;
    tab.classList.toggle('is-active', on);
    tab.setAttribute('aria-selected', String(on));
    tab.tabIndex = on ? 0 : -1;
    if (on && focus) tab.focus();
  });
  panes.forEach((pane, i) => pane.classList.toggle('is-active', i === index));
}

export default function decorate(block) {
  const instance = [...document.querySelectorAll('.activity-tabs')].indexOf(block) + 1;
  const head = el('div', 'section-heading');
  const container = el('div', 'tab-container');
  container.dataset.tabs = '';
  const menu = el('div', 'tab-menu');
  menu.setAttribute('role', 'tablist');
  const paneWrap = el('div', 'tab-panes');
  let count = 0;

  [...block.children].forEach((row) => {
    const cells = [...row.children];
    const isCard = (c) => c.querySelector(HEADING) || c.querySelector('picture, img');
    if (!count && cells.length === 1 && cells[0].querySelector(HEADING)
      && !cells[0].querySelector('picture, img')) {
      head.append(...cellNodes(cells[0]));
      return;
    }
    const labelCells = cells.filter((c) => !isCard(c));
    const cardCells = cells.filter((c) => isCard(c));
    if (!cardCells.length && !count) {
      labelCells.forEach((c) => head.append(...cellNodes(c)));
      return;
    }
    const id = `activity-tabs-${instance}-${count}`;
    count += 1;

    const tab = el('div', 'tab-menu-link');
    tab.setAttribute('role', 'tab');
    tab.id = `${id}-tab`;
    tab.setAttribute('aria-controls', `${id}-pane`);
    labelCells.forEach((c) => tab.append(...cellNodes(c)));

    const pane = el('div', 'tab-pane');
    pane.id = `${id}-pane`;
    pane.setAttribute('role', 'tabpanel');
    pane.setAttribute('aria-labelledby', tab.id);
    const grid = el('div', 'grid-layout desktop-3-column grid-gap-md');
    cardCells.forEach((c) => {
      segment(cellNodes(c)).forEach((nodes) => grid.append(buildCard(nodes)));
    });
    pane.append(grid);
    menu.append(tab);
    paneWrap.append(pane);
  });

  container.append(menu, paneWrap);
  const out = [];
  if (head.children.length) out.push(head);
  out.push(container);
  block.replaceChildren(...out);

  const tabs = [...menu.children];
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => activate(block, i, false));
    tab.addEventListener('keydown', (e) => {
      let next = null;
      if (e.key === 'Enter' || e.key === ' ') next = i;
      else if (e.key === 'ArrowRight') next = (i + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = tabs.length - 1;
      if (next === null) return;
      e.preventDefault();
      activate(block, next, true);
    });
  });
  if (tabs.length) activate(block, 0, false);
}
