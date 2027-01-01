// The catalogue travels as text inside a sealed file: { format, key, signature, catalogue }. The signature covers the
// text as it stands there, so nobody has to agree on how JSON is written.
import crypto from 'node:crypto';

/** Names a key by what it is: the first 16 digits of the SHA-256 of the public key. */
export const keyId = (publicKey) =>
  crypto.createHash('sha256').update(publicKey.export({ type: 'spki', format: 'der' })).digest('hex').slice(0, 16);

export function seal(text, privatePem) {
  const key = crypto.createPrivateKey(privatePem);
  if (key.asymmetricKeyType !== 'ed25519') throw new Error('The signing key must be an Ed25519 key');
  return {
    format: 1,
    key: keyId(crypto.createPublicKey(key)),
    signature: crypto.sign(null, Buffer.from(text, 'utf8'), key).toString('base64'),
    catalogue: text,
  };
}

export function isSealedBy(sealed, publicPem) {
  const key = crypto.createPublicKey(publicPem);
  return (
    sealed.key === keyId(key) &&
    crypto.verify(null, Buffer.from(sealed.catalogue, 'utf8'), key, Buffer.from(sealed.signature, 'base64'))
  );
}
