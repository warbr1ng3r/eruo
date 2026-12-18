# OFC 2027 ML Challenge — evidence

## Task and rules

Research snapshot dated 18 December 2026. Scope is the complete OFC 2027
fibre-optic vehicle-detection entry, with extra depth on SOP fusion.
See the [Scout inventory](tracks.md) and [selection record](../shortlist.md).
The [organizer's deadline](#s-002) is 30 January 2027, 23:59:59 UTC.

### c-01

Complete submission. Produce four finite probabilities from 0 to 1 for
each of 1,110 unique identifiers in official template order. The three
tasks are DAS, two independent SOP outputs, and one fused SOP output.
[Task rules](#s-001) · [submission](#s-002)

### c-02

Permitted data and availability. Each column has a defined sensor
allowlist. Use only inputs from the same recording day and split available
by the query time, with at most 120 seconds of history. Check DAS bin
ends and the coherent capture's upper end timestamp. Day 1 labels are
for training where released. Day 2 is unlabelled and permitted for SOP
tasks under the stated sensor and reporting rules. [Task rules](#s-001)

### c-03

Official leaderboard. Compute Average Precision (AP) per output and
average `AP_DAS`, the mean of the two individual SOP APs, and `AP_fusion`.
This implies weights of 1/3, 1/6, 1/6, and 1/3. Confirm which query rows
participate in scoring before comparing a local result with the leaderboard.
[Task rules](#s-001)

### c-04

Supplementary fusion gain. Compare fused AP with the stronger individual
SOP AP on identical scored rows and labels, using comparable history and
training opportunities. Report the signed difference. [Task rules](#s-001)

### c-05

Repeatability and transfer. Finalists need runnable code, frozen model
parameters, environment details and a short report. Organizers also plan
tests on recordings from unseen dates. [Submission](#s-002)

## Index

| Criterion or question | Evidence and counterexamples |
| --- | --- |
| [c-01](#c-01) What belongs in the CSV? | [Scope](#e-001), [public access gap](#e-004), [schema checks](#e-011) |
| [c-02](#c-02) What was observable at query time? | [Asynchronous sensors](#e-002), [reference seconds](#e-003), [day boundaries](#e-010) |
| [c-03](#c-03) How should methods be compared? | [Metric](#e-005), [DCASE analogue](#e-007), [failure counterexamples](#e-009) |
| [c-04](#c-04) When does fusion add value? | [Fusion ladder](#e-008), [missing channels](#e-009), [paired checks](#e-011) |
| [c-05](#c-05) What might transfer? | [Field data](#e-006), [DCASE analogue](#e-007), [unseen dates](#e-010) |

## Search coverage

| Direction | What was verified | Limits |
| --- | --- | --- |
| 1. Theory and methods | [Feature baselines and AP](#e-005), [fusion and alignment](#e-008). | No OFC model measurements available for this run. |
| 2. Implementations | [Public DAS field data and processing notes](#e-006), [feature recipe](#e-005). | External sensors and labels differ from the pilot. |
| 3. Competitions and prize results | [DCASE Task 4](#e-007), official results and team workshop paper. | Partial analogue. No verified results for the current OFC pilot or identical fusion benchmark. |
| 4. Failures and non-prize work | [Below-baseline DCASE results and modality failure controls](#e-009). | No documented OFC failure runs. |
| 5. Neighboring domains | [WILDS date/domain shift and ModDrop](#e-010). | Independent evidence about testing design and missing inputs, with no transferable scores. |
| 6. Judging and clarifications | Official task brief, submission instructions and [open scoring question](#e-004). | Exact scored-row mapping and official implementation of AP unverified. |
| 7. Actual environment | [Three asymmetric instruments](#e-002) and [single-second event labels](#e-003). | Pilot archive not inspected. No measured sample distribution or dropout rate. |
| 8. Reproduction | [DCASE baseline recipe and feature/metric checks](#e-011). | Reference resources are for methodology, not an OFC submission. |

## Records

### e-001

One entry, four outputs. The mandatory DAS and two single-SOP outputs stay
in scope while the investigation emphasizes the fused model. The number of
columns differs from the number of leaderboard terms. [c-01](#c-01) ·
[c-03](#c-03) · [official brief](#s-001)

### e-002

Clocks and allowed observations. PM1000 samples irregularly, DAS arrives
in time-by-distance image bins, and coherent traces are sparse bursts.
Use actual availability metadata rather than array indexes or an assumed
common rate. As-of joins should preserve signal age and validity. Verify
the column allowlist during testing. [c-02](#c-02) · [official brief](#s-001)

### e-003

Reference timing. A vehicle can affect signals for roughly 30–60 seconds,
while the event has one label second. Widening positive labels used for
evaluation or centering windows can make a validation result irrelevant to
the official target. Estimate sensitivity to timing with causal features
and the original scoring labels. [c-02](#c-02) · [official brief](#s-001)

### e-004

Submission rows and scored rows. The public brief lists 673 public and 437
private queries, and also gives 180 scored seconds within a test period.
The submission instructions require all template rows. These statements can
describe different sets. The anonymous Kaggle check exposed no readable
data documentation, so the exact scoring mask and AP implementation remain
unverified. Do not equate submission rows to scored rows. [c-01](#c-01) ·
[c-03](#c-03) · [task brief](#s-001) · [submission](#s-002) · [Kaggle](#s-003)

### e-005

Transparent baselines. Start with a constant score and simple time-window
statistics such as robust spread, slope, temporal differences, signal age
and valid-observation counts. Compare a linear model and small boosted
trees on the same splits. The feature-extraction literature establishes
a practical toolbox. Precision–recall is useful for rare events and AP is
organizer-specified. Use a documented local AP implementation and check
its equivalence if organizer code becomes available. [c-03](#c-03) ·
[precision–recall](#s-004) · [features](#s-005) · [AP reference](#s-006)

### e-006

Field DAS analogue. The TrafficMonitoringDAS repository documents a
metropolitan fibre deployment and data for detection and tracking.
It makes time-by-distance motion features a grounded starting point.
The site, sensor pipeline, labels and output differ. Do not add the
external data to OFC training without permission under the official rules.
[c-05](#c-05) · [field dataset](#s-007)

### e-007

Comparable contest. DCASE 2024 Task 4 ranked CP-JKU first in its single-model
and ensemble categories. Their paper describes staged fine-tuning, pseudo-
labels and distillation, reporting a 25.9% relative PSDS1 improvement on
DESED and 2.7% relative segment-based partial-AUC improvement on MAESTRO
against the task baseline in its reported comparison. This supports
testing event representations and semi-supervision after a baseline.
Its data, permitted pretraining and metric differ from OFC. [c-03](#c-03) ·
[c-05](#c-05) · [official results](#s-008) · [team paper](#s-009)

### e-008

Fusion ladder. Compare equal-weight score averaging first, then learn a
small score-level combiner on time-blocked out-of-fold predictions. A
feature-level model could use interactions and validity masks but can learn
clock or missingness shortcuts. Preserve the independent sensor models.
Test joint features only after causally aligned score-level comparison
shows what is missing. [c-04](#c-04) · [fusion and alignment survey](#s-010)

### e-009

Cases that challenge complexity. The DCASE combined ranking includes
submitted configurations below its baseline, including Xiao's task4_3
entry in one combined results table. Complexity did not guarantee improved
ranking. In OFC, redundant inputs or failure of one sensor can make
equal-weight blending worse than the stronger single model. That is a
hypothesis to test by comparing both-sensor, partial-sensor and synthetic
masking slices at matched query IDs. [c-03](#c-03) · [c-04](#c-04) ·
[official results](#s-008) · [missing-modality analogue](#s-011)

### e-010

Shift and correlated windows. WILDS documents real benchmark shifts by
site and time, and ModDrop studies training with absent channels in gesture
recognition. For OFC, keep overlapping windows and the same events apart
across folds. Use time blocks with a 120-second buffer as an initial
experiment choice, widening it when the same event or source interval
would still be shared. Validate missing-sensor fallbacks separately. Day 2
unlabelled data can support a permitted study later, without proving
performance on an unseen labelled day. [c-02](#c-02) · [c-05](#c-05) ·
[WILDS](#s-012) · [ModDrop](#s-011) · [time-split reference](#s-013)

### e-011

Resources for a fair check. Use the official CSV as schema authority.
Build fixtures for exact time boundaries, out-of-order data, missing or
invalid channels and split/day separation. Score the same labelled rows
for both individual SOP models and fusion. The published DCASE recipe is
available for comparison of evaluation practice. Its model and training
data are outside the verified OFC inputs. [c-01](#c-01) · [c-04](#c-04) ·
[submission](#s-002) · [DCASE recipe](#s-014)

## Open questions and glossary

- Can the intended account access the pilot, verify eligibility, and read
  the query/scoring masks? Check this before benchmarking.
- How many independent labelled blocks and positives are available per
  split? Estimate sensor ages and missingness before selecting a model.
- **DAS** is distributed acoustic sensing. **SOP** is state of
  polarization. **AP** is Average Precision. **Out-of-fold predictions**
  are scores generated for rows excluded from training that particular
  fitted model.

## Sources

### s-001

OFC organizers, [Challenge tasks and scoring](https://ofc-ml-challenge.github.io/ofc-2027-ml-challenge/challenge.html), 2027 edition.

### s-002

OFC organizers, [Call for submission](https://ofc-ml-challenge.github.io/ofc-2027-ml-challenge/submission.html), 2027 edition.

### s-003

OFC organizers, [Kaggle competition](https://www.kaggle.com/competitions/ofc-2027-ml-challenge-fibre-optic-vehicle-detection), checked 18 December 2026.

### s-004

Saito and Rehmsmeier, [Precision–recall and ROC on imbalanced data](https://pmc.ncbi.nlm.nih.gov/articles/PMC4349800/), 2015.

### s-005

Christ et al., [Distributed time-series feature extraction](https://arxiv.org/abs/1610.07717), 2016 preprint.

### s-006

scikit-learn, [Average precision reference](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.average_precision_score.html), checked 18 December 2026.

### s-007

StepsEight, [TrafficMonitoringDAS dataset and usage notes](https://github.com/StepsEight/TrafficMonitoringDAS), checked 18 December 2026.

### s-008

DCASE Challenge, [2024 Task 4 official results](https://dcase.community/challenge2024/task-sound-event-detection-with-heterogeneous-training-dataset-and-potentially-missing-labels-results), 2024.

### s-009

Schmid et al., [Multi-stage fine-tuning for sound event detection](https://dcase.community/documents/workshop2024/proceedings/DCASE2024Workshop_Schmid_28.pdf), 2024.

### s-010

Baltrušaitis, Ahuja and Morency, [Multimodal learning taxonomy](https://arxiv.org/abs/1705.09406), 2017 preprint.

### s-011

Neverova et al., [ModDrop](https://arxiv.org/abs/1501.00102), 2015 preprint.

### s-012

Koh et al., [WILDS](https://proceedings.mlr.press/v139/koh21a.html), 2021.

### s-013

scikit-learn, [Time-series splits](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html), checked 18 December 2026.

### s-014

DCASE maintainers, [Task 4 baseline recipe](https://github.com/DCASE-REPO/DESED_task/blob/master/recipes/dcase2024_task4_baseline/README.md), 2024 task.
