// The site people browse without Stellwerk: a list with a search and a page per template, in both languages. Plain
// files without anything from elsewhere, next to the catalogue that Stellwerk fetches.
import fs from 'node:fs';
import path from 'node:path';
import { escape, markdown, plainText } from './markdown.mjs';
import { LANGUAGES, REGISTERS, SET_REGISTERS } from './templates.mjs';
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

/** The same for the registers of the sets. The same key can mean something else in each of them. */
export const SET_NAMES = {
  threats: {
    name: { en: 'Threats and weaknesses', de: 'Bedrohungen und Schwachstellen' },
    description: { en: 'Description', de: 'Beschreibung' },
    affects_c: { en: 'Confidentiality', de: 'Vertraulichkeit' },
    affects_i: { en: 'Integrity', de: 'Integrität' },
    affects_a: { en: 'Availability', de: 'Verfügbarkeit' },
    typical_controls: { en: 'Controls', de: 'Controls' },
  },
  interested_parties: {
    name: { en: 'Interested parties', de: 'Interessierte Parteien' },
    needs: { en: 'Needs and expectations', de: 'Bedürfnisse und Erwartungen' },
    how_addressed: { en: 'How the ISMS answers', de: 'Antwort des ISMS' },
  },
  context_issues: {
    name: { en: 'Internal and external issues', de: 'Interne und externe Themen' },
    internal: { en: 'Internal', de: 'Intern' },
    external: { en: 'External', de: 'Extern' },
    description: { en: 'Description', de: 'Beschreibung' },
    effect: { en: 'Effect on the ISMS', de: 'Wirkung auf das ISMS' },
    response: { en: 'What the ISMS does about it', de: 'Was das ISMS dagegen tut' },
  },
  objectives: {
    name: { en: 'Security objectives', de: 'Sicherheitsziele' },
    description: { en: 'Objective', de: 'Ziel' },
    measure: { en: 'Measured by', de: 'Messgrösse' },
    target: { en: 'Target value', de: 'Zielwert' },
    resources: { en: 'What it needs', de: 'Was es braucht' },
  },
  trainings: {
    name: { en: 'Trainings', de: 'Schulungen' },
    description: { en: 'Content', de: 'Inhalt' },
    audience_note: { en: 'Who must take it', de: 'Für wen' },
    once: { en: 'Once', de: 'Einmalig' },
    yearly: { en: 'Every year', de: 'Jährlich' },
    two_years: { en: 'Every two years', de: 'Alle zwei Jahre' },
    mandatory: { en: 'Mandatory', de: 'Obligatorisch' },
  },
  bc_exercises: {
    name: { en: 'Continuity exercises', de: 'Kontinuitätsübungen' },
    scenario: { en: 'Scenario', de: 'Szenario' },
    objectives: { en: 'Objectives', de: 'Ziele' },
    participants: { en: 'Participants', de: 'Teilnehmende' },
  },
  audit_programme: {
    name: { en: 'Audit programme', de: 'Auditprogramm' },
    description: { en: 'Area and scope', de: 'Bereich und Umfang' },
    reason: { en: 'Why this frequency', de: 'Grund für die Häufigkeit' },
    criteria: { en: 'Criteria', de: 'Kriterien' },
    yearly: { en: 'Every year', de: 'Jährlich' },
    two_years: { en: 'Every two years', de: 'Alle zwei Jahre' },
    three_years: { en: 'Every three years', de: 'Alle drei Jahre' },
    on_demand: { en: 'On demand', de: 'Bei Bedarf' },
  },
  processing_activities: {
    name: { en: 'Processing activities', de: 'Bearbeitungstätigkeiten' },
    purpose: { en: 'Purpose', de: 'Zweck' },
    data_subjects: { en: 'Data subjects', de: 'Betroffene Personen' },
    data_categories: { en: 'Categories of personal data', de: 'Kategorien von Personendaten' },
    recipients: { en: 'Recipients', de: 'Empfänger' },
    retention: { en: 'Retention', de: 'Aufbewahrung' },
    security_measures: { en: 'Security measures', de: 'Sicherheitsmassnahmen' },
    sensitive: { en: 'Sensitive personal data', de: 'Besonders schützenswerte Personendaten' },
  },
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
    setInStellwerk: (title) =>
      `In <a href="${STELLWERK}">Stellwerk</a> 0.41 or later, open <em>Templates</em>, search for "${title}" and choose which entries to add to the register.`,
    entries: 'entries',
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
    setInStellwerk: (title) =>
      `Öffnen Sie in <a href="${STELLWERK}">Stellwerk</a> ab Version 0.41 die Seite <em>Vorlagen</em>, suchen Sie nach "${title}" und wählen Sie, welche Einträge ins Register kommen.`,
    entries: 'Einträge',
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
const registerOf = (t, l) => (t.entries ? SET_NAMES[t.register].name : NAMES[t.register])[l];
const kindOf = (t, l) =>
  t.entries ? `${registerOf(t, l)} · ${t.entries.length} ${WORDS[l].entries}` : NAMES[t.data[REGISTERS[t.register].type]][l];
const textOf = (t, l, key) => t.texts[l].data[key].replaceAll('{{org}}', WORDS[l].org);
const fieldsOf = (t, l) => Object.keys(REGISTERS[t.register].texts).filter((k) => t.texts[l].data[k]);

/** What an entry of a set says besides its texts: a code, what applies to it, how often, how long. */
function factsOf(s, e, l) {
  const names = SET_NAMES[s.register];
  return Object.entries(e.data).flatMap(([k, v]) => {
    if (k === 'typical_controls' || k === 'criteria') return [`${names[k][l]}: ${v}`];
    if (k === 'code') return [v];
    if (k === 'duration_minutes') return [`${v} min`];
    if (v === true) return names[k] ? [names[k][l]] : [];
    return names[v] ? [names[v][l]] : [];
  });
}
const entryTexts = (s, e, l) =>
  SET_REGISTERS[s.register].texts.filter((k) => e.texts[l].data[k]).map((k) => [SET_NAMES[s.register][k][l], e.texts[l].data[k]]);

/** The template as one document, for everybody who works with it elsewhere. */
export const documentOf = (t, l) =>
  t.entries
    ? [
        `# ${t.texts[l].title}`,
        ...t.entries.map((e) => {
          const facts = factsOf(t, e, l).join(', ');
          const lines = entryTexts(t, e, l).map(([name, text]) => `- **${name}:** ${text}`);
          return `## ${e.texts[l].title}\n\n${[...(facts ? [`${facts}\n`] : []), ...lines].join('\n')}`;
        }),
      ].join('\n\n') + '\n'
    : [`# ${t.texts[l].title}`, ...fieldsOf(t, l).map((k) => `## ${NAMES[k][l]}\n\n${textOf(t, l, k)}`)].join('\n\n') + '\n';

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

function listPage(l, { topics, templates: documents, sets, published }) {
  const w = WORDS[l];
  const up = l === 'en' ? '' : '../';
  const templates = [...documents, ...sets];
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
${choice('register', used('register').map((r) => [r, registerOf(templates.find((t) => t.register === r), l)]))}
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
  const article = t.entries
    ? t.entries
        .map((e) => {
          const texts = entryTexts(t, e, l);
          const facts = factsOf(t, e, l);
          // One text needs no name. Several do.
          const said = texts.map(([name, text]) => (texts.length > 1 ? `<strong>${name}:</strong> ` : '') + escape(text));
          return `<section class="entry"><h2>${escape(e.texts[l].title)}</h2>${facts.length ? `\n<p class="facts">${escape(facts.join(' · '))}</p>` : ''}\n<p>${said.join('<br>')}</p></section>`;
        })
        .join('\n')
    : fieldsOf(t, l)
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
<p>${(t.entries ? w.setInStellwerk : w.inStellwerk)(escape(title))}</p>
<p>${w.without}</p>${t.entries ? '' : `\n<p>${w.fill}</p>`}
</section>
<section>
<h2>${w.details}</h2>
<dl>
${[
  row(w.version, `${t.version} (${day(t.updated, l)})`),
  t.changes && row(w.changed, escape(t.changes[l])),
  row(w.topic, `<a href="../?topic=${t.topic}">${escape(topics[t.topic][l])}</a>`),
  ...Object.entries(t.data ?? {})
    .filter(([k]) => k !== register.type)
    .map(([k, v]) => row(NAMES[k][l], NAMES[v][l])),
  t.controls?.length &&
    row(w.controls, `<span class="chips">${t.controls.map((c) => `<a class="chip" href="../?q=${c}">${c}</a>`).join('')}</span>`),
]
  .filter(Boolean)
  .join('\n')}
</dl>
</section>
<section><a href="${REPOSITORY}/${t.entries ? `blob/main/sets/${t.id}.json` : `tree/main/templates/${t.id}`}">${w.history}</a></section>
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
    controls: (t.controls ?? []).map((c) => c.toLowerCase()),
    title: both((l) => t.texts[l].title),
    keywords: both((l) => t.keywords[l].join('\n')),
    kind: both((l) => [registerOf(t, l), topics[t.topic][l], ...Object.values(t.data ?? {}).map((v) => NAMES[v][l])].join('\n')),
    description: both((l) => t.texts[l].description),
    text: both((l) =>
      (t.entries ? t.entries.map((e) => [e.key, e.texts[l].title, ...Object.values(e.texts[l].data)]).flat() : Object.values(t.texts[l].data)).join('\n'),
    ),
  };
};

/** Writes the site into the folder that is published. */
export function buildSite(dist, catalogue) {
  const write = (file, text) => {
    fs.mkdirSync(path.dirname(path.join(dist, file)), { recursive: true });
    fs.writeFileSync(path.join(dist, file), text);
  };
  for (const f of fs.readdirSync(source)) if (!f.startsWith('.')) fs.cpSync(path.join(source, f), path.join(dist, f));
  const all = [...catalogue.templates, ...catalogue.sets];
  write('search.json', JSON.stringify(all.map((t) => entryOf(t, catalogue.topics))));
  for (const l of LANGUAGES) {
    write(`${folder(l)}index.html`, listPage(l, catalogue));
    for (const t of all) {
      write(`${folder(l)}${t.id}/index.html`, templatePage(t, l, catalogue));
      write(`${folder(l)}${t.id}/${t.id}.md`, documentOf(t, l));
    }
  }
}
