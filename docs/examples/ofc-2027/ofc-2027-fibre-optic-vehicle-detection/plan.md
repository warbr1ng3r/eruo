# OFC 2027 ML Challenge — plan

Edition **OFC 2027**. Scope **complete fibre-optic vehicle-detection entry
with emphasis on SOP fusion**. Status **planned, with data access
unverified**. [Evidence](evidence.md) · [dossier](dossier.md) · [Scout scope](tracks.md)

## Goal and deliverable

Make one reproducible CSV with the exact IDs and order from the official
template and four finite probability columns between 0 and 1:
`p_das`, `p_pm1000`, `p_coherent` and `p_fusion`. Use the permitted inputs
for each column. Report all four APs, the competition's blended score,
and signed fusion gain. Preserve environment, code and fitted parameters
for finalist reproduction. The submission deadline is 30 January 2027
at 23:59:59 UTC. [Rules and evaluation](evidence.md#c-01) ·
[permitted data](evidence.md#c-02) · [score](evidence.md#c-03) ·
[fusion gain](evidence.md#c-04) · [reproducibility](evidence.md#c-05)

## Chosen approach

The release-test request delegated the direction to the agent. Decision
rule: prioritize a reversible CPU-sized check that can establish the data
contract and isolate whether fusion helps. The choice is a baseline
pipeline with independent instrument models and score-level fusion.

| Approach | Prospects and confidence | Risk and first discriminating check |
| --- | --- | --- |
| A. Causal features per instrument, then average the two SOP scores or fit a small combiner | High as a first check, medium confidence in its ranking value. A single pipeline covers the full CSV with manageable debugging. | Gains may vanish when the stronger instrument dominates. Compare both blends with the stronger individual model on identical scored rows and blocks. [Baselines](evidence.md#e-005) · [fusion](evidence.md#e-008) |
| B. Join SOP features with observation age and validity indicators, then fit a small joint model | Medium, with low-to-medium confidence until alignment and coverage are measured. Can learn interactions that score averaging misses. | The join can learn a clock or missing-data shortcut. On the same blocks, compare paired AP and controlled masking against A. [Timing](evidence.md#e-002) · [counterexamples](evidence.md#e-009) |
| C. Instrument-specific temporal encoders, possibly with permitted unlabelled Day 2 SOP data | Potentially useful after A, with low confidence given the limited verified labels and unknown recording variation. Highest tuning and reproduction cost. | Gains may depend on one time block or a preprocessing leak. With identical folds, ablate the encoders and optional Day 2 training before adoption. [DCASE analogue](evidence.md#e-007) · [day shift](evidence.md#e-010) |

For DAS, start with time-by-distance motion and energy features and a
simple ranker. For SOP, fit independent small models and learn any
combiner on blocked out-of-fold predictions. Keep conservative fallback
scores for queries with one or both invalid sensors. Record the chosen
fallback per prediction column and preserve the original comparison rows.
[Field analogue](evidence.md#e-006) · [fusion check](evidence.md#e-011)

## First check

**Active check — establish actual pilot access and data contract.**

1. With authorized Kaggle access, locate the official archive,
   `sample_submission.csv`, scoring/split descriptions and sensor metadata.
   Record archive version and template hash, confirm 1,110 ordered unique
   IDs, and map available labels and the stated scored windows without
   inferring hidden labels. [Access and scoring gap](evidence.md#e-004)
2. Enumerate Day 1 labelled blocks, sensor file coverage and validity,
   and determine whether every column can be built causally. Where official
   scoring masks are withheld, document exactly what local rows support
   validation and use the official template for the submission contract.
3. **Pass** when the official inputs and template can be opened and a
   reproducible local block split and input allowlist can be defined.
   **Fail** on a schema or rule contradiction that would change the
   pipeline. Record both artifacts and resolve the discrepancy before
   fitting. **Unavailable** when access or required metadata is missing.
   Fixture checks may exercise the four-column writer, time boundaries
   and masking while waiting. They do not measure OFC quality.

## Next steps

1. Build the fixture checks and the smallest legal data pipeline. Require
   zero future, cross-split, cross-day or disallowed-sensor observations.
   Produce a finite probability for every ID and keep template order.
2. On sufficient Day 1 labels, choose comparable blocked splits and
   exclude shared history/event intervals. Freeze them before the
   comparison. Compute four APs, the blended score, and signed fusion gain
   with the same scored rows. Show results by block and validity slice,
   and use common-row comparisons for detecting a fusion benefit.
3. **Experiment threshold**, separate from competition rules: treat
   fusion as promising when it beats the stronger single model by at
   least 0.02 AP on pooled held-out predictions and improves in most
   evaluable blocks, with no uncovered missing-data path. If independent
   blocks are too few, report uncertainty. If the threshold fails, keep
   a simple availability-aware fusion baseline and inspect alignment and
   error complementarity before trying B. Reassess C only after that
   inspection and with the permitted Day 2 protocol recorded.
4. Freeze parameters and runtime, rerun the submission validator, and
   archive the CSV and score report. Keep scores from local labelled
   blocks separate from organizer results on hidden dates.

## History

| Date | Check or decision | Result |
| --- | --- | --- |
| 18 December 2026 | Read [Scout inventory](tracks.md) and [Explore evidence](evidence.md). Compared candidates A–C. | One combined entry, A selected for a reversible first check. The anonymous source check did not establish pilot access. No model was trained and no CSV was submitted. |
