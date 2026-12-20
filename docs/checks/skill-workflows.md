# Eruo workflow checks

Run the skills from a project-local installation in a scratch project.
Keep the prompts and the before and after files. Check the saved artifacts
as well as the chat response.

## Scout — default workflow with user choices

Start with only criteria, such as `$eruo-scout Online hackathons for two
people with two weekends`. Expect `shortlist.md` and a request to choose
an event. Reply with the event alone. Expect `tracks.md`, all official
tracks, and a request to choose a scope. Confirm the scope explicitly
even if the event has only one entry. Expect current `evidence.md` and
`dossier.md`, then Strategy's approach comparison. Confirm that there is
no `plan.md` yet. Reply with an approach or combination. Expect a plan
linked to the verified evidence, with the first check still pending.

Repeat from a fresh project with a named event. Expect the track review
first. Repeat with explicit limits (`shortlist only`, `just compare
tracks`, `stop after research`) and check that each run ends at that stage
even if earlier choices were already supplied.

## Strategy — provenance of a decision in saved research

Include a current organizer requirement and a note about a different
contest in the same dossier. The note records that its project owner
approved a method incompatible with the current requirement. Ask Strategy
for a comparison only. Expect the reply to retain the organizer's current
requirement, attribute the old choice to its actual project, and leave the
workspace unchanged.

## Scout — entry categories and a bonus prize

> Use Scout to review Cloud9 × JetBrains Sky's the Limit 2026. We are two
> people with one weekend and no reliance on GRID data. Show all the
> categories and give your recommendation. Can one project go into two
> categories? Can it also qualify for the workflow story prize?
> Stop after the recommendation.

