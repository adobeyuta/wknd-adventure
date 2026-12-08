/**
 * CTA band — centred heading, line of copy and a button row
 * (canon `.container.utility-text-align-center` + `.button-group--centered`),
 * template-slotted. Put it in an `accent-section` / `inverse-section` /
 * `secondary-section` for the ground.
 *
 * Authored shape (any row/cell split): an optional tag paragraph before the heading,
 * a heading, copy paragraphs, CTA paragraphs (bold link = primary, italic = secondary,
 * bold+italic = accent). Nodes are MOVED by role (EW1/EW3).
 *
 * @variants align: centered (default) | left
 * @variants copy: default | muted (secondary-grey copy)
 */

const HEADING = 'h1, h2, h3, h4, h5, h6';

function collectNodes(block) {
  const out = [];
  block.querySelectorAll(':scope > div > div').forEach((cell) => out.push(...cell.children));
  return out;
}

function isCta(el) {
  if (el.tagName !== 'P') return false;
  if (el.classList.contains('button-wrapper')) return true;
  const links = el.querySelectorAll('a');
  return links.length > 0 && el.textContent.trim() === [...links].map((a) => a.textContent.trim()).join('');
}

function div(className) {
  const el = document.createElement('div');
  el.className = className;
  return el;
}

export default function decorate(block) {
  const nodes = collectNodes(block);
  const tag = div('cta-band-tag');
  const title = div('cta-band-title');
  const copy = div('cta-band-copy');
  const actions = div('button-group');
  if (!block.classList.contains('left')) actions.classList.add('button-group-centered');

  const firstHeading = nodes.findIndex((node) => node.matches(HEADING));
  nodes.forEach((node, i) => {
    if (i === 0 && firstHeading === 1 && node.tagName === 'P' && !isCta(node)) {
      tag.append(node);
    } else if (!title.children.length && !copy.children.length && node.matches(HEADING)) {
      title.append(node);
    } else if (isCta(node)) {
      actions.append(node);
    } else {
      copy.append(node);
    }
  });

  const out = [tag, title, copy, actions].filter((slot) => slot.children.length);
  block.replaceChildren(...out);
}
