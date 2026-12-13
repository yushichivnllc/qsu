# Ôn Phòng — product and redesign brief

## Repository reality and scope

This is a static Vietnamese Quốc phòng–An ninh quiz app, not a 60k-line application. The tracked app consists of a small HTML shell, a compact vanilla-JavaScript controller, multiple CSS experiments, and a Markdown question bank. Current working counts: `app.js` 62 physical lines (roughly 325 whitespace-separated tokens), `index.html` 10 physical lines, all CSS about 244 physical lines, and `src/ques.md` 15,003 lines. The Markdown bank dominates the repository; line count is not implementation complexity.

## Existing user-facing capabilities (feature inventory)

1. Download and parse a Markdown bank of exactly 1,000 questions.
2. Require four options, a keyed answer, topic/lesson/source metadata, and an explanation for every question.
3. Choose 30-, 50-, or 60-question sessions.
4. Filter by topic or use the full bank.
5. Randomize by source knowledge so variants of one fact are not repeated in a session.
6. Select an answer once, reveal correct/incorrect feedback and an explanation, then continue.
7. Skip a question, track session score/progress, and display a completion summary.
8. Start another session, return to setup, and persist session totals locally.
9. Provide responsive navigation and a mobile layout.

## Functional design before visual redesign

- Keep quiz state explicit: bank → setup → active question → feedback → next question → result. Do not mix rendering with persistence or parser rules.
- Treat bank loading and local storage as fallible inputs. Show a recoverable message rather than leaving a disabled start control or throwing during result rendering.
- Build rounds from grouped source IDs in one pass; handle empty topic pools and invalid round sizes before drawing.
- Maintain answer locking, score, skipped count, and progress as invariants; avoid division by zero and duplicate submissions.
- Preserve keyboard and assistive-technology feedback: focus the first question on launch, announce feedback and result, and make focus states visible.

## Reverse failure analysis (pre-mortem)

| Failure mode | Early signal | Prevention / recovery |
| --- | --- | --- |
| The bank fails to load or Markdown drifts | Start stays unavailable; parser throws | Validate HTTP status and exact question count/shape; show an actionable retry message; keep the parser deterministic. |
| A topic has no eligible questions | A blank/zero-question session or NaN score | Check pool size before launch and keep the learner in setup with a clear notice. |
| Browser storage is malformed, blocked, or full | Result screen crashes after a completed quiz | Parse storage defensively; treat stats as optional; never prevent result display when persistence fails. |
| CSS experiments override each other | A theme change appears partially applied | Put the active theme in one final stylesheet; use scoped tokens and remove competing legacy links only after verifying layout. |
| A quiz launch hides content but does not focus the question | Keyboard users remain at the start button | Move focus to the question heading and restore focus/scroll when returning to setup. |
| The visuals reduce contrast or obscure controls | Controls look stylish but labels/states are hard to read | Keep contrast, visible focus, status text, mobile tap targets, and reduced-motion behavior as acceptance criteria. |

## Visual direction from the MARBLEX reference

- White/off-white canvas, oversized rounded black display lettering, playful green accent, hand-drawn mascot energy, and confident pill-shaped calls to action.
- Translate the spirit—not the unrelated crypto/gaming content—into the study experience: friendly subject labels, expressive oversized “ÔN PHÒNG” wordmark, lively green progress, rounded topic cards, and simple illustrated study steps.
- Keep the quiz itself calmer than the landing page: white card, black text, green active/positive states, clear red error state, ample spacing, and restrained decoration.

## Acceptance checklist

- The app loads exactly 1,000 valid questions and retains the original round/topic/feedback/result features.
- Empty topics, malformed saved stats, and storage failures do not crash or create empty results.
- Start opens the first question directly; return-to-setup and retry remain usable.
- At 360px mobile and desktop widths, no horizontal overflow; question controls remain readable and keyboard-accessible.
- Active design has one coherent set of tokens and no external font/image dependency.
