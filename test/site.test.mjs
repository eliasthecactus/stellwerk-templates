import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';
import { markdown, plainText } from '../scripts/markdown.mjs';
import { NAMES, SET_NAMES, buildSite, documentOf } from '../scripts/site.mjs';
import { LANGUAGES, REGISTERS, SET_REGISTERS, readTemplates } from '../scripts/templates.mjs';
import { score, wordsOf } from '../site/search.js';

const { topics, templates, sets } = readTemplates(path.resolve(import.meta.dirname, '..'));
const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'site-'));
after(() => fs.rmSync(dist, { recursive: true }));
buildSite(dist, { topics, templates, sets, published: '2027-01-31T12:00:00.000Z' });
const read = (file) => fs.readFileSync(path.join(dist, file), 'utf8');
const files = fs.readdirSync(dist, { recursive: true }).filter((f) => f.endsWith('.html'));

test('Markdown becomes HTML, and nothing in it becomes more than that', () => {
  assert.equal(
    markdown('### First\n\n1. a\n\n2. **b** [[name]]\n\n### Then\n\n3. c\n- d\n\nText\ngoes on'),
    '<h3>First</h3>\n<ol>\n<li>a</li>\n<li><strong>b</strong> <mark>[[name]]</mark></li>\n</ol>\n<h3>Then</h3>\n<ol start="3">\n<li>c</li>\n</ol>\n<ul>\n<li>d</li>\n</ul>\n<p>Text\ngoes on</p>',
  );
  assert.equal(
    markdown('*a* `<b>` [x](https://example.com/?a=1&b=2) [y](javascript:alert)'),
    '<p><em>a</em> <code>&lt;b&gt;</code> <a href="https://example.com/?a=1&amp;b=2" rel="noopener">x</a> [y](javascript:alert)</p>',
  );
  assert.equal(markdown('<img src=x onerror="a">'), '<p>&lt;img src=x onerror=&quot;a&quot;&gt;</p>');
  assert.equal(plainText('one\ntwo\n\nthree'), '<p>one<br>two</p>\n<p>three</p>');
});

test('everything a template can hold has a name in both languages', () => {
  const used = Object.entries(REGISTERS).flatMap(([id, r]) => [
    id,
    ...Object.keys(r.texts),
    ...Object.entries(r.data).flat(2),
  ]);
  for (const key of used) for (const l of LANGUAGES) assert.ok(NAMES[key]?.[l], `${key} in ${l}`);
  for (const [id, r] of Object.entries(SET_REGISTERS))
    for (const key of ['name', ...r.texts]) for (const l of LANGUAGES) assert.ok(SET_NAMES[id]?.[key]?.[l], `${id}.${key} in ${l}`);
});

test('every template has a page in both languages, with all of its steps', () => {
  assert.equal(files.length, 2 * (templates.length + sets.length + 1));
  for (const t of templates)
    for (const l of LANGUAGES) {
      const html = read(path.join(l === 'en' ? '' : l, t.id, 'index.html'));
      const items = Object.values(t.texts[l].data).join('\n').match(/^(- |\d+\. )/gm) ?? [];
      assert.equal(html.match(/<li>/g).length, items.length, `${t.id} ${l}`);
      // Formatting that was not understood would be left over as it is.
      assert.doesNotMatch(/<article>([^]*)<\/article>/.exec(html)[1], /\*\*|\{\{|^#|undefined/m, `${t.id} ${l}`);
      assert.doesNotMatch(documentOf(t, l), /\{\{|undefined/);
    }
});

test('every set has a page in both languages, with all of its entries', () => {
  for (const s of sets)
    for (const l of LANGUAGES) {
      const html = read(path.join(l === 'en' ? '' : l, s.id, 'index.html'));
      assert.equal(html.match(/<section class="entry">/g).length, s.entries.length, `${s.id} ${l}`);
      assert.doesNotMatch(html, /undefined/, `${s.id} ${l}`);
      assert.equal(documentOf(s, l).match(/^## /gm).length, s.entries.length);
      assert.doesNotMatch(documentOf(s, l), /undefined/);
    }
});

test('every link of the site leads to a page that is there, and nothing is loaded from elsewhere', () => {
  for (const file of files) {
    const html = read(file);
    for (const [, kind, to] of html.matchAll(/ (href|src|data-index)="([^"]+)"/g)) {
      if (to.startsWith('#')) continue;
      if (to.startsWith('https://')) {
        assert.equal(kind, 'href', `${file}: ${to}`);
        continue;
      }
      let target = path.join(path.dirname(file), to.split('?')[0]);
      if (to.split('?')[0].endsWith('/')) target = path.join(target, 'index.html');
      assert.ok(fs.existsSync(path.join(dist, target)), `${file}: ${to}`);
    }
  }
});

test('the search finds a template by words of both languages and by its controls', () => {
  const index = JSON.parse(read('search.json'));
  const find = (q) =>
    index
      .map((e) => [e.id, score(e, wordsOf(q))])
      .filter(([, n]) => n)
      .sort((a, b) => b[1] - a[1])
      .map(([id]) => id);
  assert.equal(find('leaked account')[0], 'playbook-compromised-account');
  assert.equal(find('gehacktes Konto')[0], 'playbook-compromised-account');
  assert.equal(find('loesegeld')[0], 'playbook-ransomware');
  assert.deepEqual(find('ransomware zugvogel'), []);
  // Short words are not looked for inside of others: "Risiken", "Standard".
  assert.equal(find('KI')[0], 'policy-ai');
  assert.deepEqual(find('NDA'), ['policy-confidentiality-agreement']);
  assert.equal(find('homeoff')[0], 'policy-remote-work');
  const withControl = templates.filter((t) => t.controls.includes('A.8.13')).map((t) => t.id);
  assert.deepEqual(find('A.8.13').sort(), withControl.sort());
});
