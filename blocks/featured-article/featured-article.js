/**
 * Featured article — image beside a tagged lead story with a footer CTA
 * (canon `.featured-article`: image | tag, h2, paragraph-lg copy, footer button),
 * template-slotted.
 *
 * Authored shape (any row/cell split): one picture (optionally linked), an optional tag paragraph
 * before the heading, the heading, copy paragraphs, CTA paragraphs (bold link =
 * primary, italic = secondary). Nodes are MOVED by role (EW1/EW3); leftovers land
 * in the copy slot, never dropped.
 *
 * @variants none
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

function isCta(el) {
  if (el.tagName !== 'P') return false;
  if (el.classList.contains('button-wrapper')) return true;
  const links = el.querySelectorAll('a');
  return links.length > 0
    && el.textContent.trim() === [...links].map((a) => a.textContent.trim()).join('');
}

function div(className) {
  const el = document.createElement('div');
  if (className) el.className = className;
  return el;
}

export default function decorate(block) {
  const nodes = collectNodes(block);
  const image = div('featured-article-image');
  const text = div('featured-article-text');
  const tag = div('featured-article-tag');
  const title = div('featured-article-title');
  const copy = div('featured-article-copy');
  const footer = div('featured-article-footer');

  let heading = null;
  nodes.forEach((node) => {
    const pic = node.matches('picture, img') ? node : node.querySelector('picture, img');
    if (!image.children.length && pic && !node.matches(HEADING) && !node.textContent.trim()) {
      // a linked image keeps its link: the anchor moves with the picture
      const link = pic.closest('a');
      const media = link && node.contains(link) ? link : (pic.closest('picture') || pic);
      image.append(media);
      if (node !== media && !node.querySelector('picture, img')) node.remove();
      return;
    }
    if (!heading && node.matches(HEADING)) {
      heading = node;
      title.append(node);
      return;
    }
    if (isCta(node)) {
      footer.append(node);
      return;
    }
    if (!heading && node.tagName === 'P' && !tag.children.length) {
      tag.append(node);
      return;
    }
    copy.append(node);
  });

  [tag, title, copy, footer].forEach((slot) => {
    if (slot.children.length) text.append(slot);
  });
  const out = [];
  if (image.children.length) out.push(image);
  out.push(text);
  block.replaceChildren(...out);
}
