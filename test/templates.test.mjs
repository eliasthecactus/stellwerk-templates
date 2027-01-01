import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { readTemplates, readText, versionProblems } from '../scripts/templates.mjs';
import { isSealedBy, seal } from '../scripts/seal.mjs';

const root = path.resolve(import.meta.dirname, '..');
const about = {
  register: 'bc_plans',
  version: 1,
  updated: '2027-01-01',
  topic: 'incidents',
  controls: ['A.5.26'],
  keywords: { en: ['x'], de: ['x'] },
  data: { kind: 'playbook' },
};
const md = (steps = '1. Do it\n2. Done') =>
  `# A title\n\nWhat it is for.\n\n## activation\n\nWhen it happens.\n\n## roles\n\n- **IT:** [[name]]\n\n## steps\n\n${steps}\n`;
/** The problems of one template made from these files. */
const problems = (change = {}, en = md(), de = en) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'templates-'));
  try {
    fs.cpSync(path.join(root, 'topics.json'), path.join(dir, 'topics.json'));
    const t = path.join(dir, 'templates', 'a-template');
    fs.mkdirSync(t, { recursive: true });
    fs.writeFileSync(path.join(t, 'template.json'), JSON.stringify({ ...about, ...change }));
    fs.writeFileSync(path.join(t, 'en.md'), en);
    fs.writeFileSync(path.join(t, 'de.md'), de);
    return readTemplates(dir).problems.map((p) => p.replace('a-template: ', ''));
  } finally {
    fs.rmSync(dir, { recursive: true });
  }
};

test('a complete template has no problems', () => {
  assert.deepEqual(problems(), []);
  assert.deepEqual(problems({}, md('### First\n\n1. a\n2. b\n\n### Then\n\n3. c\n\n- d')), []);
});

test('the fields of a text are read by their headings', () => {
  assert.deepEqual(readText('# T\n\nFor\nthis.\n\n## steps\n\n### First\n\n1. Do'), {
    title: 'T',
    description: 'For this.',
    fields: [['steps', '### First\n\n1. Do']],
  });
});

test('what Stellwerk does not know or show is refused', () => {
  const one = (found, what) => assert.ok(found.some((p) => p.includes(what)), `${what}: ${found.join(' | ') || 'nothing'}`);
  one(problems({ register: 'risks' }), 'register must be one of');
  one(problems({ data: { kind: 'runbook' } }), 'data.kind must be one of');
  one(problems({ data: {} }), 'data.kind is missing');
  one(problems({ controls: ['A.5.38'] }), 'not a control');
  one(problems({ controls: ['A.5.1', 'A.5.1'] }), 'named twice');
  one(problems({ topic: 'other' }), 'topic must be');
  one(problems({ updated: '2027-02-31x' }), 'updated must be');
  one(problems({ extra: 1 }), 'unknown "extra"');
  one(problems({ version: 2 }), 'changes.en must say');
  for (const [steps, what] of [
    ['| a | b |', 'a table'],
    ['- a\n  - b', 'a list inside a list'],
    ['<b>x</b>', 'HTML'],
    ['#### Deep', 'a heading'],
    ['1. a\n3. b', 'a gap'],
    ['Call [[', 'a [[ ]]'],
    ['{{today}}', 'a {{ }}'],
    ['See http://example.com', 'without https'],
    ['A \u2013 b', 'a dash'],
    ['Stra\u00dfe', 'a sharp s'],
  ])
    one(problems({}, md(steps)), what);
});

test('both languages say the same number of things', () => {
  const found = problems({}, md('1. a\n2. b'), md('1. a'));
  assert.deepEqual(found, ['steps: 2 numbered in en, 1 in de']);
});

test('a changed text needs a new version, a new keyword does not', () => {
  const t = (version, steps, more = {}) => ({
    id: 'a',
    version,
    register: 'bc_plans',
    data: {},
    texts: { en: { data: { steps } }, de: { data: { steps } } },
    ...more,
  });
  assert.deepEqual(versionProblems([t(1, 'x')], [t(1, 'x', { keywords: { en: ['new'] } })]), []);
  assert.equal(versionProblems([t(1, 'x')], [t(1, 'y')]).length, 1);
  assert.deepEqual(versionProblems([t(1, 'x')], [t(2, 'y')]), []);
  assert.equal(versionProblems([t(1, 'x')], []).length, 1);
});

