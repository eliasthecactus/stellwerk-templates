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

/** How well a template fits. 0 if one of the words is not in it at all. */
export function score(entry, words) {
  let sum = 0;
  for (const w of words) {
    let points = entry.controls.some((c) => c === w || c.slice(2) === w) ? 8 : 0;
    for (const [place, weight] of Object.entries(WEIGHTS)) if (entry[place].includes(w)) points += weight;
    if (!points) return 0;
    sum += points;
  }
  return sum;
}
