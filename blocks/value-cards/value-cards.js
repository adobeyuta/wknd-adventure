/**
 * Value cards — optional section heading + a 3-up grid of text cards
 * (canon `.grid-layout.desktop-3-column` of `.card.card-body`), reconstructive.
 *
 * Authored shape: an optional heading row, then one row per card (optional tag
 * paragraph, heading, paragraphs, optional CTA paragraph). A flattened single cell
 * is segmented on the most frequent heading tag. Every authored element is MOVED
 * (EW1); leftovers land in the last card. A paragraph before a card's heading is
 * its tag (wrapped in `.card-tag`).
 *
 * @variants columns: three (default) | two (2-up hub cards, h3-size titles, ghost CTA)
 * @variants width: default | narrow (canon .container--narrow, divider gap after a sibling block)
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

function cardTag(nodes) {
  const counts = {};
  nodes.filter((n) => n.matches(HEADING)).forEach((n) => {
    counts[n.tagName] = (counts[n.tagName] || 0) + 1;
  });
  const tags = Object.keys(counts).sort((a, b) => counts[b] - counts[a]
    || Number(b.slice(1)) - Number(a.slice(1)));
  return tags[0] || null;
}

function div(className) {
  const el = document.createElement('div');
  el.className = className;
  return el;
}

function buildCard(nodes, tag) {
  const card = div('card card-body');
  let seenHeading = false;
  nodes.forEach((node) => {
    if (node.tagName === tag) seenHeading = true;
    if (!seenHeading && node.tagName === 'P' && !card.querySelector('.card-tag')) {
      const tagSlot = div('card-tag');
      tagSlot.append(node);
      card.append(tagSlot);
      return;
    }
    card.append(node);
  });
  return card;
}

export default function decorate(block) {
  const rows = [...block.children];
  const nodes = collectNodes(block);
  const tag = cardTag(nodes);
  const head = div('section-heading');
  // two: `grid-layout--2col` is the canon class name kept as a hook for the replica
  // unit declaration (stardust/replica/units.json hub-card); styling uses grid-layout-2col
  const columns = block.classList.contains('two')
    ? 'grid-layout-2col grid-layout--2col' : 'desktop-3-column';
  const grid = div(`grid-layout ${columns} grid-gap-lg`);

  if (rows.length > 1) {
    // one row per card when the author kept the table
    rows.forEach((row) => {
      const kids = [...row.querySelectorAll(':scope > div')].flatMap((cell) => [...cell.children]);
      if (!grid.children.length && !kids.some((n) => n.tagName === tag)) {
        head.append(...kids);
      } else if (kids.some((n) => n.tagName === tag) || !grid.lastElementChild) {
        grid.append(buildCard(kids, tag));
      } else {
        grid.lastElementChild.append(...kids);
      }
    });
  } else {
    let card = null;
    nodes.forEach((node) => {
      if (tag && node.tagName === tag) {
        card = div('card card-body');
        grid.append(card);
        card.append(node);
        return;
      }
      if (!card) {
        head.append(node);
        return;
      }
      card.append(node);
    });
  }

  const out = [];
  if (head.children.length) out.push(head);
  if (grid.children.length) out.push(grid);
  block.replaceChildren(...out);
}