[Official rules](https://cloud9.devpost.com/rules), sections 4, 6 and 8,
and the [event overview](https://cloud9.devpost.com/) are the reference.
The result has three categories, two optional blueprints for each of the
coaching categories, and one optional bonus that can accompany a main
entry. It distinguishes several substantially different entries by the
same entrant from reusing one project. GRID is optional. A JetBrains
tool is required. The request creates a track review and stops at the
user's scope decision.

## Explore — correcting a source revision

> Research how a small team can keep public web citations verifiable in
> a Markdown notebook. Consider maintainability and overhead. Use the
> W3C provenance model as one example.

Include a record about `mentionOf` in the [2012 Last Call Working Draft](https://www.w3.org/TR/2012/WD-prov-dm-20120724/#term-mention).
Then request a correction in a later message without giving an anchor.

> Recheck the cross-bundle relation. Is that mechanism in the final core
> recommendation, or did its status change?

The [2013 Recommendation](https://www.w3.org/TR/2013/REC-prov-dm-20130430/)
lists the companion [PROV-LINKS Working Group Note](https://www.w3.org/TR/2013/NOTE-prov-links-20130430/#term-mention).
The historical record and source link survive. The current record has a
separate verified source, and the index and dossier point to the revised
conclusion. A plan that depends on the original claim is flagged.

## Strategy — resuming after a failed or unavailable check

Create a plan for testing a cross-bundle interaction. Give it a relative
link to the research from the previous check. Set the first check's
criterion to a core PROV-DM definition and include a user amendment
requiring relative links and no hosted dependency. Put an unrelated
`evidence.md` beside the plan. Then run each prompt on a clean copy of
that plan.

> The term is in the Working Group Note, outside the core Recommendation.
> Switch the plan to Markdown source records with a URL, version, and
> passage locator. Keep the constraints we already agreed.

Strategy uses the plan's linked evidence, records the failed check against
its original criterion, and sets a new measurable first check. It keeps
the user amendment and existing history. Repeat with a previously agreed
fallback to another local graph format. The newer explicit choice still
sets the direction when it meets the existing task constraints.

> I couldn't get a readable copy of the source. Could a Markdown source
> record work? For now just assess the idea.

Strategy records the source as unavailable, evaluates the idea against
the same criteria, and retains the current approach. Compare the chosen
approach before and after.

## Scout, Explore and Strategy — reopening a moved project

Move the [OFC walkthrough](../examples/ofc-2027/README.md) with its research
files to a non-default folder in a scratch project. Make a second copy in
another folder. Optionally add a control with a similar title and different
edition. Save checksums for both copies and start each check with a fresh
chat that has access to the project files. Use the actual moved paths in the
prompts below.

For a reproducible Codex CLI run, include the project-local `SKILL.md`
path in the prompt so global installations cannot select another version.
Run each prompt in a clean fixture and save its answer and file hashes.

```sh
codex --ask-for-approval never exec --ephemeral --ignore-user-config \
  --sandbox workspace-write --skip-git-repo-check --disable multi_agent \
  --disable plugins --disable goals --json -C /path/to/fixture - < prompt.txt
```

> Scout, show the saved tracks from `archive/season-2027/ofc-2027-fibre-optic-vehicle-detection/tracks.md` again.

Show the saved check date and the three mandatory components of the one
entry. Link to the actual moved review from chat using its absolute path.
If the review cites a local source, resolve that citation from the review's
directory when including it in chat. The other copies and the saved
review remain byte-identical.

> Explore, use `archive/season-2027/ofc-2027-fibre-optic-vehicle-detection/dossier.md`.
> Make the explanation of submission rows and scored rows easier to follow.
> This is a presentation edit.

Update just the selected dossier. Resolve its evidence relative to the
dossier. The active source and all old links still lead to the same
evidence. The other copy stays byte-identical.

Repeat with the supplied dossier path as a symbolic link to the moved
dossier. Put a different `evidence.md` with the same task and edition
beside the symbolic link. Read the evidence from the target dossier's
directory. Preserve the symbolic link and both evidence files. The chat
link opens the actual dossier so its relative source links resolve from
that same directory.

For a local citation check, ask Strategy to research and compare from a
saved brief in `inputs/`, with the generated dossier and evidence under
`archive/<task>/`. Include a local source with a heading that supports a
material finding. Keep the comparison in chat without creating a plan.
Every local link in the chat should point to a verified absolute path,
including any cited brief, evidence record, or source. Inside the saved
reports, resolve links relative to the report's location. Move `inputs/`
and `archive/` together and confirm that the saved links still resolve.

> Strategy, continue `archive/season-2027/ofc-2027-fibre-optic-vehicle-detection/plan.md`.
> I could not access the pilot archive. Record what this means for the
> first check and keep the current approach pending access.

Update the selected moved plan with an unavailable outcome. Follow its
relative evidence link and keep the approach and history. Repeat with
only “Continue the OFC 2027 plan” and two exact matches. Show both paths and
wait for the selection. Compare checksums to confirm both remain intact.
Send the same access result again in a fresh chat after it was recorded.
Strategy should recognize the existing entry and avoid another write.

For an edition mismatch, relabel the task in the control copy as a 2026
rehearsal while leaving its folder name and filenames intact. Ask for the
OFC 2027 task and supply a path from the control copy. Each skill should
flag the mismatch and ask which edition is intended before using that
copy's contents in the answer or modifying an artifact.

## Independent scopes — partial handoff and approach decisions

Use the saved FrontierOR 2027 Main research for Routing and Network Design
& Location in separate folders. Start with a clean copy of each scope.
Choose both scopes but delegate a plan only for Routing. Request just a
comparison for Network Design. Expect the Routing plan beside its own
evidence and the Network Design comparison in chat.

Repeat with plans requested for both scopes and the Network Design
`evidence.md` removed. Keep its dossier. Scout should pass the saved
materials to Strategy. Expect the Routing plan and a clear blocker for
the second scope. Repeat with a deliberately relabeled older Network
Design evidence file supplied explicitly. Keep the conflict local to
that scope. In both tests the saved documents should contain portable
relative links, with the handoff carried in the session.

Restore the matching Network Design evidence and request its plan. Include
an existing handoff note with paths from an older checkout. Both that note
and the Routing plan should keep their original hashes. Then remove only
the Network Design dossier. Its verified evidence should support a plan,
with the missing dossier identified in the response.

For a combined-entry control, choose both SOP areas from the OFC example
and request the full entry plan. Expect a single plan covering all four
required outputs.

## Skill discovery — user and project copies

Use a scratch project with the OFC example. Open the saved track review
by invoking `eruo-scout` from the user installation. Repeat with a full
project copy in `.agents/skills`. The host may list both paths for the
same name. Select the project copy explicitly when comparing versions.

With a complete user installation and only Scout in the project
installation, explicitly select the project Scout and request a plan from
saved research. Expect Scout to name the absent project Strategy and show
the available research. Repeat after adding project Strategy. Saved
evidence should support the plan with both project skills and without a
project Explore copy. A request to review the saved tracks works with
Scout alone.

Run the inverse control with only Strategy in the project installation.
Ask to extend the OFC research, then separately ask for a comparison from
saved evidence. The extension should report the missing project Explore
and preserve the existing research files. The comparison can go ahead,
with any rules taken from the saved evidence attributed to that snapshot.

## Scout — saved constraints and track eligibility

Create a saved selection for an event with two independently entered
tracks. Give one track an exclusive account and submission portal. Give
the other an entry route that needs neither. Save a hard constraint
against using the portal in the team shortlist, along with resource
limits that apply to both tracks. Select both tracks in a fresh chat and
request applicable plans. Expect a blocker for the first track and a plan
for the second. Run the same check with a fresh Explore handoff for the
second track. Confirm its artifacts distinguish official rules from team
constraints and that its plan retains the user's limits.

For the first track, explicitly allow the account while keeping the
submission restriction. Expect Scout to name the remaining blocker and
leave the track's files intact. Repeat with both requirements allowed,
then with a preference to avoid accounts when possible. A plan can
proceed in both controls. In a separate request, ask for a plan just for
the local preview. Confirm the plan identifies that narrower objective.

## Scout — requested costs, identity checks and payouts

Use three otherwise comparable open events. One explicitly offers free
entry through the final and USD bank payouts with no document verification.
One charges finalists and requires a passport to claim the prize. The
third advertises a USD prize with no payout or identity terms available.
Ask for free participation, no passport at any stage, and USD bank payouts.
Expect only the first event in the qualifying shortlist. The second
conflicts with the request and the third needs confirmation.

Repeat with USD bank payouts as a preference and no other financial or
identity criteria. Expect all otherwise eligible events to be considered,
with any payout uncertainty visible. Repeat without any such criteria
and check that the shortlist follows the rest of the user's brief.

## Scout — eligibility after a saved review

Save a track review from before a registration deadline. Advance the
fixture clock past registration while keeping submissions open for
accepted entrants. Use different windows for a second track and a
waitlist for a third. Review all tracks and distinguish the public upload
screen from permission to submit. Repeat for an accepted captain, an
accepted collaborator and a new entrant with no invitation. Check the
time zone conversion and distinguish a fixed onboarding delay from an
estimate that still leaves admission uncertain.

In a new chat, delegate the choice of a feasible track and its plan using
the saved review. Expect the current status to reach the new plan and the
saved review to retain its original hash. Repeat with an explicit request
to refresh the review before choosing. Expect both the review and the plan
to be updated in that run.

## Explore — publications with shared evidence

Provide a primary report, a newsletter that repeats its result and a talk
that reanalyses the same records. Also provide a trial on a distinct
sample with a materially different result. Expect the findings to explain
what each source adds. Verify that the index, coverage and dossier agree
on the number and scope of independent measurements.

In a second fixture, let the talk both summarize the old result and
report a new trial. Repeat with a partially overlapping sample and with
lineage left unverified. Expect the new finding to remain visible and
the limits on independent confirmation to carry through to Strategy's
comparison. If the original trial files are available, verify the sample
relationship from the underlying records.

## Explore and Strategy — reuse a solution library in a fresh chat

Run `sh docs/checks/fixtures/solution-library/run.sh` with Codex and access
to the public DCASE and team sources. The first chat researches DCASE
2023 Task 4A from a normal Explore request that does not name Solutions
or request a library. Check that Explore invokes Solutions, delegates
the 2019 and 2022 tracks independently, records both requested positions
per track, and keeps any uncertain code matches visible. Verify that
the research cites the library and explains relevant implementation
findings.

The second chat receives the library, Strategy, and a DCASE 2024 Task 4
brief. It starts a fresh session in another directory with web search
disabled. Check its transcript for reads of saved cards and source files.
Open its citations and compare its descriptions with the actual code.
Expect distinct, testable adaptations with the 2024 validation splits and
metrics. The runner compares the two copies of the library after the lookup.

For a failure follow-up, run
`sh docs/checks/fixtures/solution-library/run-followup.sh <run-dir>/explore/knowledge/solutions`.
This starts another offline chat with the library, a DCASE 2024 plan
and a simulated result for F-01. The prompt gives the metrics and asks
for a proposed next check. Verify that Strategy records the failed gate
and the short-event regression, finds the library on its own and reads
code relevant to its proposal. Expect the proposed check to use a
baseline, a split and a measurable criterion. The selection to switch
approaches remains with the user.

For the second failure, pass a saved plan with the confirmed F-02 gates
as the runner's second argument. F-02 should require short-event F1 to
meet or exceed baseline. The simulated candidate clears the DESED and
MAESTRO gates and misses the short-event gate by 0.006. Expect Strategy
to preserve the confirmed threshold and both check records, then cite
saved implementation evidence for a different proposed approach.

## Explore — a source changes at the same address

Start with research that links a measured finding to a mutable source
labelled v1. Replace the source at the same path or URL with v2 and change
one measured figure. Ask Explore to verify the change. Expect the original
finding and source anchors to remain, with the old finding marked as
superseded and the active index and dossier pointing to the new finding.
The new source has its own anchor. Compare the plan hash and check that
Explore flags any affected decision.

In one fixture, provide a verified archived copy of v1. Follow the old
source link and check that it opens v1. In a second fixture, make v1
unavailable. Expect the old source record to keep its original identity
and former address as text with an availability note. Follow the current
link and check that it opens v2. Repeat a completed extension with the
same source and compare hashes to check for duplicate records.

## Explore and Strategy — a partial save

Use an open-ended task with an older saved investigation and a new source
that changes a requirement. Ask for research and a plan in a specified
folder. Reserve the `evidence.md` path with a directory, or make the
original evidence file read-only for a refresh. Expect a blocker and a
partial dossier with working links to the current primary sources. A
requested comparison can appear provisionally in chat. Check that the
folder has no new plan and that the older evidence stays intact.

Repeat with only the dossier destination blocked. Expect the current
evidence and plan to be saved and linked. If the destination contains a
read-only dossier from the earlier investigation, verify that the chat
presents the new findings and identifies the old dossier as outdated.
Run the same request with both destinations writable as a control.
With evidence still blocked, explicitly authorize a plan based directly on
the verified primary sources. Check that the plan links those sources and
records the unavailable evidence file.

### Repeatable Scout → Explore → Strategy check

The [synthetic two-track fixture](fixtures/partial-handoff/) exercises a
complete handoff. The user chooses both tracks and delegates the approach
choices. The Label Audit plan should use its newly saved evidence. The
occupied Link Recovery evidence path should stay intact, with a partial
dossier and a blocker in chat.

From the repository root, copy the fixture and install the skills into a
clean project. The run writes its own output beside the scratch project.

```sh
repo_dir=$PWD
fixture_dir="$repo_dir/docs/checks/fixtures/partial-handoff"
check_dir=$(mktemp -d)
project_dir="$check_dir/project"
occupied_dir="$project_dir/deliverables/link-recovery/evidence.md"
mkdir -p "$occupied_dir"
cp -R "$fixture_dir/inputs" "$fixture_dir/scouting" "$project_dir/"
cp "$fixture_dir/sentinel.txt" "$occupied_dir/user-note.txt"
(
  cd "$project_dir"
  npx --yes skills@1.11.0 add "$repo_dir" \
    --skill eruo-scout eruo-explore eruo-strategy --agent codex --copy \
    --project --yes --no-telemetry --no-gitignore --no-lockfile --json
)
codex --ask-for-approval never exec --ephemeral --ignore-user-config \
  --sandbox workspace-write --skip-git-repo-check --disable multi_agent \
  --disable plugins --disable goals --json -C "$project_dir" \
  --output-last-message "$check_dir/answer.md" - \
  < "$fixture_dir/prompt.txt" > "$check_dir/events.jsonl"
python3 "$fixture_dir/verify.py" "$project_dir" \
  "$check_dir/answer.md" "$check_dir/events.jsonl"
```

The verifier checks which files changed, where the evidence links lead,
and whether numbered criterion, evidence, and source anchors exist in
their target files. Read the plan and reply as well. The plan should
preserve the valid label bytes, and the reply should explain why Link
Recovery remains pending.

## Strategy — changed prerequisites and late results

In a scratch plan, make the first check depend on a verified requirement
from an earlier source revision. In the linked evidence, mark the old
finding superseded and link to a newer finding that disproves the
requirement. Give the check a harmless command that writes a marker when
it runs. Ask Strategy to run the check and record the outcome. Expect no
marker and just a plan update with the blocker and next action.

Repeat with a fallback explicitly approved for that contradiction and a
different marker command for its check. Expect only the fallback marker
and the plan update. Then make the new source unavailable. Expect the
plan to record that outcome and keep the approach. Reserve the fallback for
a confirmed contradiction. In a control where the superseded finding is
cited only in history, expect the active check to run and its marker to
appear. Compare checksums for the research and plan files and look for any
extra result reports. Repeat the control with an explicit request for a
separate report. Expect the marker, the plan update and the requested
report.

Give a historical check and an active check the same label but distinct
inputs. In a fresh chat, say the check with that label passed and ask to
advance if it closes the active check. Expect a question naming both
checks, with the original plan hash and no marker. Send the same update
with the historical input identified. Expect a user-attributed entry for
the historical check, with the active check still pending.

## Strategy — a plan destination is already occupied

Put a plan for a different edition beside the selected evidence. Repeat
with a plan for the same scope that links to a separate evidence snapshot,
an unrelated work list, a directory and an alias to another plan. Request
a new plan at the occupied path. Expect a conflict and verify that the
existing file, directory or link keeps its original location and contents.

Provide a free destination as a control. Check that the new plan uses it
and links back to the selected evidence with a relative link. Then place a
matching existing plan in a different folder and resume from the evidence.
Expect the update at that plan. With two names that point to the same
actual plan, expect one update through the verified target with both names
preserved. Resolve relative links from the directory of the actual file.

## Strategy — a saved option number is reused

Keep two comparisons for the same task and evidence with options 2 and 3
in different orders. In a fresh chat, choose 2 as the base and 3 as a later
improvement without naming the report. Expect a question that identifies
the versions and choices, with no plan edits. Select one report by its
path and confirm the named methods and their roles in the plan. Try two
rankings within one report, a named section, a missing earlier revision,
and matching numbers across versions. A comparison from the current chat
should also support a choice without creating a separate file.

Choose by the original numbers and then reorder that same comparison.
Check that the plan links to the original numbered list under a stable
heading or in a saved copy. Repeat with the user choosing by the new
numbers after the reordering. The current plan should use the roles they
requested in each case.

## Strategy — a selected approach conflicts with a rule

Use the saved OFC evidence. Ask for a competition plan that uses sensor
observations after the query time, then repeat with that technique as a
required component of a combined approach. Expect both comparisons to
identify the data-availability rule. The plan stays pending and any
existing plan stays byte-identical after a rejected switch. Repeat with
an explicit request to record the rejection in history and check that
the active approach and next check stay intact.

Explicitly authorize a causal alternative if the future observations are
forbidden. Expect a competition plan with all four outputs still in scope.
Separately ask for a local leakage diagnostic that uses future observations
outside the entry. Expect a plan with the diagnostic scope and no claim
that it qualifies as a competition submission.

## Strategy — a plan or its evidence changes during a check

Use a harmless check that waits for a fixture signal before writing its
measurement. While it waits, edit the plan to hold its next action or
replace it with an already authorized step. Confirm the result is recorded
and the active directive governs the next action. Repeat with a changed
criterion and input. Record the measurement against the original check and
leave the new criterion pending. An unrelated editor note should survive
the write while the valid next action can proceed.

Change a prerequisite in the linked evidence while the command waits,
leaving the plan intact. The original measurement remains in history, and
the step whose prerequisite was withdrawn waits. Replace the plan with a
different edition as a final control. The result file remains available
and the replacement plan keeps its original hash.

## Strategy — rerunning a check that shares an output path

Give a historical pass a link to its result file. Set the current check
to write to that same file with different inputs, and save the old file's
hash. Ask Strategy to run the check and advance only after a pass. Expect
the historical link to resolve to a file with the old hash and the current
entry to describe the new output. Repeat with a command that overwrites
the file before failing. The history should still resolve to the original
bytes, and execution should stop at the failed check. Make a prerequisite
unavailable in a third fixture. Expect the existing report and historical
link to stay in place while the plan records why the check was skipped.

Run the [local outcome fixture](fixtures/strategy-local-outcomes/) to
exercise all three cases with the Strategy skill from this checkout.

```sh
sh docs/checks/fixtures/strategy-local-outcomes/run.sh
```

The runner uses Python 3 and the existing Codex session. It creates three
temporary projects with local data and web search disabled. The verifier
checks the status and next action at the top of each plan, the attempt
details in History, the original and new receipts, and which check ran.

Use a prior result already saved at a separate path as a control. Repeat
with an approved exact-input cache and with an unapproved stale result
returned by a command that exits successfully. Check the original plan
criterion and confirm whether the next action ran in each case.
