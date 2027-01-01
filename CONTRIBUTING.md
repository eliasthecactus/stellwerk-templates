# Contributing a template

Thank you. A good template is short, says who does what, and can be used at three in the morning.

## Adding one

1. Make a folder `templates/<id>` with small letters, digits and hyphens: `playbook-…`, `plan-…` or `policy-…`. The id never changes: Stellwerk finds the newer version of a template by it.
2. Write `template.json`:

   ```json
   {
     "register": "bc_plans",
     "version": 1,
     "updated": "2027-01-31",
     "topic": "incidents",
     "controls": ["A.5.24", "A.5.26"],
     "keywords": { "en": ["words people search for"], "de": ["Wörter, nach denen gesucht wird"] },
     "data": { "kind": "playbook", "exercise_frequency": "yearly" }
   }
   ```

   | Register | Fields in the text | Fixed values (`data`) |
   | --- | --- | --- |
   | `bc_plans` | `scope`, `activation` (both without formatting), `roles`, `steps` | `kind`: bcp, drp, crisis, playbook, backup; `strategy`; `exercise_frequency` |
   | `policies` | `summary` (without formatting), `content` | `doc_type`: policy, standard, procedure, guideline |

3. Write `en.md` and `de.md`: the title after `#`, a description for the library, then each field after `## <field>`.
4. Run `npm run check` and `npm test`.
5. To see the page your template gets, build the site and open `http://localhost:8000`:

   ```bash
   npm run build && python3 -m http.server -d dist
   ```

## Changing one

Raise `version` by one, set `updated`, and say in `changes` (both languages) what is different. People decide by that sentence whether they want the new version. Keywords, topic, controls and the description can change without a new version.

## Writing

- **Own words.** No text from a standard, a book or another template collection. Everything here is published under CC0.
- **Both languages say the same**, with the same number of steps and placeholders. The check counts them.
- **German as in Switzerland**: ss, no dashes, straight quotation marks.
- **Steps are numbered through** to the end, also across headings, so that people can say "we are at step 7".
- **Placeholders** in double brackets say what belongs there: `[[name, phone]]`. A document cannot be submitted for review while one is left. `{{org}}` becomes the name of the organisation.
- **Formatting**: `###` headings, lists of one level, bold, italics and https links. No tables, images or HTML.
- **Laws and deadlines**: name the article, and say in the pull request where you looked it up and when.
