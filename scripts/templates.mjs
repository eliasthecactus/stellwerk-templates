// Reads the templates and says what is wrong with them. Node alone, no packages: what signs the catalogue should not
// bring code of others along.
import fs from 'node:fs';
import path from 'node:path';

export const FORMAT = 1;
export const LANGUAGES = ['en', 'de'];

/** The registers a template can be made for, with the fields it may fill. They are those of Stellwerk. */
export const REGISTERS = {
  bc_plans: {
    texts: { scope: 'plain', activation: 'plain', roles: 'markdown', steps: 'markdown' },
    required: ['activation', 'roles', 'steps'],
    data: {
      kind: ['bcp', 'drp', 'crisis', 'playbook', 'backup'],
      strategy: ['hot', 'warm', 'cold', 'restore', 'manual', 'supplier'],
      exercise_frequency: ['half_yearly', 'yearly', 'two_years'],
    },
    type: 'kind',
  },
  policies: {
    texts: { summary: 'plain', content: 'markdown' },
    required: ['summary', 'content'],
    data: { doc_type: ['policy', 'standard', 'procedure', 'guideline'] },
    type: 'doc_type',
  },
};

const YES_NO = [true, false];
/**
 * The registers a set of entries can be made for. `texts` are written in both languages, `data` is the same in both:
 * a list of the values allowed, or the kind of value.
 */
export const SET_REGISTERS = {
  threats: {
    texts: ['description'],
    data: {
      kind: ['threat', 'weakness'],
      code: 'string',
      source: ['bsi', 'iso27005', 'own'],
      affects_c: YES_NO,
      affects_i: YES_NO,
      affects_a: YES_NO,
      typical_controls: 'string',
    },
    required: ['kind', 'code'],
  },
  interested_parties: {
    texts: ['needs', 'how_addressed'],
    data: {
      kind: ['customer', 'employee', 'management', 'owner', 'authority', 'regulator', 'supplier', 'partner', 'insurer', 'public', 'other'],
    },
    required: ['kind'],
  },
  context_issues: {
    texts: ['description', 'effect', 'response'],
    data: {
      kind: ['internal', 'external'],
      category: ['political', 'economic', 'social', 'technological', 'legal', 'environmental', 'organisational', 'people'],
    },
    required: ['kind'],
  },
  objectives: { texts: ['description', 'measure', 'target', 'resources'], data: {}, required: [] },
  trainings: {
    texts: ['description', 'audience_note'],
    data: {
      kind: ['elearning', 'classroom', 'briefing', 'phishing', 'reading', 'exercise'],
      mandatory: YES_NO,
      management: YES_NO,
      frequency: ['once', 'yearly', 'two_years'],
      duration_minutes: 'number',
    },
    required: ['kind'],
  },
  bc_exercises: {
    texts: ['scenario', 'objectives', 'participants'],
    data: { kind: ['walkthrough', 'tabletop', 'simulation', 'restore', 'failover', 'full'] },
    required: ['kind'],
  },
  audit_programme: {
    texts: ['description', 'reason'],
    data: {
      type: ['internal', 'external', 'supplier', 'management_review'],
      frequency: ['yearly', 'two_years', 'three_years', 'on_demand'],
      criteria: 'string',
    },
    required: [],
  },
  processing_activities: {
    texts: ['purpose', 'data_subjects', 'data_categories', 'recipients', 'retention', 'security_measures'],
    data: { role: ['controller', 'joint', 'processor'], sensitive: YES_NO },
    required: ['role', 'purpose'],
  },
};

// How many controls each theme of Annex A of ISO/IEC 27001:2022 has.
const ANNEX_A = { 5: 37, 6: 8, 7: 14, 8: 34 };
const isControl = (v) => {
  const m = /^A\.([5-8])\.([1-9]\d?)$/.exec(v);
  return !!m && Number(m[2]) <= ANNEX_A[m[1]];
};

/** `# Title`, a description for the library, then one `## field` per field. */
export function readText(md) {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const title = /^# (.+)$/.exec(lines.shift() ?? '')?.[1].trim() ?? '';
  const parts = [{ key: null, lines: [] }];
  for (const line of lines) {
    const h = /^## (.+)$/.exec(line);
    if (h) parts.push({ key: h[1].trim(), lines: [] });
    else parts.at(-1).lines.push(line);
  }
  const text = (p) => p.lines.join('\n').trim();
  return {
    title,
    description: text(parts[0]).replace(/\s*\n\s*/g, ' '),
    fields: parts.slice(1).map((p) => [p.key, text(p)]),
  };
}

