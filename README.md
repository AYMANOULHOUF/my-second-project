# Quiz Game

A small multiple-choice quiz built with **vanilla JavaScript** while learning DOM manipulation, state, and instant feedback. No frameworks, no build step.

**[Play the live demo →](https://aymanoulhouf.github.io/my-second-project/)**

![Quiz start screen](assets/quiz-game.png)

## Features

- **Five multiple-choice questions** rendered from a single data array
- **Three screens** — start, quiz, and results — switched without reloading the page
- **Instant feedback** — the chosen answer turns green or red, and the correct answer is revealed
- **Live progress** — question counter, running score, and a progress bar
- **Score-based result messages** — perfect score, pass, or keep practicing
- **Restart** resets all state and starts a fresh run
- Responsive layout that works on mobile and desktop

![Quiz question screen](assets/quiz-question.png)

## How it works

The questions live in a `quizQuestions` array. Each answer carries a `correct` flag, and the quiz tracks `current_questionIndex`, `score`, and an `answersDisabled` guard so a question can only be answered once. After an answer is selected, a short timeout shows the color feedback before advancing.

## Run it

Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
# then open http://localhost:8000
```

## Project structure

```
index.html   Start, quiz, and result screens
style.css    Layout, colors, and answer states
script.js    Questions, quiz state, rendering, and scoring
```

## Ideas for next steps

- Randomize question and answer order
- Add categories or difficulty levels
- Add a countdown timer
- Persist the best score in `localStorage`
- Add keyboard navigation and ARIA live announcements

## Author

**Ayman Oulhouf** — [github.com/AYMANOULHOUF](https://github.com/AYMANOULHOUF)