test('a set of entries is checked as strictly as a template', () => {
  const entry = (key, more = {}) => ({
    key,
    data: { kind: 'weakness', code: key },
    texts: { en: { title: `${key} en`, data: { description: 'x' } }, de: { title: `${key} de`, data: { description: 'x' } } },
    ...more,
  });
  const set = (entries, more = {}) => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sets-'));
    try {
      fs.cpSync(path.join(root, 'topics.json'), path.join(dir, 'topics.json'));
      for (const d of ['templates', 'sets']) fs.mkdirSync(path.join(dir, d));
      const texts = { title: 'T', description: 'D' };
      const { version, updated, topic, keywords } = about;
      const file = { register: 'threats', version, updated, topic, keywords, texts: { en: texts, de: texts }, entries, ...more };
      fs.writeFileSync(path.join(dir, 'sets', 'set-test.json'), JSON.stringify(file));
      return readTemplates(dir).problems.map((p) => p.replace('set-test.json: ', ''));
    } finally {
      fs.rmSync(dir, { recursive: true });
    }
  };
  const one = (found, what) => assert.ok(found.some((p) => p.includes(what)), `${what}: ${found.join(' | ') || 'nothing'}`);
  const said = (title, description) => ({ title, data: { description } });
  assert.deepEqual(set([entry('W 1'), entry('W 2')]), []);
  one(set([]), 'entries are missing');
  one(set([entry('W 1')], { register: 'policies' }), 'register must be one of');
  one(set([entry('W 1'), entry('W 1')]), '"W 1" is there twice');
  one(set([entry('W 1', { data: { kind: 'hazard', code: 'W 1' } })]), 'data.kind has a value');
  one(set([entry('W 1', { data: { kind: 'weakness', code: 'W 1', colour: 'red' } })]), 'data.colour is not known');
  one(set([entry('W 1', { data: { kind: 'weakness', code: 'W 1', typical_controls: '9.9' } })]), '9.9 is not a control');
  one(set([entry('W 1', { data: { kind: 'weakness' } })]), 'code is missing');
  one(set([entry('W 1', { texts: { en: said('A', 'x') } })]), 'both languages');
  one(set([entry('W 1', { texts: { en: said('A', 'x'), de: { title: 'B', data: {} } } })]), 'the same fields');
  one(set([entry('W 1', { texts: { en: said('A', 'x'), de: said('B', 'Stra\u00dfe') } })]), 'a sharp s');
  one(set([entry('W 1', { texts: { en: said('A', '[[name]]'), de: said('B', '[[Name]]') } })]), 'a placeholder');
});

test('a changed entry needs a new version of its set', () => {
  const s = (version, entries) => ({ id: 's', version, register: 'threats', entries, texts: { en: {}, de: {} } });
  assert.equal(versionProblems([s(1, ['x'])], [s(1, ['x', 'y'])]).length, 1);
  assert.deepEqual(versionProblems([s(1, ['x'])], [s(2, ['x', 'y'])]), []);
});

test('every control of Annex A is named by a template', () => {
  const named = new Set(readTemplates(root).templates.flatMap((t) => t.controls));
  const all = [37, 8, 14, 34].flatMap((n, i) => Array.from({ length: n }, (_, k) => `A.${i + 5}.${k + 1}`));
  assert.deepEqual(all.filter((c) => !named.has(c)), []);
});

test('a sealed catalogue is known by its key and no longer valid when a letter changes', () => {
  const pair = () => {
    const { publicKey, privateKey } = crypto.generateKeyPairSync('ed25519');
    return [publicKey.export({ type: 'spki', format: 'pem' }), privateKey.export({ type: 'pkcs8', format: 'pem' })];
  };
  const [pub, key] = pair(),
    [other] = pair();
  const sealed = seal('{"a":"ü"}', key);
  assert.ok(isSealedBy(sealed, pub));
  assert.ok(!isSealedBy(sealed, other));
  assert.ok(!isSealedBy({ ...sealed, catalogue: '{"a":"u"}' }, pub));
});

test('the templates of this repository have no problems', () => assert.deepEqual(readTemplates(root).problems, []));
