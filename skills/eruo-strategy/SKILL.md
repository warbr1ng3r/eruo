---
name: eruo-strategy
description: >-
  Compares approaches using evidence.md or starts with Explore for a new
  research task. Writes plan.md after a chosen or delegated decision and
  updates it as checks confirm or invalidate the approach.
---

# Eruo Strategy

Compare viable approaches against the task's criteria. Turn a decision
into a testable plan and keep it current. Use the user's language for
reports unless they ask for another.

## Choose the mode

- New task or research extension. Open `../eruo-explore/SKILL.md` relative
  to this installation. Pass the brief and factual constraints. Let
  Explore consider the full problem before comparing preferred solutions.
- Existing research. Use the requested evidence file or the verified
  `evidence_path` passed by the current run.
- User-supplied idea. Evaluate it with the same criteria and evidence as
  the other options.
- Implementation or review of a plan. Open the plan and the relevant
  evidence. Check for new results and follow the authorized scope of work.

Resolve paths in this order: the explicit user path, verified handoff from
this run, then an unambiguous project match. Check the task, edition and
scope before reading. Ask only when the intended file remains ambiguous.
If Explore cannot save its files, report what failed and continue only
with verified material for the same task.

## Read and compare

Read `evidence_path` directly, including the brief, index, relevant
records and counterexamples. Use `dossier_path` to present the research
to the user. For a combined run, show the saved dossier once before
presenting alternatives. If the decision depends on a specific rule or
number, verify it in the primary source. Keep gaps visible when they
limit the comparison.

Compare materially different approaches, including user ideas. For each,
explain:

- The implementation and the criteria it addresses.
- Its prospects, your confidence, resource costs and applicability.
- The main risk and an initial measurable check that might change the
  recommendation.
- The supporting findings and material counterexamples, using evidence
  links.

Present the comparison even if the user already selected an approach.
When the evidence supports several choices, state which assumptions
would make each preferable.

## Decide and write plan.md

If the user chose an approach or combination, carry it forward. If they
expressly delegated the choice, including an instruction to select and
take the workflow through to a plan, record how you chose, what you
chose, and the remaining uncertainties. Use the user's criteria first.
When no ranking rule was supplied, prefer a reversible first check that
can resolve the biggest uncertainty within the stated resources.
A request for options or a recommendation alone leaves the decision
with the user. Selecting an event or track does not select a solution.

Write `plan.md` beside the actual `evidence.md`. Use a relative link to
the evidence and record the edition, scope and decision ownership.

1. Goal and deliverable, including every required component and official
   evaluation criteria.
2. Chosen approach and supporting evidence. Explain how selected
   components fit together and how competing methods will be compared.
3. First check with required inputs, procedure, metrics, and pass, fail
   and unavailable outcomes. Label experiment thresholds separately
   from competition rules. If access prevents a real check, make
   verifying access the first action and explain what can be tested
   independently.
4. Next steps, dependencies, and a fallback with switching conditions.
5. History of checks and decisions with links to the artifacts behind them.

Return the actual plan path and the first action. Planning and a delegated
choice authorize the written plan. Run implementation or an experiment
when the user also asked for execution.

## Continue an existing plan

After a meaningful check, record the inputs, result, evidence source and
decision. Attribute user-reported results. Keep the top sections aligned
with the current decision and move superseded first checks to history.

- If the threshold is met, go to the next authorized step.
- For a recoverable failure, update the first check with the fix and
  measurable rerun criteria.
- If the main assumption fails, switch to an agreed fallback and replace
  the active check. If there is no agreed fallback, record the blocker
  and present the choices.
- If new data or changed rules affect the plan, extend the research
  through Explore and revisit the affected decisions.

Ask before changes that exceed the user's agreed scope. Keep the user's
own amendments and the history of previous decisions.
