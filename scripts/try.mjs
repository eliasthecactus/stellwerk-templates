// Makes a record from every template and every entry of a set in a running Stellwerk, in both languages, and deletes it again:
//   STELLWERK_URL=https://localhost:8080 STELLWERK_EMAIL=… STELLWERK_PASSWORD=… node scripts/try.mjs
// Only for an instance that is there to be tried out.
import path from 'node:path';
import { LANGUAGES, readTemplates } from './templates.mjs';

const { STELLWERK_URL: base, STELLWERK_EMAIL: email, STELLWERK_PASSWORD: password } = process.env;
if (!base || !['localhost', '127.0.0.1'].includes(new URL(base).hostname)) {
  console.error('STELLWERK_URL must be an address on this computer');
  process.exit(1);
}
let cookie = '';
const call = async (method, url, body) => {
  const res = await fetch(base + url, {
    method,
    headers: {
      'x-requested-with': 'stellwerk-templates',
      cookie,
      // Only with a body: Stellwerk refuses an empty one that is announced as JSON.
      ...(body && { 'content-type': 'application/json' }),
    },
    ...(body && { body: JSON.stringify(body) }),
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`${method} ${url}: ${res.status} ${text}`);
  return { res, body: text ? JSON.parse(text) : null };
};
const { res } = await call('POST', '/api/auth/login', { email, password });
cookie = res.headers.getSetCookie().map((c) => c.split(';')[0]).join('; ');

let failed = 0;
const { templates, sets } = readTemplates(path.resolve(import.meta.dirname, '..'));
const entries = sets.flatMap((s) => s.entries.map((e) => ({ id: `${s.id} ${e.key}`, register: s.register, data: e.data, texts: e.texts })));
for (const t of [...templates, ...entries])
  for (const l of LANGUAGES) {
    try {
      const { body } = await call('POST', `/api/records/${t.register}`, {
        title: t.texts[l].title,
        data: { ...t.data, ...t.texts[l].data },
      });
      for (const [key, value] of Object.entries({ ...t.data, ...t.texts[l].data }))
        if (body.data[key] !== value) throw new Error(`${key} did not arrive as it is`);
      await call('DELETE', `/api/records/${t.register}/${body.id}`);
    } catch (e) {
      failed++;
      console.error(`${t.id} (${l}): ${e.message}`);
    }
  }
if (failed) process.exit(1);
console.log(`${templates.length} templates and ${entries.length} entries of ${sets.length} sets in ${LANGUAGES.length} languages are accepted`);
