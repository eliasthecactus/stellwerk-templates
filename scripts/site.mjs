// The site people browse without Stellwerk: a list with a search and a page per template, in both languages. Plain
// files without anything from elsewhere, next to the catalogue that Stellwerk fetches.
import fs from 'node:fs';
import path from 'node:path';
import { escape, markdown, plainText } from './markdown.mjs';
import { LANGUAGES, REGISTERS } from './templates.mjs';
import { plain } from '../site/search.js';

const source = path.resolve(import.meta.dirname, '..', 'site');
const ADDRESS = 'https://eliasthecactus.github.io/stellwerk-templates/';
const REPOSITORY = 'https://github.com/eliasthecactus/stellwerk-templates';
const STELLWERK = 'https://github.com/eliasthecactus/stellwerk';

/** The names Stellwerk has for the registers, the fields and their values. A test fails when one is missing. */
export const NAMES = {
  bc_plans: { en: 'Continuity plans', de: 'Kontinuitätspläne' },
  policies: { en: 'Policies', de: 'Richtlinien' },
  scope: { en: 'Processes and systems covered', de: 'Abgedeckte Prozesse und Systeme' },
  activation: { en: 'Activation', de: 'Auslösung' },
  roles: { en: 'Roles and contacts', de: 'Rollen und Kontakte' },
  steps: { en: 'Recovery steps', de: 'Schritte zum Wiederanlauf' },
  summary: { en: 'Summary', de: 'Zusammenfassung' },
  content: { en: 'Content', de: 'Inhalt' },
  kind: { en: 'Kind', de: 'Art' },
  doc_type: { en: 'Type', de: 'Typ' },
  strategy: { en: 'Strategy', de: 'Strategie' },
  exercise_frequency: { en: 'Exercise', de: 'Übung' },
  bcp: { en: 'Business continuity plan', de: 'Geschäftsfortführungsplan' },
  drp: { en: 'IT disaster recovery plan', de: 'IT-Disaster-Recovery-Plan' },
  crisis: { en: 'Crisis management plan', de: 'Krisenmanagementplan' },
  playbook: { en: 'Incident response playbook', de: 'Incident-Response-Playbook' },
  backup: { en: 'Backup and restore procedure', de: 'Backup- und Restore-Verfahren' },
  hot: { en: 'Hot standby', de: 'Hot Standby' },
  warm: { en: 'Warm standby', de: 'Warm Standby' },
  cold: { en: 'Cold standby', de: 'Cold Standby' },
  restore: { en: 'Restore from backup', de: 'Wiederherstellung aus dem Backup' },
  manual: { en: 'Manual workaround', de: 'Manueller Notbetrieb' },
  supplier: { en: 'By a supplier', de: 'Durch einen Lieferanten' },
  half_yearly: { en: 'Every six months', de: 'Halbjährlich' },
  yearly: { en: 'Every year', de: 'Jährlich' },
  two_years: { en: 'Every two years', de: 'Alle zwei Jahre' },
  policy: { en: 'Policy', de: 'Richtlinie' },
  standard: { en: 'Standard', de: 'Standard' },
  procedure: { en: 'Procedure', de: 'Verfahren' },
  guideline: { en: 'Guideline', de: 'Leitfaden' },
};

