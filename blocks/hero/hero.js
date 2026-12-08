/**
 * Hero — full-bleed photo lead (canon `.hero-section`), template-slotted.
 *
 * Authored shape (any row/cell split): one picture, an optional eyebrow paragraph,
 * the page heading, lead paragraph(s), optional CTA paragraphs (bold link = primary,
 * italic = secondary, bold+italic = accent). Nodes are MOVED by role (EW1/EW3).
 *
 * @variants full: full (65vh) | default (55vh)
 */

const HEADING = 'h1, h2, h3, h4, h5, h6';

/**
 * Collects the authored elements of every cell, expanding a wrapTextNodes `<p>`
 * that folded a media-led cell (picture + siblings) into one paragraph.
 * @param {Element} block
 * @returns {Element[]}
 */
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

  const section = div('hero-section');
  const bg = div('hero-bg');
  const content = div('container hero-content');
  const inner = div('hero-content-inner');
  const eyebrow = div('hero-eyebrow');
  const title = div('hero-title');
  const lead = div('hero-lead');
  const actions = div('button-group');

  let heading = null;
  let media = null;
  nodes.forEach((node) => {
    const pic = node.matches('picture, img') ? node : node.querySelector('picture, img');
    if (!media && pic && !node.matches(HEADING)) {
      media = pic.closest('picture') || pic;
      bg.append(media);
      if (node !== media && !node.textContent.trim() && !node.querySelector('picture, img')) {
        node.remove();
      }
      return;
    }
    if (!heading && node.matches(HEADING)) {
      heading = node;
      title.append(node);
      return;
    }
    if (isCta(node)) {
      actions.append(node);
      return;
    }
    if (!heading && node.tagName === 'P' && !eyebrow.children.length) {
      eyebrow.append(node);
      return;
    }
    // lead copy + leftovers (lists, extra paragraphs) — never dropped
    lead.append(node);
  });

  bg.append(div('overlay'));
  [eyebrow, title, lead, actions].forEach((slot) => {
    if (slot.children.length) inner.append(slot);
  });
  content.append(inner);
  section.append(bg, content);
  block.replaceChildren(section);
}
