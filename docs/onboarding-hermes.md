# Onboarding «Первые шаги с Гермесом»

Approved by the site owner on 2026-12-04. Please keep it when changing the home page.

## Where it lives
- `home.js`: helpers `ls`, `charImage`, `OB_EN`; the animated tour `HomeTour` (shadow DOM, uses `/onboarding-demos.css`);
  the intro (`OB`, `obRender`, `obFinish`, `onboarding()`), and the click handler for `#gmOnboarding`.
- `home.html`: `<style id="restored-onboarding">` (styles scoped to `#gmOnboarding`) and `<dialog id="gmOnboarding">`.
- The old text tour (`tourSteps`, `showTour`) is no longer used.

## When it shows
- First visit (`S.onboarded` is false), and from «Знакомство с Гермесом» in the home footer (`data-action="onboarding"`).
- Finishing or skipping sets `S.onboarded=true` and `localStorage['greekOnboarding:guest']='done'` (shared with the trainer pages).
- Language goes to `greekTrainerLang`, hero to `selected_character` and `S.avatar`.

## Flow
Language → «Γεια σου! Добро пожаловать!» + hero → 8 steps: Главная, Экзамен · проверка навыков,
С чего начать? · тест уровня, Подготовка к экзамену, Тренировка и повторение ошибок, Глаголы, Уроки, Мой Олимп →
finale «Καλό ταξίδι!».

Two different checks, named the same everywhere:
- **Тест уровня** — `/diagnostic.html`, 30 grammar/vocabulary questions → where to start.
- **Проверка экзаменационных навыков** — `/assessment.html` («Быстрая проверка знаний»), exam-format skills.

Real buttons inside the tour: «Пройти тест уровня →» → `/diagnostic.html`; «Я только начинаю» → `#/lesson/1`;
«Пропустить» → next step. Finale: «Начать первую тренировку →» → `start('verbs','first5','quiz','home')`;
«Сначала осмотрюсь» → stays on home; «Указать дату экзамена» → date dialog.

## Deploy
`python3 deploy/deploy_onboarding.py --host … --user … --port … --path …` uploads only `home.html` and `home.js`,
refuses if the live files changed, keeps a backup in `/var/backups/greek-verbs/onboarding-*` and rolls back on failure.
If you change `home.html`/`home.js` after this, update `EXPECTED_LIVE` in that script or deploy your way.
