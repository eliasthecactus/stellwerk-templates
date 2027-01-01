# Encryption and keys

Where encryption is required, which methods are allowed and how keys and certificates are created, kept and replaced.

## summary

{{org}} encrypts information on its way and where it is stored, uses only proven methods, and knows who has which key.

## content

### Scope

All systems, devices, connections and services that store or transmit information of {{org}}.

### Where

1. Laptops, mobile devices, removable media and backups are fully encrypted.
2. Every connection over networks we do not control is encrypted. Inside our own network this applies to sign-ins and confidential data.
3. Confidential data in databases and cloud services is encrypted. For strictly confidential data we hold the keys ourselves.

### How

4. Allowed are: AES with at least 128 bits, TLS 1.2 or newer, SHA-256 or stronger, RSA from 3072 bits, elliptic curves from 256 bits.
5. Not allowed any more are: DES, 3DES, RC4, MD5, SHA-1, SSL, and TLS before 1.2. Home-made methods are never allowed.
6. The list is reviewed once a year. For data that has to stay secret for more than ten years, the move to post-quantum methods is planned.

### Keys

7. Keys are created with a good random source and used for one purpose only. Test and production have different keys.
8. They are kept in [[key store]], never in code, in mails or next to the encrypted data.
9. Access to them is limited to few people and logged. Keys that open everything need two people.
10. A sealed copy of keys without which data would be lost is kept at another place: [[place]].
11. Keys are replaced at the end of their time, when somebody who knew them leaves, and at once if they may have been disclosed.

### Certificates

12. Every certificate is in a register with owner and expiry date. Renewal is automatic where possible, with a warning 30 days ahead.

### Responsibilities

- **IT** sets up the encryption and manages keys and certificates.
- **The information security officer** checks once a year that this policy is followed.
