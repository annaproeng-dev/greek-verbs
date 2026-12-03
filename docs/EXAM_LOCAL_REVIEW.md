# Exam changes, 3 December 2026

The current integrated review runs at `http://127.0.0.1:8783/#/home`.
The exam entry is `http://127.0.0.1:8783/exam.html`.
`scripts/preview_learning.py` defaults to 8768 when started separately; that is
not the active review session.
Do not open the HTML through `file://`: routing and absolute asset paths require HTTP.

- `diagnostic.html`: 30 questions, tentative grammar/vocabulary estimate, saved answers and current question. Lexical questions use situations rather than isolated translations. The estimate is not a validated CEFR score.
- `assessment.html`: independent A2/B1 short checks, optional feedback, selected-text translation, saved results. Help is marked on results.
- `exam.html?module=mock`: three authored variants per level. Reading and listening each carry 25 points. Timers and drafts survive reload. Writing and speaking are not automatically graded.
- `exam.html?module=past`: eight original A2/B1 variants for 2015–2018, 127 source pages, original audio. Notes are saved by year, skill and page. Original scanned pages are not yet automatically graded.

The requested diagnostic step inside the Hermes onboarding is deferred for the
next review, as requested. The existing onboarding flow has not been replaced.

Source books are imported by `scripts/import_exam_books.py`. Only A2 and B1 pages
are exposed. The source archives and full PDF books are not duplicated in the
repository. Audio from the exam archives is kept separate from textbook audio.
Source recordings are compressed to mono AAC for web playback without changing
their content. Original user files are untouched.

`scripts/build_training_exams.py` creates the authored variants and audio scripts.
`scripts/build_exam_recordings.py` renders Greek neural speech with Nestoras.
The generated audio scripts are temporary; only runtime assets are versioned.

Verification: `tests/exam_center.test.cjs` covers source assets, all variants,
grading, matching, return navigation, reload, drafts, separate quick checks,
immediate feedback, diagnostic continuation and mobile layout. It uses Playwright.

This checkpoint does not deploy to production. Old local prototypes and staged
deployment copies remain outside this commit; they have not been deleted.

The exam landing page now has three entry points only: free quick checks,
preparation (demo/full-access labels), and crowned Plus mock exams. The grammar
diagnostic is inside the quick-check page. Preparation contains skills and year
tabs; the home training picker links directly to the quick-check page. Access
labels are for local review; billing and source-page grading are separate work.

Integrated navigation now resolves the legacy verbs menu and its alternative
alias to `/index.html?section=flashcards`, preserving the agreed card controls
and current-verb practice/return. Internal section changes keep `/index.html`
in the URL so reload cannot fall back to the old home prototype. Legacy home
links resolve to the main shell. Learning writes are flushed before leaving
the exercise page.

“Повторить ошибки” is always visible on home, lessons, the training picker and
the exercise shell. Its page distinguishes word-training mistakes from verb
exercise mistakes, with explicit empty states. Verb repetition starts forms
practice using only verbs with recorded mistakes. Card marks “Повторить” remain
a separate user-selected list. This does not yet consolidate diagnostic and
exam mistakes into one queue. Browser regression uses isolated fixture data
to verify the verb repetition route without modifying real learning records.

The authored picture-description exercises are available in preparation →
speaking → “Наши картинки”; scanned past-year speaking pages are separate.
The proposed default interactive view plus optional original scan has not yet
been implemented for the source books.
