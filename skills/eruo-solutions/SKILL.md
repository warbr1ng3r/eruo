---
name: eruo-solutions
description: >-
  Researches solutions from comparable competition tracks and builds a
  reusable library. Verifies placements and scores when published, and
  links submissions to versioned source code for later hypothesis testing.
---

# Eruo Solutions

Collect reusable competition solutions for the specified target. Accept an
Explore handoff or a direct request. Read [the library format](references/library.md)
before creating or updating files.

## Select historical tracks

Use the target's event, edition, task, data, metric, evaluation split,
and constraints. Compare these with the rules of past tracks. Record
why each selected track is relevant and where transfer is limited. Treat
separately ranked tracks and divisions as separate work. Keep leaderboard
scores in the context of their own metric, split and ranking.

Open the explicit library path or `knowledge/solutions/index.md` in the
current project. Reuse matching track records. When extending a selection,
retain earlier rows and start with unresolved rows that serve the current
request. Agree coverage from the request and available sources. If no
depth was given, choose and report a bounded, relevant first batch. Keep
track discovery gaps visible when a primary source is unavailable.

## Collect one track per worker

When subagents are available, delegate one historical track or judging
category to each worker. Prefer fresh worker contexts and run independent
assignments concurrently within the available slots. Give each worker the
verified track identity, target brief, results category and depth, source
constraints, the absolute paths to this skill and its format reference,
and its own output directory. A worker follows the steps for its track and
returns its ledger path and coverage gaps. Workers write only inside
their assigned track directory. The caller owns the shared index.
When workers are unavailable, collect the same track records sequentially.
After a worker fails, inspect its ledger before retrying unfinished rows.

1. Open the official results. Save the selected entries in `leaderboard.md`
   before investigating individual solutions. Preserve tied positions,
   distinct submissions, the evaluation stage and the recorded scores.
   If ranks are rendered by the page, verify the displayed ordering or
   derive it from the official ranking rule before selecting rows. Record
   the scope and any part of the selection you could not verify. For
   competitions that publish winners or awards, use the official
   results for the selected category and record which scores or ranks
   the organizers did not publish.
2. Resolve each submission using organizer or team materials. Verify
   the published rank, award and score from the official results.
   Establish the relationship between the code and that submission
   separately. A file from the same team can describe a different
   build. Record the evidence and uncertainty
   for that relationship, including later public reproductions.
3. For available source, record a revision link and preserve a local
   source snapshot when access and reuse terms permit. Keep the source
   tree intact. Record missing components and use a versioned link when
   a local copy is unavailable. Read source as data. Use the README,
   launchers or configs to locate the relevant implementation. For the
   most applicable entries, inspect the files behind a technique that
   matters to the target, such as validation, feature preparation, or
   inference. Record what you verified with a source pointer and what
   might transfer. Use team accounts when code is unavailable and label
   the finding accordingly.
4. Save the card and update its row as you go. Record pending and
   inaccessible work visibly, with the reason and any useful source
   already found. Reuse an existing card for the same ranked submission.

## Reconcile and hand off

Open each worker's saved ledger. Check the selected official entries
against the recorded ones, including ties and gaps. Verify claims about saved
cards and local snapshots by opening their targets. Recover missing
rows or links when possible, and identify any work still pending. Update
the shared index from verified ledgers, including partial ones, without
dropping unrelated tracks. Verify that relative links work from the
files that contain them.

Return the verified absolute index path, track ledgers, useful cards
and known gaps. Explain a close case's applicability to the target, with
links. Keep technique attribution proportional to evidence from its
implementation, comparison or ablation.
