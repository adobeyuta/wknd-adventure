/**
 * Editorial index — optional section heading + a numbered list of editorial
 * entries (canon `.editorial-index` > `.editorial-index-item`: big amber number |
 * h4-size heading + paragraph-lg secondary copy), reconstructive.
 *
 * Authored shape: an optional heading row, then one row per entry:
 *   number | heading + copy paragraphs.
 * The number is the short heading-less paragraph before the entry heading,
 * classified by content, never by fixed index; a row without one keeps its
 * copy. Every authored element is MOVED (EW1); leftovers land in the entry body.
 *
 * @variants width: default (canon .container--narrow) | wide (full canon .container)
 */

const HEADING = 'h1, h2, h3, h4, h5, h6';
const NUMBER_MAX = 6;

function div(className) {
  const el = document.createElement('div');
  if (className) el.className = className;
  return el;
}

function cellNodes(cell) {
  return [...cell.children];
}

export default function decorate(block) {
  const head = div('section-heading');
  const list = div('editorial-index-list');

  [...block.children].forEach((row) => {
    const nodes = [...row.children].flatMap(cellNodes);
    const tagOf = (n) => n.tagName;
    const headings = nodes.filter((n) => n.matches(HEADING));
    const isHead = !list.children.length && headings.length === 1 && nodes.length === 1;
    if (isHead || !nodes.length) {
      head.append(...nodes);
      return;
    }
    const item = div('editorial-index-item');
    const number = div('editorial-index-number');
    const body = div('editorial-index-body');
    let seenHeading = false;
    nodes.forEach((node) => {
      if (node.matches(HEADING)) seenHeading = true;
      if (!seenHeading && !number.children.length && tagOf(node) === 'P'
        && node.textContent.trim().length <= NUMBER_MAX) {
        number.append(node);
        return;
      }
      body.append(node);
    });
    item.append(number, body);
    list.append(item);
  });

  const out = [];
  if (head.children.length) out.push(head);
  out.push(list);
  block.replaceChildren(...out);
}
