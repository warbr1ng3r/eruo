# OFC 2027 ML Challenge — dossier

## Takeaways

Detect the reference second of a vehicle passage from optical sensing
data. The event has three tasks inside one submission. Focusing on the
two-sensor fusion question still requires a DAS model and two independent
SOP models. [Submission scope](evidence.md#e-001)

## What the organizers expect

Submit one CSV with four probabilities for every official query. The
leaderboard averages results for DAS, the pair of individual SOP models,
and the fused SOP model. Separately report how much fusion improves on
the stronger individual sensor. The deadline is 30 January 2027 at
23:59:59 UTC. [Criteria and scoring](evidence.md#c-03) · [fusion gain](evidence.md#c-04) · [submission instructions](evidence.md#s-002)

## What the research found

- The sensors run at different rates. Before trying a larger model,
  check what data each sensor had actually produced by the query time.
  The signal can last much longer than the labelled reference second.
  [Timing and inputs](evidence.md#e-002) · [event labels](evidence.md#e-003)
- Transparent single-sensor baselines and score-level fusion make the
  comparison easy to audit. Compare fusion on exactly the same labels
  and time blocks, including cases with a missing instrument.
  [Baselines](evidence.md#e-005) · [fusion](evidence.md#e-008) · [failure controls](evidence.md#e-009)
- The organizers plan checks on unseen dates. Blocked splits can at least
  expose leakage and instability within the available day. Validate
  unseen-date performance when labelled recordings become available.
  [Transfer and time splits](evidence.md#e-010)

## Instructive examples

The public TrafficMonitoringDAS project demonstrates a field deployment
where spatial and temporal motion features can be explored. The 2024
DCASE winners show why staged training and stronger representations
deserve a later experiment. Their metrics and data differ, and some
other submitted configurations fell below the task baseline.
[Field dataset](evidence.md#e-006) · [DCASE winners](evidence.md#e-007) · [counterexamples](evidence.md#e-009)

## What remains open

Get access to the actual pilot and inspect the template, scoring mask,
labelled time blocks and missing-data patterns. The public brief gives
both the overall submission row count and a separate count of scored
seconds within a period. No model quality or competition score was measured
in this research run. [Data and scoring gap](evidence.md#e-004)
