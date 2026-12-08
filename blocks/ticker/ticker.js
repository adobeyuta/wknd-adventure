/**
 * Ticker — a full-bleed marquee strip of short words separated by amber dots
 * (canon `.ticker-strip` > `.ticker-track`, CSS `ticker-scroll` 40s loop), template-slotted.
 *
 * Authored shape: one cell holding the words as list items or paragraphs (any row/cell
 * split). Every authored word element is MOVED into the track (EW1). The separators and
 * the second copy of the words (needed for a seamless -50 % loop, as the source repeats
 * the list) are presentational: the copy is `aria-hidden` and carries no text nodes — each
 * ghost word paints its label from a `data-word` attribute through CSS `::before`, so the
 * authored words stay the only editable, unduplicated text (EW4); separators are
 * decorative spans.
 *
 * @variants none
 */

function sep() {
  const s = document.createElement('span');
  s.className = 'ticker-sep';
  s.setAttribute('aria-hidden', 'true');
  s.textContent = '·';
  return s;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .ticker-strip')) return;
  const words = [];
  block.querySelectorAll(':scope > div > div').forEach((cell) => {
    [...cell.children].forEach((node) => {
      if (node.matches('ul, ol')) words.push(...node.children);
      else words.push(node);
    });
  });

  const strip = document.createElement('div');
  strip.className = 'ticker-strip';
  const track = document.createElement('div');
  track.className = 'ticker-track';
  const authored = document.createElement('div');
  authored.className = 'ticker-set';
  words.forEach((word) => {
    word.classList.add('ticker-word');
    authored.append(word, sep());
  });
  const copy = document.createElement('div');
  copy.className = 'ticker-set';
  copy.setAttribute('aria-hidden', 'true');
  words.forEach((word) => {
    const ghost = document.createElement('span');
    ghost.className = 'ticker-word ticker-ghost';
    ghost.dataset.word = word.textContent;
    copy.append(ghost, sep());
  });
  track.append(authored, copy);
  strip.append(track);
  block.replaceChildren(strip);
}
