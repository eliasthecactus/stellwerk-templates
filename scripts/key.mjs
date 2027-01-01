// Makes the signing key, once. Run it on your own computer:
//   npm run key -- ~/somewhere/safe/stellwerk-templates.key
// It writes the private key to that file (readable by you alone) and the public key to public-key.pem. The private key
// is never printed. Store it as the secret TEMPLATES_SIGNING_KEY and keep the file as the backup.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { keyId } from './seal.mjs';

const root = path.resolve(import.meta.dirname, '..');
const target = process.argv[2] && path.resolve(process.argv[2]);
const pub = path.join(root, 'public-key.pem');
const stop = (m) => {
  console.error(m);
  process.exit(1);
};
if (!target) stop('Say where to keep the private key: npm run key -- ~/somewhere/safe/stellwerk-templates.key');
if (!path.relative(root, target).startsWith('..')) stop('Keep the private key outside this folder');
if (fs.existsSync(pub)) stop('public-key.pem exists already. Installations know that key: read "Changing the key" in the README');
if (fs.existsSync(target)) stop(`${target} exists already`);
const { publicKey, privateKey } = crypto.generateKeyPairSync('ed25519');
fs.writeFileSync(target, privateKey.export({ type: 'pkcs8', format: 'pem' }), { mode: 0o600, flag: 'wx' });
fs.writeFileSync(pub, publicKey.export({ type: 'spki', format: 'pem' }));
console.log(`Private key: ${target}\nPublic key:  ${pub} (${keyId(publicKey)})`);
