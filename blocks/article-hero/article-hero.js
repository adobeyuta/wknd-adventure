/**
 * Article hero — full-bleed photo lead of a blog story (canon `.hero-section` with the
 * eyebrow tag, the story title and the `.article-byline`), template-slotted.
 *
 * Authored shape (any row/cell split): the cover picture, an optional eyebrow
 * paragraph (canon tag), the story heading, then the byline: the author picture
 * (avatar), the author-name paragraph and meta paragraph(s) (date · read time).
 * Every authored node is MOVED into an empty slot by role (EW1); leftovers land
 * in the lead slot, never dropped.
 *
 * @variants height: full (65vh) | default (55vh)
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

function mediaOf(node) {
  if (node.matches(HEADING) || node.textContent.trim()) return null;
  const pic = node.matches('picture, img') ? node : node.querySelector('picture, img');
  return pic ? (pic.closest('picture') || pic) : null;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .hero-section')) return;
  const nodes = collectNodes(block);

  const section = div('hero-section');
  const bg = div('hero-bg');
  const content = div('hero-content');
  const container = div('container');
  const eyebrow = div('hero-eyebrow');
  const title = div('hero-title');
  const byline = div('article-byline');
  const avatar = div('avatar');
  const byText = div('article-byline-text');
  const name = div('article-byline-name');
  const meta = div('article-byline-meta');
  const lead = div('hero-lead');

  let heading = null;
  let cover = null;
  nodes.forEach((node) => {
    const media = mediaOf(node);
    if (media) {
      const slot = cover ? avatar : bg;
      if (slot === avatar && avatar.children.length) {
        lead.append(node);
        return;
      }
      if (!cover) cover = media;
      slot.append(media);
      if (node !== media && node.isConnected) node.remove();
      return;
    }
    if (!heading && node.matches(HEADING)) {
      heading = node;
      title.append(node);
      return;
    }
    if (!heading && node.tagName === 'P' && !eyebrow.children.length) {
      eyebrow.append(node);
      return;
    }
    if (heading && node.tagName === 'P') {
      (name.children.length ? meta : name).append(node);
      return;
    }
    lead.append(node);
  });

  bg.append(div('overlay'));
  [name, meta].forEach((slot) => {
    if (slot.children.length) byText.append(slot);
  });
  if (avatar.children.length) byline.append(avatar);
  if (byText.children.length) byline.append(byText);
  [eyebrow, title, byline, lead].forEach((slot) => {
    if (slot.children.length) container.append(slot);
  });
  content.append(container);
  section.append(bg, content);
  block.replaceChildren(section);
}
