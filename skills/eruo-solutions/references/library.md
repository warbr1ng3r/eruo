# Solution library format

The project default is `knowledge/solutions/index.md`. A request can
name another index or library folder. Paths inside the library are
relative to the document that uses them.

```text
index.md
tracks/<event-edition-track-division>/
  leaderboard.md
  solutions/<submission-id>.md
  sources/<source-and-revision>/…
```

## Index

Identify the directory as an Eruo solution library. Link each historical
track's ledger and give its full identity, task/data tags, evaluation
description, and coverage, including pending work. Assess relevance to a
specific target in the research or comparison for that target.

## Track ledger

Record the official results link, event, edition, track, division, ranking
stage, metric definitions, check date and selected slice. If the official
table ranks teams and lists multiple systems, identify the requested
selection and keep each relevant system's score tied to its own row or
reported column.

Use a row for each in-scope submission with rank or award, submission
identity, reported score when available, card link if saved, and
inspection status. Mark unpublished ranks or scores explicitly. Use
`pending` before inspection, `code located` for available code,
`description only` after finding a solution description without code,
and `unavailable` when neither is found after checking. Explain
access gaps. Keep ranking verification separate from the code's
relationship to the scored entry.

## Solution card

- Identify the track, team and submission. Link the exact leaderboard row
  or its table and keep the metric and stage with any score you quote.
- Link organizer or team evidence about the submitted system. Give the
  code URL and pinned revision when available. Describe whether it is the
  submitted build, an author-linked reproduction or release, or code
  whose relationship to the scored version is unresolved.
- Link the local source tree when present. Record the pinned revision
  and preserve file paths and accompanying license notices. State
  what is missing if the snapshot or source is incomplete.
- Add verified entry points or implementation findings with file paths
  or code references when useful. A card can be saved before a full code
  review. The underlying code remains available for new questions.
