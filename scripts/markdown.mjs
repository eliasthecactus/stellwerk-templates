// The little Markdown a template may hold (see templates.mjs), as HTML for the site. Everything else stays text.

export const escape = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const INLINE =
  /\[\[([^[\]\n]{1,100})\]\]|`([^`\n]+)`|\[([^[\]\n]+)\]\((https:\/\/[^\s)"]+)\)|\*\*(.+?)\*\*|\*([^*\n]+)\*/g;

/** One line: placeholders, code, links, bold and italics. */
export function inline(text) {
  let html = '',
    at = 0;
  for (const m of text.matchAll(INLINE)) {
    html += escape(text.slice(at, m.index));
    at = m.index + m[0].length;
    const [, open, code, label, url, bold, italic] = m;
    if (open) html += `<mark>[[${escape(open)}]]</mark>`;
    else if (code) html += `<code>${escape(code)}</code>`;
    else if (url) html += `<a href="${escape(url)}" rel="noopener">${inline(label)}</a>`;
    else if (bold) html += `<strong>${inline(bold)}</strong>`;
    else html += `<em>${inline(italic)}</em>`;
  }
  return html + escape(text.slice(at));
}

/** Text without formatting: only its lines, and what is to be filled in. */
export const plainText = (text) =>
  text
    .split(/\n{2,}/)
    .map((p) => `<p>${p.split('\n').map(inline).join('<br>')}</p>`)
    .join('\n');

/** Headings, paragraphs and lists of one level. A numbered list goes on with its number after a heading. */
export function markdown(text) {
  const blocks = [];
  let open = null;
  for (const line of text.split('\n')) {
    const heading = /^### (.+)$/.exec(line);
    const item = /^(?:(\d+)\.|-) (.+)$/.exec(line);
    if (!line.trim()) {
      // A blank line ends a paragraph. A list may go on behind it.
      if (open?.tag === 'p') open = null;
    } else if (heading) {
      blocks.push({ tag: 'h3', lines: [heading[1]] });
      open = null;
    } else if (item) {
      const tag = item[1] ? 'ol' : 'ul';
      if (open?.tag !== tag) blocks.push((open = { tag, start: Number(item[1]), lines: [] }));
      open.lines.push(item[2]);
    } else if (open?.tag === 'p') open.lines.push(line.trim());
    else blocks.push((open = { tag: 'p', lines: [line.trim()] }));
  }
  return blocks
    .map(({ tag, start, lines }) => {
      if (tag === 'p') return `<p>${lines.map(inline).join('\n')}</p>`;
      if (tag === 'h3') return `<h3>${inline(lines[0])}</h3>`;
      const items = lines.map((l) => `<li>${inline(l)}</li>`).join('\n');
      return `<${tag}${tag === 'ol' && start !== 1 ? ` start="${start}"` : ''}>\n${items}\n</${tag}>`;
    })
    .join('\n');
}
