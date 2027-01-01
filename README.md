# Templates for Stellwerk

Playbooks, plans and policies to start from, in German and English. [Stellwerk](https://github.com/eliasthecactus/stellwerk) shows them under *Templates*, where you can search them and make a draft from one.

There are also sets of entries for registers: the 47 elementary threats, common weaknesses, interested parties, security objectives, exercises and more. Stellwerk adds the ones you choose to the register (from version 0.41).

**[Browse the templates](https://eliasthecactus.github.io/stellwerk-templates/)**: read, search, copy and print them without Stellwerk.

Every Stellwerk release brings the templates of its day along. Newer ones are fetched only when an administrator asks for them, and nothing you made from a template changes by itself.

> [!IMPORTANT]
> A template is a start, not advice. Fill in what stands in `[[double brackets]]`, take out what does not fit, and have somebody with the expertise read it before you approve it. This goes above all for legal deadlines and duties to report.

## What is in here

```text
templates/<id>/template.json   register, version, topic, controls, keywords, fixed values
templates/<id>/en.md           the text in English
templates/<id>/de.md           the text in German
sets/<id>.json                 many small entries for one register, in both languages
topics.json                    the topics to filter by
scripts/                       check, build, sign. Node alone, no packages
site/                          style and search of the site to browse the templates
```

Want to add or improve one? Read [CONTRIBUTING.md](CONTRIBUTING.md).

## How it reaches Stellwerk

A push to `main` runs the checks, puts all templates and sets into one file, signs it with Ed25519 and publishes it on GitHub Pages as `v1/catalogue.json`, next to the site to browse the templates. Stellwerk knows the public key ([public-key.pem](public-key.pem)) and refuses a file whose signature does not fit.

An installation without access to the internet can take the same file: download it, then *Templates* → *Load from a file*.

## Setting it up, once

1. Make the key on your own computer. The private key goes into the file you name, and is never shown:

   ```bash
   npm run key -- ~/somewhere/safe/stellwerk-templates.key
   ```

2. Keep that file as the backup, for example in a password manager. Without it no update can be published that existing installations accept.
3. *Settings → Environments*: create `signing`, limit it to the branch `main`, and store the key there as the secret `TEMPLATES_SIGNING_KEY`:

   ```bash
   gh secret set TEMPLATES_SIGNING_KEY --env signing < ~/somewhere/safe/stellwerk-templates.key
   ```

4. *Settings → Pages → Source*: GitHub Actions.
5. Commit `public-key.pem`, and put the same key into Stellwerk (`server/src/services/template-key.ts`).
6. *Actions → Publish → Run workflow*. From then on every push to `main` that changes a template publishes by itself.

### What the signature is good for

It shows that the file was made by the workflow of this repository. A file that was changed on the way, on GitHub Pages or after somebody passed it on, is refused. It does not help against somebody who takes over this repository completely: they could have the workflow sign. Protect the account with a passkey and the branch `main` with a rule.

### Changing the key

Installations accept only the keys they know. So Stellwerk has to know the new one first: add it there next to the old one, release, and sign with the new one when most installations have been updated. When the key got into the wrong hands, take the old one out of Stellwerk in the same release.

## Licence

[CC0 1.0](LICENSE): use the texts as you like, without naming anybody.