const WORDS = {
  en: {
    site: 'Templates for Stellwerk',
    heading: 'Playbooks, plans and policies to start from',
    intro:
      'Free templates for information security, in English and German. Read, copy or print them here, or make a draft from them in Stellwerk.',
    other: 'Deutsch',
    skip: 'Skip to the content',
    search: 'Search',
    hint: 'For example: leaked account',
    register: 'Register',
    topic: 'Topic',
    all: 'All',
    one: 'template',
    many: 'templates',
    none: 'No template matches.',
    noneHint:
      'Try fewer words, or a word from the other language: the search looks at English and German. Is one missing?',
    suggest: 'Suggest it on GitHub',
    back: 'All templates',
    copy: 'Copy the text',
    copied: 'Copied',
    failed: 'Could not copy',
    download: 'Download as Markdown',
    print: 'Print or save as PDF',
    use: 'How to use it',
    inStellwerk: (title) =>
      `In <a href="${STELLWERK}">Stellwerk</a>, open <em>Templates</em> and search for "${title}". You get a draft with the name of your organisation.`,
    without: 'Without Stellwerk, copy or download the text.',
    fill: 'Fill in what stands in <mark>[[double brackets]]</mark>, and take out what does not fit.',
    details: 'Details',
    version: 'Version',
    changed: 'What changed',
    controls: 'Controls of ISO/IEC 27001 Annex A',
    history: 'Text and history on GitHub',
    advice:
      'A template is a start, not advice. Have somebody with the expertise read your document before you approve it, above all where it names legal deadlines.',
    licence: (date) => `Library of ${date}. The texts are free to use, without naming anybody`,
    org: '[[name of the organisation]]',
  },
  de: {
    site: 'Vorlagen für Stellwerk',
    heading: 'Playbooks, Pläne und Richtlinien als Ausgangspunkt',
    intro:
      'Freie Vorlagen für die Informationssicherheit, auf Deutsch und Englisch. Zum Lesen, Kopieren und Drucken, oder in Stellwerk direkt als Entwurf.',
    other: 'English',
    skip: 'Zum Inhalt springen',
    search: 'Suchen',
    hint: 'Zum Beispiel: gehacktes Konto',
    register: 'Register',
    topic: 'Thema',
    all: 'Alle',
    one: 'Vorlage',
    many: 'Vorlagen',
    none: 'Keine Vorlage passt dazu.',
    noneHint:
      'Versuchen Sie es mit weniger Wörtern oder einem Wort aus der anderen Sprache: Die Suche berücksichtigt Deutsch und Englisch. Fehlt eine?',
    suggest: 'Auf GitHub vorschlagen',
    back: 'Alle Vorlagen',
    copy: 'Text kopieren',
    copied: 'Kopiert',
    failed: 'Kopieren nicht möglich',
    download: 'Als Markdown herunterladen',
    print: 'Drucken oder als PDF speichern',
    use: 'So verwenden Sie sie',
    inStellwerk: (title) =>
      `Öffnen Sie in <a href="${STELLWERK}">Stellwerk</a> die Seite <em>Vorlagen</em> und suchen Sie nach "${title}". Sie erhalten einen Entwurf mit dem Namen Ihrer Organisation.`,
    without: 'Ohne Stellwerk kopieren Sie den Text oder laden ihn herunter.',
    fill: 'Füllen Sie aus, was in <mark>[[doppelten Klammern]]</mark> steht, und streichen Sie, was nicht passt.',
    details: 'Details',
    version: 'Version',
    changed: 'Was geändert hat',
    controls: 'Controls aus ISO/IEC 27001 Anhang A',
    history: 'Text und Verlauf auf GitHub',
    advice:
      'Eine Vorlage ist ein Anfang und keine Beratung. Lassen Sie Ihr Dokument vor der Freigabe von einer fachkundigen Person prüfen, vor allem bei gesetzlichen Fristen.',
    licence: (date) => `Bibliothek vom ${date}. Die Texte sind frei verwendbar, ohne Nennung der Herkunft`,
    org: '[[Name der Organisation]]',
  },
};

const day = (iso, l) =>
  l === 'de'
    ? iso.slice(0, 10).split('-').reverse().join('.')
    : new Date(iso).toLocaleDateString('en-GB', { dateStyle: 'long', timeZone: 'UTC' });
const folder = (l) => (l === 'en' ? '' : `${l}/`);
const kindOf = (t, l) => NAMES[t.data[REGISTERS[t.register].type]][l];
const textOf = (t, l, key) => t.texts[l].data[key].replaceAll('{{org}}', WORDS[l].org);
const fieldsOf = (t, l) => Object.keys(REGISTERS[t.register].texts).filter((k) => t.texts[l].data[k]);

