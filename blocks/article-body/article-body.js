/**
 * Article body — the long-form story column of a blog post (canon
 * `.blog-content.blog-content-body` in a narrow container), template-slotted.
 *
 * Authored shape: one cell (or several, read in order) of default-content
 * elements — paragraphs, h2/h3 headings, lists, blockquotes and figures. A
 * figure is a picture-only paragraph; the paragraph directly after it is its
 * caption. Every authored node is MOVED (EW1); a `<figure>` wrapper holds
 * the moved picture paragraph and a `<figcaption>` wrapper the caption paragraph, never a retag.
 */

function div(className, tag = 'div') {
  const el = document.createElement(tag);
  el.className = className;
  return el;
}

function isPictureOnly(node) {
  return node.tagName === 'P' && !node.textContent.trim()
    && !!node.querySelector('picture, img');
}

export default function decorate(block) {
  if (block.querySelector(':scope > .blog-content')) return;
  const content = div('blog-content');
  const nodes = [...block.querySelectorAll(':scope > div > div')]
    .flatMap((cell) => [...cell.children]);

  let figure = null;
  nodes.forEach((node) => {
    if (isPictureOnly(node) || node.matches('picture, img')) {
      figure = div('blog-figure', 'figure');
      const media = div('blog-figure-media');
      media.append(node);
      figure.append(media);
      content.append(figure);
      return;
    }
    if (figure && node.tagName === 'P') {
      const caption = div('blog-figure-caption', 'figcaption');
      caption.append(node);
      figure.append(caption);
      figure = null;
      return;
    }
    figure = null;
    content.append(node);
  });
  block.replaceChildren(content);
}