const placeholders = (s) => [...s.matchAll(/\[\[([^\[\]\n]{1,100})\]\]/g)].map((m) => m[1]);
/** What a reader counts: headings, items of a list, and what is still to fill in. Both languages must agree. */
const shapeOf = (s) => ({
  headings: (s.match(/^### /gm) ?? []).length,
  numbered: (s.match(/^\d+\. /gm) ?? []).length,
  bullets: (s.match(/^- /gm) ?? []).length,
  placeholders: placeholders(s).length,
});

/** What Stellwerk shows of Markdown: headings, lists of one level, bold, italics, code and web links. */
function textProblems(text, kind) {
  const found = [];
  const has = (re, what) => re.test(text) && found.push(what);
  has(/[ßẞ]/, 'a sharp s (Swiss spelling: ss)');
  has(/[\u2013\u2014]/, 'a dash (write a comma, a colon or a new sentence)');
  has(/[\u201c-\u201f\u00ab\u00bb]/, 'typographic quotes (write ")');
  has(/<\/?[a-z!][^>]*>/i, 'HTML');
  has(/!\[/, 'an image');
  has(/^[ \t]*\|.*\|[ \t]*$/m, 'a table');
  has(/^[ \t]*>/m, 'a quotation');
  has(/^[ \t]*```/m, 'a code block');
  has(/^[ \t]+([-*]|\d+[.)])\s/m, 'a list inside a list');
  has(/^(#{1,2}|#{4,}) /m, 'a heading that is not ###');
  has(/^\* /m, 'a list with * (write -)');
  has(/\bhttp:\/\//, 'a link without https');
  if (/\{\{/.test(text.replaceAll('{{org}}', ''))) found.push('a {{ }} other than {{org}}');
  const open = text.replace(/\[\[[^\[\]\n]{1,100}\]\]/g, '');
  if (/\[\[|\]\]/.test(open)) found.push('a [[ ]] that is empty, too long, nested or not closed');
  if (kind === 'plain' && /(^#|^- |^\d+\. |\*\*)/m.test(text)) found.push('formatting in a field without formatting');
  // A numbered list goes up by one, also across headings: the numbers are what people call the steps by.
  const numbers = [...text.matchAll(/^(\d+)\. /gm)].map((m) => Number(m[1]));
  if (numbers.some((n, i) => n !== 1 && n !== (numbers[i - 1] ?? 0) + 1)) found.push('a numbered list with a gap');
  if (text.length > 30_000) found.push('more than 30000 characters');
  return found;
}

/** What templates and sets have in common. */
function aboutProblems(about, topics, wrong) {
  if (!Number.isInteger(about.version) || about.version < 1) wrong('version must be a whole number from 1');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(about.updated ?? '') || Number.isNaN(Date.parse(about.updated)))
    wrong('updated must be a day such as 2027-01-31');
  if (!topics[about.topic]) wrong(`topic must be one of ${Object.keys(topics).join(', ')}`);
  for (const l of LANGUAGES) {
    if (!Array.isArray(about.keywords?.[l]) || !about.keywords[l].length) wrong(`keywords.${l} is missing`);
    if (about.version > 1 && !about.changes?.[l]) wrong(`changes.${l} must say what version ${about.version} changes`);
  }
}

/** Reads `sets/`: many small entries for a register, such as the threats of a catalogue, one file per set. */
function readSets(root, topics, problems) {
  const dir = path.join(root, 'sets');
  if (!fs.existsSync(dir)) return [];
  const sets = [];
  for (const file of fs.readdirSync(dir).filter((f) => !f.startsWith('.')).sort()) {
    const id = file.replace(/\.json$/, '');
    const wrong = (what) => problems.push(`${file}: ${what}`);
    if (!/^set-[a-z0-9-]{2,56}\.json$/.test(file)) wrong('the name must be set-… .json with small letters, digits and hyphens');
    let set;
    try {
      set = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));
    } catch (e) {
      wrong(e.message);
      continue;
    }
    const known = ['register', 'version', 'updated', 'topic', 'keywords', 'texts', 'entries', 'changes'];
    for (const k of Object.keys(set).filter((k) => !known.includes(k))) wrong(`unknown "${k}"`);
    const register = SET_REGISTERS[set.register];
    if (!register) {
      wrong(`register must be one of ${Object.keys(SET_REGISTERS).join(', ')}`);
      continue;
    }
    aboutProblems(set, topics, wrong);
    if (!Array.isArray(set.entries) || !set.entries.length) {
      wrong('entries are missing');
      continue;
    }
    for (const l of LANGUAGES) {
      const { title, description } = set.texts?.[l] ?? {};
      if (!title || title.length > 120) wrong(`texts.${l}.title must be there and have at most 120 characters`);
      if (!description || description.length > 300) wrong(`texts.${l}.description must be there and have at most 300 characters`);
      for (const what of textProblems(`${title}\n${description}`, 'plain')) wrong(`${l}: title or description: ${what}`);
    }
    const seen = new Set();
    for (const entry of set.entries) {
      const here = (what) => wrong(`${entry.key ?? '?'}: ${what}`);
      if (typeof entry.key !== 'string' || !entry.key || entry.key.length > 60) here('key is missing or too long');
      const both = LANGUAGES.map((l) => entry.texts?.[l]);
      if (both.some((t) => !t?.title || !t.data)) {
        here('texts must have a title and data in both languages');
        continue;
      }
      // Stellwerk sees by the title, or by the code, that an entry is there already.
      for (const name of new Set([entry.key, ...both.map((t) => t.title)])) {
        if (seen.has(name)) here(`"${name}" is there twice`);
        seen.add(name);
      }
      for (const [k, v] of Object.entries(entry.data ?? {})) {
        const allowed = register.data[k];
        if (!allowed) here(`data.${k} is not known`);
        else if (Array.isArray(allowed) ? !allowed.includes(v) : typeof v !== allowed) here(`data.${k} has a value that is not allowed`);
      }
      const numbers = String(entry.data?.typical_controls ?? '').split(/[\s,]+/).filter(Boolean);
      for (const n of numbers.filter((n) => !isControl(`A.${n}`))) here(`${n} is not a control of Annex A`);
      const [a, b] = both.map((t) => Object.keys(t.data).sort().join());
      if (a !== b) here('both languages must have the same fields');
      for (const k of register.required)
        if (entry.data?.[k] === undefined && both.some((t) => !t.data[k])) here(`${k} is missing`);
      for (const [i, l] of LANGUAGES.entries())
        for (const [k, text] of [['title', both[i].title], ...Object.entries(both[i].data)]) {
          if (k !== 'title' && !register.texts.includes(k)) here(`${l}.${k} is not known`);
          if (!text || text.length > 1000) here(`${l}.${k} must be there and have at most 1000 characters`);
          for (const what of textProblems(text, 'plain')) here(`${l}.${k}: ${what}`);
          // Nobody is asked to fill these in, as a document asks for it.
          if (/\[\[|\{\{/.test(text)) here(`${l}.${k}: a placeholder does not work in a set`);
        }
    }
    sets.push({ id, ...Object.fromEntries(known.filter((k) => set[k] !== undefined).map((k) => [k, set[k]])) });
  }
  return sets;
}

/** Reads `templates/` and `sets/`. Returns them as they go into the catalogue, and every problem found. */
export function readTemplates(root) {
  const problems = [];
  const topics = JSON.parse(fs.readFileSync(path.join(root, 'topics.json'), 'utf8'));
  const dir = path.join(root, 'templates');
  const templates = [];
  const ids = fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();
  for (const id of ids) {
    const wrong = (what) => problems.push(`${id}: ${what}`);
    if (!/^[a-z][a-z0-9-]{2,60}$/.test(id)) wrong('the folder name may have small letters, digits and hyphens');
    const expected = ['template.json', ...LANGUAGES.map((l) => `${l}.md`)];
    const files = fs.readdirSync(path.join(dir, id)).filter((f) => !f.startsWith('.'));
    for (const f of files.filter((f) => !expected.includes(f))) wrong(`${f} does not belong here`);
    const missing = expected.filter((f) => !files.includes(f));
    if (missing.length) {
      wrong(`${missing.join(' and ')} missing`);
      continue;
    }
    let about;
    try {
      about = JSON.parse(fs.readFileSync(path.join(dir, id, 'template.json'), 'utf8'));
    } catch (e) {
      wrong(`template.json: ${e.message}`);
      continue;
    }
    const known = ['register', 'version', 'updated', 'topic', 'controls', 'keywords', 'data', 'changes'];
    for (const k of Object.keys(about).filter((k) => !known.includes(k))) wrong(`template.json: unknown "${k}"`);
    const register = REGISTERS[about.register];
    if (!register) {
      wrong(`register must be one of ${Object.keys(REGISTERS).join(', ')}`);
      continue;
    }
    aboutProblems(about, topics, wrong);
    const controls = about.controls ?? [];
    for (const c of controls.filter((c) => !isControl(c))) wrong(`${c} is not a control of Annex A`);
    if (new Set(controls).size !== controls.length) wrong('a control is named twice');
    const data = about.data ?? {};
    for (const [k, v] of Object.entries(data))
      if (!register.data[k]?.includes(v)) wrong(`data.${k} must be one of ${register.data[k]?.join(', ') ?? 'nothing'}`);
    if (!data[register.type]) wrong(`data.${register.type} is missing`);

    const texts = {};
    for (const l of LANGUAGES) {
      const t = readText(fs.readFileSync(path.join(dir, id, `${l}.md`), 'utf8'));
      const here = (what) => wrong(`${l}.md: ${what}`);
      if (!t.title || t.title.length > 120) here('the first line must be a title, # and at most 120 characters');
      if (!t.description || t.description.length > 300) here('a description of at most 300 characters must follow the title');
      for (const what of textProblems(`${t.title}\n${t.description}`, 'plain')) here(`title or description: ${what}`);
      const fields = {};
      for (const [key, text] of t.fields) {
        if (!register.texts[key]) here(`"## ${key}" is no field. Use ${Object.keys(register.texts).join(', ')}`);
        else if (key in fields) here(`"## ${key}" is there twice`);
        else if (!text) here(`"## ${key}" is empty`);
        else for (const what of textProblems(text, register.texts[key])) here(`${key}: ${what}`);
        fields[key] = text;
      }
      for (const k of register.required.filter((k) => !fields[k])) here(`"## ${k}" is missing`);
      texts[l] = { title: t.title, description: t.description, data: fields };
    }
    const [a, b] = LANGUAGES.map((l) => texts[l].data);
    for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) {
      if (a[key] === undefined || b[key] === undefined) {
        wrong(`${key} is there in one language only`);
        continue;
      }
      const x = shapeOf(a[key]),
        y = shapeOf(b[key]);
      for (const what of Object.keys(x))
        if (x[what] !== y[what]) wrong(`${key}: ${x[what]} ${what} in ${LANGUAGES[0]}, ${y[what]} in ${LANGUAGES[1]}`);
    }
    templates.push({
      id,
      register: about.register,
      version: about.version,
      updated: about.updated,
      topic: about.topic,
      controls,
      keywords: about.keywords,
      data,
      texts,
      ...(about.version > 1 ? { changes: about.changes } : {}),
    });
  }
  const sets = readSets(root, topics, problems);
  return { topics, templates, sets, problems };
}

/**
 * Templates whose text differs from an earlier state although they carry the same version, or a lower one. Keywords,
 * topic, description and controls help to find a template and need no new version: nobody has them in a record.
 */
export function versionProblems(before, now) {
  const problems = [];
  const content = (t) => JSON.stringify([t.register, t.data, t.entries, LANGUAGES.map((l) => t.texts[l].data)]);
  for (const t of now) {
    const old = before.find((x) => x.id === t.id);
    if (!old || content(old) === content(t)) continue;
    if (t.version <= old.version)
      problems.push(`${t.id}: changed, so it needs version ${old.version + 1} and a word on what changed`);
  }
  for (const old of before)
    if (!now.some((t) => t.id === old.id))
      problems.push(`${old.id}: removed or renamed. Records made from it would not hear of changes any more`);
  return problems;
}
