# Ôn Phòng — Học vui, nhớ lâu

A responsive Vietnamese Quốc phòng – An ninh quiz app with a graphite/neon-green visual theme.

## Run locally

```sh
python3 -m http.server 8000 --bind 0.0.0.0
```

Open `http://localhost:8000`.

## Quiz bank

All **1,000 multiple-choice questions and explanations** are stored in [`src/ques.md`](src/ques.md) as readable Markdown. The browser fetches and parses this file when the app loads. Each entry includes its topic, lesson, source-fact identifier, four options, correct answer and explanation.

The app offers 30-, 50- and 60-question rounds, randomized without repeating a source fact within one round when the selected pool allows it. To update the bank, edit the Markdown entries while preserving their headings and field labels; the app validates that the file parses to exactly 1,000 questions before enabling the start button.
