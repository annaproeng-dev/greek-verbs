# ΚΛΙΚ B1 vocabulary lessons — 3 December 2026

The published home now has nine separate B1 vocabulary lessons. These are reviewed selections from the two vocabulary sections in each textbook unit, with original Russian/English translations and original unit examples. They are **not an exhaustive transcription of every word, text or exercise in the book**. The previously published A2 demonstration lessons remain separate.

Source: ΚΛΙΚ στα ελληνικά, επίπεδο B1, 2014, supplied `B1_Book.pdf` (385 PDF pages). Printed page N is PDF page N+1. The source PDF is not published.

| Unit | Topic | Printed vocabulary pages reviewed for this selection | Cards |
|---|---|---|---|
| 1 | Character, appearance, family | 24, 25, 39, 40 | 51 |
| 2 | Housing | 60, 61, 77, 78 | 57 |
| 3 | Leisure and arts | 100, 101, 118, 119 | 52 |
| 4 | Relationships and feelings | 142, 143, 157, 158 | 54 |
| 5 | Holidays and travel | 178, 179, 199, 200 | 49 |
| 6 | Shopping and clothing | 220, 221, 237, 238 | 49 |
| 7 | Food and health | 262, 263, 282, 283 | 51 |
| 8 | Education and work | 304, 305, 319, 320 | 52 |
| 9 | Weather and environment | 340, 341, 354, 355 | 52 |

Total: 467 entries, including words, verb lemmas and expressions. Repeated vocabulary across chapters is intentional; a learner saves the same Greek form to the personal dictionary only once. Each item records its printed source page. Inflected words are normalised to learning dictionary forms; definitions and crosswords supply some of the source lemmas.

## Implementation

- Canonical content: `scripts/content/klik-b1-lessons.json`.
- Browser data: `b1-lessons.js`, rebuilt by `python3 scripts/build_b1_lessons.py`.
- B1 lesson routes have stable ids `b1-1` through `b1-9`; direct links restore B1. A2 lesson ids are unchanged.
- Cards and the personal dictionary use the existing home storage. Lesson practice stores a stable snapshot of up to ten entries, supports reload, and advances through the entire lesson over successive sessions. Individual verb-list practice is translation practice, not newly authored conjugation paradigms.
- Vocabulary speech uses the browser's Greek speech synthesis; this is not a recorded textbook soundtrack.
- User narrowed scope to lessons after confirming the 79 B1 verb additions have no connected illustrations. No new verb pictures, standalone B1 verb cards, grammar content or assessment changes are part of this release.
- Existing live changes made in other chats were integrated before publishing; the original grammar content was preserved.

## Validation and release

`tests/b1_lessons.test.cjs` checks reviewed-source parity, nine chapters, entry ids, translations and source pages. `tests/b1_lessons_browser.cjs` checks all nine lesson routes, filtered vocabulary, cards, speech requests, personal dictionary persistence, practice scoring/reload/rotation, Greek input, A2/B1 isolation and mobile width.

`deploy/deploy_b1_lessons.py` publishes only `home.html`, `home.js` and `b1-lessons.js`. It checks the current live hashes, adds the data script to the existing public allowlist, backs up the replaced files and rolls back on installation failure. Other app files and route mappings are preserved.
