/**
 * Article aside — the story's side panel: a short list column beside a pull-quote
 * spanning two columns (canon `.grid-layout.desktop-3-column` + `.pull-quote`),
 * template-slotted.
 *
 * Authored shape: one row, two cells — cell 1 a heading and a list (or any
 * copy), cell 2 the quote paragraph(s) followed by the attribution paragraph
 * (the last paragraph of the cell when there are two or more). With one cell,
 * the nodes up to and including the first list are the list column. Nodes
 * are MOVED into empty slots (EW1); nothing is dropped.
 *
 * @variants layout: default (list | quote 1:2) | quote-first (quote column first)
 */

function div(className) {
  const el = document.createElement('div');
  el.className = className;
  return el;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .grid-layout')) return;
  const cells = [...block.querySelectorAll(':scope > div > div')];
  const grid = div('grid-layout desktop-3-column grid-gap-lg grid-align-center');
  const list = div('aside-list');
  const quoteCol = div('aside-quote span-2');
  const quote = document.createElement('blockquote');
  quote.className = 'pull-quote';
  const body = div('pull-quote-body');
  const cite = div('pull-quote-attribution');

  const listNodes = cells.length > 1 ? [...cells[0].children] : [];
  const quoteNodes = cells.length > 1
    ? cells.slice(1).flatMap((c) => [...c.children])
    : [...(cells[0]?.children || [])];
  if (cells.length === 1) {
    // single cell: the nodes up to and including the first list are the list column
    const end = quoteNodes.findIndex((n) => n.matches('ul, ol'));
    listNodes.push(...quoteNodes.splice(0, end + 1));
  }
  list.append(...listNodes);
  const paras = quoteNodes.filter((n) => n.tagName === 'P');
  const attribution = paras.length > 1 ? paras[paras.length - 1] : null;
  quoteNodes.forEach((node) => {
    if (node === attribution) cite.append(node);
    else body.append(node);
  });
  [body, cite].forEach((slot) => {
    if (slot.children.length) quote.append(slot);
  });
  if (quote.children.length) quoteCol.append(quote);
  if (block.classList.contains('quote-first')) grid.append(quoteCol, list);
  else grid.append(list, quoteCol);
  [...grid.children].forEach((col) => {
    if (!col.children.length) col.remove();
  });
  block.replaceChildren(grid);
}
