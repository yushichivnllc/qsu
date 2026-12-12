# Ôn Phòng — Học vui, nhớ lâu

A responsive Vietnamese Quốc phòng – An ninh quiz app with playful blue-and-white visual design inspired by the supplied reference.

## Run locally

```sh
python3 -m http.server 8000 --bind 0.0.0.0
```

Open `http://localhost:8000`.

## Quiz bank

The app includes **1,000 generated multiple-choice prompts** from 100 source facts (10 retrieval phrasings per fact) based on the supplied course outline. Each question has four options, immediate feedback and a short explanation. Questions are randomized into 10-question rounds; topic filters, score summaries and locally stored session totals are supported. All progress stays in the user's browser.

Source-fact count can be checked in `app.js`: the 100 pipe-delimited records in `raw` are expanded into 1,000 prompt instances.
