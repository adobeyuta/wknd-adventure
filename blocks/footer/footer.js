import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

/**
 * WKND footer — template-slotted from the replica canon (.inverse-footer).
 * Authored /footer: section 1 = brand (`:wknd-mark-light:` + name, tagline)
 * followed by one heading + list per link column; section 2 = legal line(s).
 * Authored nodes are MOVED into the template, never rebuilt from text.
 */

function el(tag, className) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  return node;
}

function sectionContent(section) {
  if (!section) return null;
  return section.querySelector('.default-content-wrapper') || section;
}

function buildBrand(nodes) {
  const col = el('div', 'footer-brand');
  nodes.forEach((node) => {
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    const icon = node.querySelector('.icon');
    if (icon) {
      const logo = el('div', 'footer-logo');
      const iconWrap = el('div', 'footer-logo-icon');
      const text = el('span', 'logo-text');
      text.append(...[...node.childNodes].filter((n) => n !== icon));
      iconWrap.append(icon);
      node.append(iconWrap, text);
      logo.append(node);
      col.append(logo);
    } else {
      const tagline = el('div', 'footer-tagline');
      tagline.append(node);
      col.append(tagline);
    }
  });
  return col;
}

/**
 * loads and decorates the footer
 * @param {Element} block The footer block element
 */
export default async function decorate(block) {
  const footerMeta = getMetadata('footer');
  const footerPath = footerMeta ? new URL(footerMeta, window.location).pathname : '/footer';
  const fragment = await loadFragment(footerPath);
  if (!fragment) return;
  const [topSection, bottomSection] = [...fragment.querySelectorAll(':scope > .section')]
    .map(sectionContent);

  block.textContent = '';
  block.classList.add('inverse-footer');
  const container = el('div', 'container');

  if (topSection) {
    const top = el('div', 'grid-layout desktop-4-column grid-gap-xl footer-top');
    const brandNodes = [];
    let col = null;
    [...topSection.children].forEach((node) => {
      if (/^H[1-6]$/.test(node.tagName)) {
        col = el('div', 'footer-col');
        top.append(col);
      }
      if (col) col.append(node);
      else brandNodes.push(node);
    });
    if (brandNodes.length) top.prepend(buildBrand(brandNodes));
    container.append(top);
  }

  if (bottomSection) {
    const bottom = el('div', 'footer-bottom');
    bottom.append(...bottomSection.children);
    container.append(bottom);
  }

  block.append(container);
}
