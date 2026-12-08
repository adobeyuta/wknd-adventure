/**
 * Team tabs — section heading + a tab row of first names, one profile pane per
 * person (canon `.tab-menu` / `.tab-pane` + about team-profile layout).
 *
 * Authored shape: an optional heading row, then one row per person:
 *   tab label | photo | name (+ role) | bio paragraphs.
 * Rows are classified by content (picture cell, short label before it, the
 * ident cell, the remaining copy), never by fixed index across the block.
 * Tabs are `div[role=tab]` hosting the moved label `<p>` (EW7: no `<button>`
 * hosts authored text); click, Enter/Space and arrow keys switch panes.
 */

const HEADING = 'h1, h2, h3, h4, h5, h6';
const ROLE_MAX = 80;

function div(className) {
  const el = document.createElement('div');
  if (className) el.className = className;
  return el;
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

/**
 * Splits one person row into its roles.
 * @param {Element} row
 * @returns {{label: Element[], photo: Element|null, name: Element[], role: Element[],
 *   bio: Element[]}}
 */
function classifyRow(row) {
  const cells = [...row.children];
  const photoIdx = cells.findIndex((c) => c.querySelector('picture, img'));
  const out = {
    label: [], photo: null, name: [], role: [], bio: [],
  };
  let before = [];
  let after = [];
  if (photoIdx >= 0) {
    out.photo = mediaOf(cells[photoIdx]);
    before = cells.slice(0, photoIdx);
    after = cells.slice(photoIdx + 1);
  } else {
    before = cells.slice(0, 1);
    after = cells.slice(1);
  }
  before.forEach((c) => out.label.push(...cellNodes(c)));
  if (after.length >= 2) {
    const ident = cellNodes(after[0]);
    if (ident.length) out.name.push(ident.shift());
    out.role.push(...ident);
    after.slice(1).forEach((c) => out.bio.push(...cellNodes(c)));
  } else if (after.length === 1) {
    const flat = cellNodes(after[0]);
    if (flat.length) out.name.push(flat.shift());
    while (flat.length && flat[0].tagName === 'P' && flat[0].textContent.length <= ROLE_MAX
      && flat.length > 1) {
      out.role.push(flat.shift());
    }
    out.bio.push(...flat);
  }
  return out;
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
  panes.forEach((pane, i) => {
    pane.classList.toggle('is-active', i === index);
  });
}

export default function decorate(block) {
  const instance = [...document.querySelectorAll('.team-tabs')].indexOf(block) + 1;
  const rows = [...block.children];
  const head = div('section-heading');
  const menu = div('tab-menu');
  menu.setAttribute('role', 'tablist');
  const panes = [];

  rows.forEach((row) => {
    const isHead = !row.querySelector('picture, img') && row.children.length === 1
      && row.querySelector(HEADING) && !panes.length;
    if (isHead) {
      row.querySelectorAll(':scope > div').forEach((c) => head.append(...cellNodes(c)));
      return;
    }
    const person = classifyRow(row);
    const i = panes.length;
    const id = `team-tabs-${instance}-${i}`;

    const tab = div('tab-menu-link');
    tab.setAttribute('role', 'tab');
    tab.id = `${id}-tab`;
    tab.setAttribute('aria-controls', `${id}-pane`);
    tab.append(...person.label);

    const pane = div('tab-pane tab-pane-padded');
    pane.id = `${id}-pane`;
    pane.setAttribute('role', 'tabpanel');
    pane.setAttribute('aria-labelledby', tab.id);
    const grid = div('team-profile-grid');
    const profile = div('team-profile-row');
    const spacer = div('team-profile-spacer');
    spacer.setAttribute('aria-hidden', 'true');
    const col = div('team-profile-col');
    if (person.photo) {
      const circle = div('profile-circle');
      circle.append(person.photo);
      col.append(circle);
    }
    const ident = div('profile-ident');
    if (person.name.length) {
      const name = div('profile-name');
      name.append(...person.name);
      ident.append(name);
    }
    if (person.role.length) {
      const role = div('profile-role');
      role.append(...person.role);
      ident.append(role);
    }
    col.append(ident);
    const bio = div('team-profile-bio');
    bio.append(...person.bio);
    profile.append(spacer, col, bio);
    grid.append(profile);
    pane.append(grid);

    menu.append(tab);
    panes.push(pane);
  });

  const out = [];
  if (head.children.length) out.push(head);
  out.push(menu, ...panes);
  block.replaceChildren(...out);
  block.dataset.tabs = '';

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
