/**
 * Article cards — optional section heading + a grid of card-as-link article teasers
 * (canon `a.article-card`: 16/10 image, tag meta, title, summary), reconstructive.
 *
 * Authored shape: an optional heading row (heading, optional "view all" link
 * paragraph), then one row per card: picture | tag paragraph(s), linked title
 * heading, summary paragraph(s). A flattened cell is segmented on the most
 * frequent heading tag (a picture / tag before its heading is buffered into
 * that card). The title link's href becomes the card link and the inner anchor
 * is unwrapped (EW6); every authored element is MOVED (EW1).
 *
 * @variants columns: three (default) | two | four
 */

const HEADING = 'h1, h2, h3, h4, h5, h6';

function collectNodes(cell) {
  let kids = [...cell.children];
  if (kids.length === 1 && kids[0].tagName === 'P' && kids[0].querySelector('picture, img')
    && kids[0].children.length > 1) {
    kids = [...kids[0].children];
  }
  return kids;
}

function cardTag(nodes) {
  const counts = {};
  nodes.filter((n) => n.matches(HEADING)).forEach((n) => {
    counts[n.tagName] = (counts[n.tagName] || 0) + 1;
  });
  const tags = Object.keys(counts).sort((a, b) => counts[b] - counts[a]
    || Number(b.slice(1)) - Number(a.slice(1)));
  return tags[0] || null;
}

function el(tag, className) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  return node;
}

function mediaOf(node) {
  const pic = node.matches('picture, img') ? node : node.querySelector('picture, img');
  return pic ? (pic.closest('picture') || pic) : null;
}

/** Builds one card from its ordered authored nodes. */
function buildCard(nodes, tag) {
  const titleNode = nodes.find((n) => n.tagName === tag);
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

export default function decorate(block) {
  const rows = [...block.children];
  const all = rows.flatMap((row) => [...row.children].flatMap(collectNodes));
  const tag = cardTag(all);
  const head = el('div', 'section-heading');
  const grid = el('div', 'grid-layout grid-gap-lg');
  if (block.classList.contains('four')) grid.classList.add('desktop-4-column');
  else if (!block.classList.contains('two')) grid.classList.add('desktop-3-column');

  // one row per card when the author kept the table; heading-boundary
  // segmentation (a picture opens the next card's lead-in) for a flattened cell
  const groups = [];
  if (rows.length > 1) {
    rows.forEach((row) => {
      const nodes = [...row.children].flatMap(collectNodes);
      if (!groups.length && !nodes.some((n) => n.tagName === tag || mediaOf(n))) {
        head.append(...nodes);
      } else if (nodes.length) {
        groups.push(nodes);
      }
    });
  } else {
    let current = null;
    let pending = [];
    all.forEach((node) => {
      if (tag && node.tagName === tag) {
        current = [...pending, node];
        pending = [];
        groups.push(current);
        return;
      }
      if (!current && !pending.length && !mediaOf(node)) {
        head.append(node);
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
      else head.append(...pending);
    }
  }

  groups.forEach((nodes) => grid.append(buildCard(nodes, tag)));
  const out = [];
  if (head.children.length) out.push(head);
  out.push(grid);
  block.replaceChildren(...out);
}