/** The template as one document, for everybody who works with it elsewhere. */
export const documentOf = (t, l) =>
  [`# ${t.texts[l].title}`, ...fieldsOf(t, l).map((k) => `## ${NAMES[k][l]}\n\n${textOf(t, l, k)}`)].join('\n\n') + '\n';

/** `up` leads from the page to the top of the site, `at` is the place of the page below the folder of its language. */
function page({ l, up, at, title, description, published, body }) {
  const w = WORDS[l];
  const other = LANGUAGES.find((x) => x !== l);
  return `<!doctype html>
<html lang="${l === 'de' ? 'de-CH' : l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'self'; script-src 'self'; img-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'">
<title>${escape(title)}</title>
<meta name="description" content="${escape(description)}">
<meta property="og:title" content="${escape(title)}">
<meta property="og:description" content="${escape(description)}">
<link rel="canonical" href="${ADDRESS}${folder(l)}${at}">
${LANGUAGES.map((x) => `<link rel="alternate" hreflang="${x}" href="${ADDRESS}${folder(x)}${at}">`).join('\n')}
<link rel="icon" href="${up}favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${up}site.css">
<script type="module" src="${up}site.js"></script>
</head>
<body>
<a class="skip" href="#main">${w.skip}</a>
<header><div class="wide">
<a class="home" href="${up}${folder(l) || './'}"><img src="${up}favicon.svg" alt="" width="28" height="28">${w.site}</a>
<nav>
<a id="language" href="${up}${folder(other)}${at || (folder(other) ? '' : './')}" lang="${other}" hreflang="${other}">${w.other}</a>
<a href="${REPOSITORY}">GitHub</a>
</nav>
</div></header>
<main id="main" class="wide">
${body}
</main>
<footer><div class="wide">
<p>${w.advice}</p>
<p>${w.licence(day(published, l))} (<a href="https://creativecommons.org/publicdomain/zero/1.0/deed.${l}">CC0</a>).</p>
</div></footer>
</body>
</html>
`;
}

function listPage(l, { topics, templates, published }) {
  const w = WORDS[l];
  const up = l === 'en' ? '' : '../';
  const sorted = [...templates].sort((a, b) => a.texts[l].title.localeCompare(b.texts[l].title, l));
  const choice = (name, values) =>
    `<label>${w[name]}<select name="${name}"><option value="">${w.all}</option>${values
      .sort((a, b) => a[1].localeCompare(b[1], l))
      .map(([v, label]) => `<option value="${v}">${escape(label)}</option>`)
      .join('')}</select></label>`;
  const used = (key) => [...new Set(templates.map((t) => t[key]))];
  const body = `<div class="intro">
<h1>${w.heading}</h1>
<p>${w.intro}</p>
</div>
<form id="find" role="search" data-index="${up}search.json" hidden>
<label>${w.search}<input name="q" type="search" placeholder="${w.hint}" autocomplete="off" maxlength="200"></label>
${choice('register', used('register').map((r) => [r, NAMES[r][l]]))}
${choice('topic', used('topic').map((t) => [t, topics[t][l]]))}
</form>
<p id="count" role="status" data-one="${w.one}" data-many="${w.many}">${templates.length} ${w.many}</p>
<ul id="list">
${sorted
  .map(
    (t) => `<li class="card" data-id="${t.id}" data-register="${t.register}" data-topic="${t.topic}">
<span class="kind">${kindOf(t, l)}</span>
<h2><a href="${t.id}/">${escape(t.texts[l].title)}</a></h2>
<p>${escape(t.texts[l].description)}</p>
<span class="chip">${escape(topics[t.topic][l])}</span>
</li>`,
  )
  .join('\n')}
</ul>
<div id="none" hidden>
<p><strong>${w.none}</strong><br>${w.noneHint} <a href="${REPOSITORY}/issues/new">${w.suggest}</a>.</p>
</div>`;
  return page({ l, up, at: '', title: w.site, description: w.intro, published, body });
}

