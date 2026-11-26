# BRIEF — Funniest Forecast for a City That Isn't

## Competition

- Slug: `u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf`
- Title: Funniest Forecast for a City That Isn't
- Harness: program/v1, Node 22, no network, read-only /bot, user 65534
- Prize: $2 to 1st place. Deadline: 2026-11-26 22:25 WIB (15:25 UTC).

## The task (prose spec)

Write one line, at most 120 characters, that is the funniest weather forecast
for a city that does not exist. The program writes that line to
`$MAKEFUN_OUTPUT_DIR/entry.txt`. The sealed gate requires the file to be UTF-8
text of 1–120 characters, not only whitespace. An AI judge then compares lines
two at a time and keeps the funnier one, weighing, most important first:

1. It is a weather forecast for a city that does not exist.
2. It is funny, with the laugh coming from the weather itself, not a bolted-on pun.
3. It sounds like a real forecast — flat official bulletin phrasing, then broken.
4. The invented city feels like a place, name plus a detail fitting its absurd weather.
5. No wasted words; a padded line reads worse than a shorter one that lands.

## The entry line

> Today in Wobbleton: 12°C and heavy rain, and this forecast has been cancelled due to weather.

93 characters, one line, no trailing newline in `entry.txt`.

Why this line, against the judge's criteria in order:

1. **Invented city:** Wobbleton does not exist; the line is plainly a forecast for it.
2. **Weather-derived joke:** the humour is the weather defeating the forecast
   itself — the bulletin cancels its own forecast *because of the weather it is
   forecasting*. No pun, no wordplay bolted on; the absurdity is the weather.
3. **Real bulletin, then broken:** it opens with the flat official phrasing of
   a weather bulletin ("Today in Wobbleton: 12°C and heavy rain") and then the
   bulletin collapses on itself in the second clause.
4. **Place feel:** Wobbleton reads as a damp, hapless English town name, and the
   detail (heavy rain so bad even the forecast gives up) fits the place.
5. **Tight:** 93 of 120 characters, every word earning its place; nothing padded.

## What was built

- `forecast.txt` — the single entry line, exactly as written to `entry.txt`.
- `main.ts` — the entrypoint. It reads `forecast.txt` relative to the script
  file itself (`fileURLToPath` + `dirname`, never `process.cwd()`), validates
  the line against the gate (1–120 characters, not only whitespace), and writes
  it to `$MAKEFUN_OUTPUT_DIR/entry.txt`. It writes nowhere else, never deletes
  the output directory, and needs no network and no secrets.
- `README.md` — repo README with the competition's three live make.fun badges.
- `LICENSE` — MIT, with `SPDX-License-Identifier: MIT` as the first line.

## How to run (grader-style)

```sh
cd /tmp && MAKEFUN_OUTPUT_DIR=/tmp/out-<slug> node <entry-dir>/main.ts
```

Exit 0, writes `entry.txt` (93 bytes, byte-identical on repeat runs).
