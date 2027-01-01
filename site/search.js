// Finds templates the way Stellwerk does: in both languages at once, and every word has to be there. Used by the
// build, which prepares the texts, and by the page.

/** For comparing words: without case and accents, and with ä, ae and a as the same letter. */
export const plain = (s) =>
  s
    .toLowerCase()
    .replace(/ß/g, 'ss')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/([aou])e/g, '$1');

export const wordsOf = (q) => [...new Set(plain(q).split(/[\s,;"]+/))].filter(Boolean).slice(0, 20);

const WEIGHTS = { title: 10, keywords: 6, kind: 4, description: 3, text: 1 };

const LETTER = /[\p{L}\p{N}]/u;

/**
 * How well a text holds a word: 2 as a word of its own, 1 somewhere, 0 not at all. Up to three letters count only at
 * the start of a word, or "KI" would be found in "Risiken" and "NDA" in "Standard".
 */
function holds(text, word) {
  let best = 0;
  for (let i = text.indexOf(word); i >= 0 && best < 2; i = text.indexOf(word, i + 1)) {
    const starts = !LETTER.test(text[i - 1] ?? '');
    if (starts && !LETTER.test(text[i + word.length] ?? '')) best = 2;
    else if (starts || word.length > 3) best = 1;
  }
  return best;
}

/** How well a template fits. 0 if one of the words is not in it at all. */
export function score(entry, words) {
  let sum = 0;
  for (const w of words) {
    let points = entry.controls.some((c) => c === w || c.slice(2) === w) ? 16 : 0;
    for (const [place, weight] of Object.entries(WEIGHTS)) points += weight * holds(entry[place], w);
    if (!points) return 0;
    sum += points;
  }
  return sum;
}
