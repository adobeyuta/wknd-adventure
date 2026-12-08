/**
 * FAQ — optional section heading + an accordion list (canon `.faq-list` of
 * `.faq-item` > `.faq-question` + `.faq-answer`), reconstructive.
 *
 * Authored shape: an optional heading row (one cell), then one row per item:
 * question cell | answer cell. A row with a single cell whose first element is not
 * a heading is read as question (first element) + answer (the rest). Every authored
 * node is MOVED (EW1); leftovers land in the last answer.
 * The question host is a `div[role=button]` (EW7: no <button> hosts authored text);
 * click, Enter and Space toggle, the icon is decorative CSS.
 * A section-metadata `id` (delivered as `data-id`) becomes the section id so in-page
 * anchors (`#planning`) resolve.
 *
 * Shared by /faq and the home page "Quick Answers" (index).
 *
 * @variants width: default | narrow (canon .container--narrow, home page)
 */

const HEADING = 'h1, h2, h3, h4, h5, h6';

function div(className) {
  const el = document.createElement('div');
  el.className = className;
  return el;
}

function cellsOf(row) {
  return [...row.querySelectorAll(':scope > div')];
}

function toggle(item, question) {
  const open = !item.classList.contains('is-open');
  item.classList.toggle('is-open', open);
  question.setAttribute('aria-expanded', String(open));
}

let uid = 0;

function buildItem(questionNodes, answerNodes) {
  uid += 1;
  const item = div('faq-item');
  const question = div('faq-question');
  question.setAttribute('role', 'button');
  question.setAttribute('tabindex', '0');
  question.setAttribute('aria-expanded', 'false');
  question.id = `faq-question-${uid}`;
  const label = div('faq-question-label');
  label.append(...questionNodes);
  const icon = document.createElement('span');
  icon.className = 'faq-icon';
  icon.setAttribute('aria-hidden', 'true');
  question.append(label, icon);

  const answer = div('faq-answer');
  answer.id = `faq-answer-${uid}`;
  answer.setAttribute('role', 'region');
  answer.setAttribute('aria-labelledby', question.id);
  answer.append(...answerNodes);
  question.setAttribute('aria-controls', answer.id);

  question.addEventListener('click', () => toggle(item, question));
  question.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle(item, question);
    }
  });
  item.append(question, answer);
  return item;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .faq-list')) return; // EW9 re-entrant
  const section = block.closest('.section');
  if (section && section.dataset.id && !section.id) section.id = section.dataset.id;

  const head = div('section-heading');
  const list = div('faq-list');

  [...block.children].forEach((row) => {
    const cells = cellsOf(row);
    const kids = cells.flatMap((cell) => [...cell.children]);
    if (!kids.length) return;
    if (cells.length === 1 && kids[0].matches(HEADING) && !list.children.length) {
      head.append(...kids);
      return;
    }
    if (cells.length >= 2) {
      const q = [...cells[0].children];
      const a = cells.slice(1).flatMap((cell) => [...cell.children]);
      list.append(buildItem(q, a));
      return;
    }
    if (kids.length > 1) {
      list.append(buildItem([kids[0]], kids.slice(1)));
    } else if (list.lastElementChild) {
      list.lastElementChild.querySelector('.faq-answer').append(...kids);
    } else {
      head.append(...kids);
    }
  });

  const out = [];
  if (head.children.length) out.push(head);
  if (list.children.length) out.push(list);
  block.replaceChildren(...out);
}
