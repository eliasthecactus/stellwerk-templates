// Writes dist/templates.json (the catalogue as it is), the site to browse and, with the signing key in
// TEMPLATES_SIGNING_KEY, dist/v1/catalogue.json (sealed, what Stellwerk reads).
import fs from 'node:fs';
import path from 'node:path';
import { FORMAT, readTemplates } from './templates.mjs';
import { isSealedBy, seal } from './seal.mjs';
import { buildSite } from './site.mjs';

const root = path.resolve(import.meta.dirname, '..');
const { topics, templates, sets, problems } = readTemplates(root);
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
const published = process.env.PUBLISHED || new Date().toISOString();
const catalogue = { format: FORMAT, published, topics, templates, sets };
const dist = path.join(root, 'dist');
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(path.join(dist, 'v1'), { recursive: true });
fs.writeFileSync(path.join(dist, 'templates.json'), JSON.stringify(catalogue, null, 2) + '\n');
buildSite(dist, catalogue);
console.log(`${templates.length} templates and ${sets.length} sets of ${published}`);

const key = process.env.TEMPLATES_SIGNING_KEY;
if (!key) {
  console.log('Not signed: TEMPLATES_SIGNING_KEY is not set');
  process.exit(process.argv.includes('--signed') ? 1 : 0);
}
const sealed = seal(JSON.stringify(catalogue), key);
// The public key in the repository is the one Stellwerk knows. Another secret would publish a file nobody can read.
if (!isSealedBy(sealed, fs.readFileSync(path.join(root, 'public-key.pem'), 'utf8'))) {
  console.error('The signing key does not belong to public-key.pem');
  process.exit(1);
}
fs.writeFileSync(path.join(dist, 'v1', 'catalogue.json'), JSON.stringify(sealed));
console.log(`Signed with the key ${sealed.key}`);
