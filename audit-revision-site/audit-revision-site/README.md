# Revise · Auditing (ACCN10009)

A static revision site: no build step, no server, no accounts. Progress (flashcard marks, scores, drafts, the Pomodoro timer) is saved in each visitor's own browser.

## Put it live on GitHub Pages
**Option 1: same repo as the M&A site.** Upload this whole folder into your `ma` repository next to `ma-revision-site/` (keep the folder name, e.g. `audit-revision-site/`). It will be live at
`https://lmstudies.github.io/ma/audit-revision-site/`.

**Option 2: its own repo.** Create a new public repository, upload everything in this folder (keep `index.html`, `css/`, `js/`), then go to **Settings → Pages → Deploy from a branch → main / (root) → Save**. After a minute or two it is live at `https://<username>.github.io/<repo-name>/`.

## What's inside
- **Section A (case study, 40):** the 13 question types with answer formats and model answers; control bank (6 systems: deficiency → consequence → control → test); substantive procedures bank (12 balances with assertions); completion and reporting decision tables; flashcards, active recall, rearrange (with hard-mode blanks), quiz; practice generators (deficiency spotter, audit risk scenarios, report-impact calculator that marks itself, subsequent-events sorter).
- **Section B (MCQs, 30):** about 100 MCQs (30 from Dec 2021 and the mock, the rest new), filter by topic and source, a timed 15-question exam mode with topic breakdown, fact sheet, traps, flashcards.
- **Section C (essay, 30):** 9 essay plans with model intros and conclusions, question bank, timed essay (set your own plan/write minutes), paragraph drill, intro/conclusion drill, flashcards, active recall, rearrange.
- **Past papers:** answer guides for the Dec 2021 paper and the mock (the papers themselves are not included; use your copies from Learn).
- **Pomodoro** timer top right on every page.

## Editing content
- `js/data-a.js`: Section A (question types, control bank, substantive bank, risks, report issues, events, flashcards, recall, rearrange, quiz, paper guides).
- `js/data-b.js`: Section B (MCQ bank, fact sheet, traps, flashcards).
- `js/data-c.js`: Section C (essay plans, questions, paragraph drills, flashcards).

Set the exam date on the Home page (saved in your browser) or in `SITE.examDate` in `js/data-a.js`.
