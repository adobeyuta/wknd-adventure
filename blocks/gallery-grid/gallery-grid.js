/**
 * Gallery grid — a photo gallery with an optional section heading and "more" link
 * (canon `.section-heading` + `.text-button`, `.grid-layout.desktop-3-column.grid-images`
 * of `.gallery-img`, then `.gallery-img--wide` rows), reconstructive.
 *
 * Authored shape: an optional heading row (heading, optional link paragraph),
 * then image rows — a row with two or more pictures is a grid row (three columns
 * ≥ 769 px), a row with a single picture is a full-width wide image. Pictures are
 * classified by content, never by row index; every authored node is MOVED (EW1)
 * and any non-image copy in an image row lands in a leftovers slot after it.
 *
 * @variants columns: three (default) | two | four
 */

function div(className) {
  const el = document.createElement('div');
  el.className = className;
  return el;
}

function mediaOf(node) {
  if (node.matches('h1, h2, h3, h4, h5, h6') || node.textContent.trim()) return null;
  const pic = node.matches('picture, img') ? node : node.querySelector('picture, img');
  return pic ? (pic.closest('picture') || pic) : null;
}

function columnsClass(block) {
  if (block.classList.contains('two')) return '';
  if (block.classList.contains('four')) return 'desktop-4-column';
  return 'desktop-3-column';
}

export default function decorate(block) {
  if (block.querySelector(':scope > .gallery-rows')) return;
  const head = div('section-heading');
  const heading = div('section-heading-title');
  const link = div('section-heading-link');
  const rowsOut = div('gallery-rows');

  [...block.children].forEach((row) => {
    const nodes = [...row.children].flatMap((cell) => [...cell.children]);
    const pics = nodes.filter((n) => mediaOf(n));
    if (!pics.length) {
      nodes.forEach((node) => {
        if (node.matches('h1, h2, h3, h4, h5, h6') && !heading.children.length) {
          heading.append(node);
        } else if (node.tagName === 'P' && node.querySelector('a[href]')
          && node.textContent.trim() === node.querySelector('a').textContent.trim()) {
          link.append(node);
        } else {
          heading.append(node);
        }
      });
      return;
    }
    const wide = pics.length === 1;
    const gridClass = `grid-layout grid-images grid-gap-lg ${columnsClass(block)}`.trim();
    const out = div(wide ? 'gallery-wide' : gridClass);
    const rest = div('gallery-copy');
    nodes.forEach((node) => {
      const media = mediaOf(node);
      if (media) {
        const item = div(wide ? 'gallery-img gallery-img-wide' : 'gallery-img');
        item.append(media);
        if (node !== media) node.remove();
        out.append(item);
      } else {
        rest.append(node);
      }
    });
    rowsOut.append(out);
    if (rest.children.length) rowsOut.append(rest);
  });

  const outNodes = [];
  [heading, link].forEach((slot) => {
    if (slot.children.length) head.append(slot);
  });
  if (head.children.length) outNodes.push(head);
  outNodes.push(rowsOut);
  block.replaceChildren(...outNodes);
}
