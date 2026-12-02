# B1 Textbook Vocabulary and Practice

Status: waiting for the user to provide the B1 textbook. No textbook content has been copied or analysed yet.

Branch: `codex/b1-textbook-vocabulary`

## Goal

Create a separate B1 learning path based on vocabulary and expressions extracted from the supplied textbook.

## Planned workflow

1. Review the B1 textbook chapter by chapter.
2. Extract new vocabulary, collocations, phrases, examples, and topic context.
3. Separate genuinely B1 material from A2 revision.
4. Detect duplicates across the verb trainer and future A2 word bank.
5. Validate accents, usage, translations, and example sentences.
6. Build thematic B1 pages and progressively harder practice.
7. Preserve Russian and English localisation.

## Guardrail

Keep B1 content isolated from A2 until the level boundaries and progression rules are approved.

## Decision, 24 November 2026

Keep `αισθάνομαι`, `λατρεύω`, `ανυπομονώ`, `πνίγομαι`, and `ανησυχώ` out of the A2 dictionary expansion. Reserve them for the separate B1 path. This is the user's course boundary, not a universal CEFR classification.

## Exam sample audit, 25 November 2026

Research list: [missing B1 verbs](../learning/b1-missing-verbs-2026-11-25.md).

73 missing lemmas are attested in the text of the two official KEG B1 sample sets. `μειώνω` is directly attested in the second oral sample. Also reserve the user-requested `ξοδεύω` (not found in the extracted sample text). These are candidates for the B1 path, not additions to the live A2 dictionary. The prior five deferred verbs remain reserved. The audit is not an exhaustive B1 vocabulary list.

## Local vocabulary and agreed next steps, 25 November 2026

- Added a separate expandable B1 list to the Verbs page: 79 entries (73 attested sample verbs, ξοδεύω, and the five previously deferred verbs). Source: `scripts/content/b1-verb-list.json`; browser list: `b1-vocabulary.js`.
- These entries have vocabulary metadata only; they are not conjugation records and do not enter any A2 practice pool. Not deployed.
- A2 keeps its current 196 entries and three tenses: present, past, simple future.
- Future B1 dictionary should also include the A2 verbs for revision, displayed in four tenses. Reuse lexical identities rather than duplicate progress records. Planned fourth tense: παρατατικός (imperfect); this is an implementation assumption for the next stage, not a claim that B1 contains only four tenses.
- B1 practice should reuse the A2 exercise types with the B1 vocabulary pool and fourth tense.
- Add a separate B1 quick exam check later, using the reviewed official samples for format and original tasks for practice. Full exam preparation will be added after the user supplies the materials.

## Revised scope: shared A2/B1 additions, 25 November 2026

The user explicitly superseded the earlier exclusion of the five deferred verbs: all 79 new entries now belong in both dictionaries. A2 displays present/past/simple future; B1 displays those three plus imperfect. `scripts/content/b1-verb-list.json` stores the shared dictionary forms. The A2 additional/all dictionary filters include the 79 entries (275 total, 112 core + 163 additional). The B1 navigation now renders its actual four-column vocabulary table rather than a placeholder. The original 196 A2 practice entries remain intact; the 79 dictionary-only entries are not connected to exercises yet, as requested. Full six-person paradigms, B1 practice, revision copies of the original A2 verbs, and exam check remain the next stage. Nothing deployed.

For συμφέρω and περιέχω the past dictionary form is imperfect; the common future is not presented as a distinct perfective stem. Keep these lexical exceptions visible when authoring exercises.

## B1 list completed, 25 November 2026

B1 now includes all 275 dictionary entries: the original 196 A2 verbs plus the shared 79 additions. `scripts/content/a2-imperfect-dictionary.json` contains the explicit imperfect dictionary forms for the 196 original entries, including impersonal third-person weather forms. A2 continues to display only its three tenses. Removed the user-rejected future-practice notice from the page. Local only.

## Shared filters, 25 November 2026

Both dictionary views have learning set, conjugation/irregular/special-past, search, and translation filters. The learning sets now separate 112 core, 84 additional, and 79 B1 additions, with all 275 available together. B1 additions are no longer merged into the additional set. The B1 table retains four tense columns; A2 retains three. Combined B1 set + irregular + translation filters checked in the browser. Local only.
