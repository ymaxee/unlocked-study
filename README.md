# Unlocked Study

A free, no-paywall study app for AP Environmental Science, AP U.S. Government, AP Biology and AP Statistics. Notes, flashcards (spaced repetition), quizzes, practice tests and free-response practice. Everything runs in the browser and saves to local storage. No accounts, no server, no limits.

## Run it

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8765
```

then visit http://localhost:8765.

## What's inside

- 31 units following the College Board unit outlines (APES 9, AP Gov 5, AP Bio 8, AP Stats 9)
- About 1,700 flashcards, 376 quiz questions and 32 free-response prompts
- Collapsible notes with highlighted key terms, a "test myself" mode, and an editor with live preview
- Draft flashcards from the bold terms in any note
- Three flashcard modes: **Learn** (rounds of multiple choice, then typing, until every card is mastered), **Flip through** (no grading) and **Know / still learning**
- Search across all notes and cards, light and dark themes, JSON backup and restore
- Add your own courses and units

## Layout

```
index.html      app shell
css/style.css   styles
js/app.js       app logic (router, study, quiz, editors)
js/md.js        small markdown renderer for notes
js/core.js      content registry
data/           courses.js plus one file per unit: <course>-<n>.js
```

Each unit file calls `KC.unit(course, n, { notes, cards, quiz, frq })`. Edit those files, or edit notes, cards and questions inside the app (changes are stored in your browser).

## Notes on content

Unit notes were written from the College Board course outlines and cross-checked against topic coverage on public student notes. Check anything exam-critical against your teacher's materials.