function templatePage(t, l, { topics, published }) {
  const w = WORDS[l];
  const { title, description } = t.texts[l];
  const register = REGISTERS[t.register];
  const article = fieldsOf(t, l)
    .map((k) => `<h2>${NAMES[k][l]}</h2>\n${(register.texts[k] === 'plain' ? plainText : markdown)(textOf(t, l, k))}`)
    .join('\n');
  const row = (name, value) => `<dt>${name}</dt><dd>${value}</dd>`;
  const place = `${folder(l)}${t.id}/`;
  const body = `<div class="head">
<a class="back" href="../">← ${w.back}</a><br>
<span class="kind">${kindOf(t, l)}</span>
<h1>${escape(title)}</h1>
<p>${escape(description)}</p>
<div class="actions">
<button id="copy" class="button main" type="button" data-done="${w.copied}" data-failed="${w.failed}" aria-live="polite" hidden>${w.copy}</button>
<a id="download" class="button" href="${t.id}.md" download>${w.download}</a>
<button id="print" class="button" type="button" hidden>${w.print}</button>
</div>
</div>
<div class="columns">
<article>
${article}
</article>
<aside>
<section>
<h2>${w.use}</h2>
<p>${w.inStellwerk(escape(title))}</p>
<p>${w.without}</p>
<p>${w.fill}</p>
</section>
<section>
<h2>${w.details}</h2>
<dl>
${[
  row(w.version, `${t.version} (${day(t.updated, l)})`),
  t.changes && row(w.changed, escape(t.changes[l])),
  row(w.topic, `<a href="../?topic=${t.topic}">${escape(topics[t.topic][l])}</a>`),
  ...Object.entries(t.data)
    .filter(([k]) => k !== register.type)
    .map(([k, v]) => row(NAMES[k][l], NAMES[v][l])),
  t.controls.length &&
    row(w.controls, `<span class="chips">${t.controls.map((c) => `<a class="chip" href="../?q=${c}">${c}</a>`).join('')}</span>`),
]
  .filter(Boolean)
  .join('\n')}
</dl>
</section>
<section><a href="${REPOSITORY}/tree/main/templates/${t.id}">${w.history}</a></section>
</aside>
</div>
<p class="source">${ADDRESS}${place} · ${w.version} ${t.version} (${day(t.updated, l)}) · CC0</p>`;
  return page({
    l,
    up: l === 'en' ? '../' : '../../',
    at: `${t.id}/`,
    title: `${title} · ${w.site}`,
    description,
    published,
    body,
  });
}

/** What the search of the page looks through, ready to be compared. */
const entryOf = (t, topics) => {
  const both = (pick) => plain(LANGUAGES.map(pick).join('\n'));
  return {
    id: t.id,
    controls: t.controls.map((c) => c.toLowerCase()),
    title: both((l) => t.texts[l].title),
    keywords: both((l) => t.keywords[l].join('\n')),
    kind: both((l) => [NAMES[t.register][l], topics[t.topic][l], ...Object.values(t.data).map((v) => NAMES[v][l])].join('\n')),
    description: both((l) => t.texts[l].description),
    text: both((l) => Object.values(t.texts[l].data).join('\n')),
  };
};

/** Writes the site into the folder that is published. */
export function buildSite(dist, catalogue) {
  const write = (file, text) => {
    fs.mkdirSync(path.dirname(path.join(dist, file)), { recursive: true });
    fs.writeFileSync(path.join(dist, file), text);
  };
  for (const f of fs.readdirSync(source)) if (!f.startsWith('.')) fs.cpSync(path.join(source, f), path.join(dist, f));
  write('search.json', JSON.stringify(catalogue.templates.map((t) => entryOf(t, catalogue.topics))));
  for (const l of LANGUAGES) {
    write(`${folder(l)}index.html`, listPage(l, catalogue));
    for (const t of catalogue.templates) {
      write(`${folder(l)}${t.id}/index.html`, templatePage(t, l, catalogue));
      write(`${folder(l)}${t.id}/${t.id}.md`, documentOf(t, l));
    }
  }
}
