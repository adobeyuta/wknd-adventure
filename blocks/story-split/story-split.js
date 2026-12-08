/**
 * Story split — section heading + long-form copy beside/above a wide photo
 * (canon `.grid-layout.grid-gap-xl` + `.gallery-img--wide`), template-slotted.
 *
 * Authored shape (any row/cell split): a heading, copy paragraphs (lists, CTAs too),
 * one picture. Nodes are MOVED by role (EW1).
 *
 * @variants layout: columns (default, two columns from 769 px) | stacked (one column)
 */

const HEADING = 'h1, h2, h3, h4, h5, h6';

function collectNodes(block) {
  const out = [];
  block.querySelectorAll(':scope > div > div').forEach((cell) => {
    let kids = [...cell.children];
    if (kids.length === 1 && kids[0].tagName === 'P' && kids[0].querySelector('picture, img')
      && kids[0].children.length > 1) {
      kids = [...kids[0].children];
    }
    out.push(...kids);
  });
  return out;
}

function div(className) {
  const el = document.createElement('div');
  el.className = className;
  return el;
}

export default function decorate(block) {
  const nodes = collectNodes(block);
  const grid = div('grid-layout grid-gap-xl');
  if (block.classList.contains('stacked')) grid.classList.add('tablet-1-column');
  const copy = div('story-split-copy');
  const head = div('section-heading');
  const body = div('story-split-body');
  const media = div('story-split-media');

  nodes.forEach((node) => {
    const pic = node.matches('picture, img') ? node : node.querySelector('picture, img');
    if (pic && !node.matches(HEADING) && !node.textContent.trim()) {
      media.append(pic.closest('picture') || pic);
      if (node !== pic && node !== pic.closest('picture')) node.remove();
      return;
    }
    if (!head.children.length && !body.children.length && node.matches(HEADING)) {
      head.append(node);
      return;
    }
    body.append(node);
  });

  if (head.children.length) copy.append(head);
  if (body.children.length) copy.append(body);
  grid.append(copy);
  if (media.children.length) grid.append(media);
  block.replaceChildren(grid);
}
