import { score, wordsOf } from './search.js';

const $ = (s) => document.querySelector(s);

// ----- the list: search and filters, kept in the address so that a search can be passed on -----

const form = $('#find');
if (form) {
  const { q, register, topic } = form.elements;
  const list = $('#list');
  const cards = [...list.children];
  const count = $('#count');
  const from = new URLSearchParams(location.search);
  q.value = from.get('q') ?? '';
  for (const select of [register, topic]) {
    select.value = from.get(select.name) ?? '';
    if (select.selectedIndex < 0) select.value = '';
  }
  let index = null;
  let asked = null;
  const load = () =>
    (asked ??= fetch(form.dataset.index)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
      .then((entries) => (index = new Map(entries.map((e) => [e.id, e]))))
      // Asked again with the next letter.
      .catch(() => (asked = null)));

  const show = async () => {
    const words = wordsOf(q.value);
    if (words.length && !index) await load();
    // Without the texts, the names of the templates are still better than nothing.
    const points = (c) =>
      !words.length ? 1 : index ? score(index.get(c.dataset.id), words) : words.every((w) => wordsOf(c.innerText).some((x) => x.includes(w)));
    const found = cards
      .filter((c) => (!register.value || c.dataset.register === register.value) && (!topic.value || c.dataset.topic === topic.value))
      .map((c) => [c, Number(points(c))])
      .filter(([, n]) => n)
      .sort((a, b) => b[1] - a[1])
      .map(([c]) => c);
    list.replaceChildren(...found);
    list.hidden = !found.length;
    $('#none').hidden = !!found.length;
    count.textContent = `${found.length} ${found.length === 1 ? count.dataset.one : count.dataset.many}`;
    const now = new URLSearchParams([...new FormData(form)].filter(([, v]) => v.trim()));
    const query = now.size ? `?${now}` : '';
    history.replaceState(null, '', location.pathname + query);
    const other = $('#language');
    other.href = other.getAttribute('href').split('?')[0] + query;
  };
  form.hidden = false;
  form.addEventListener('input', show);
  form.addEventListener('submit', (e) => e.preventDefault());
  q.addEventListener('focus', load, { once: true });
  void show();
}

// ----- a template: copy and print -----

const copy = $('#copy');
if (copy) {
  // Fetched before the click: a browser lets a page write to the clipboard only right after one.
  const text = await fetch($('#download').href).then((r) => (r.ok ? r.text() : null), () => null);
  if (text && navigator.clipboard) {
    const label = copy.textContent;
    copy.hidden = false;
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(text);
        copy.textContent = copy.dataset.done;
      } catch {
        copy.textContent = copy.dataset.failed;
      }
      setTimeout(() => (copy.textContent = label), 2500);
    });
  }
  const print = $('#print');
  print.hidden = false;
  print.addEventListener('click', () => window.print());
}
