// node scripts/check.mjs [folder of the earlier state]
import path from 'node:path';
import { readTemplates, versionProblems } from './templates.mjs';

const root = path.resolve(import.meta.dirname, '..');
const { templates, problems } = readTemplates(root);
if (process.argv[2]) problems.push(...versionProblems(readTemplates(path.resolve(process.argv[2])).templates, templates));
for (const p of problems) console.error(process.env.GITHUB_ACTIONS ? `::error::${p}` : p);
if (problems.length) process.exit(1);
console.log(`${templates.length} templates, no problems`);
