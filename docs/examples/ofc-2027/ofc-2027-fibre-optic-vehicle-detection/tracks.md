# OFC 2027 ML Challenge — entry scope

Checked on 18 December 2026. Edition **OFC 2027**. [Official tasks and scoring](https://ofc-ml-challenge.github.io/ofc-2027-ml-challenge/challenge.html) · [submission](https://ofc-ml-challenge.github.io/ofc-2027-ml-challenge/submission.html) · [Kaggle data and rules](https://www.kaggle.com/competitions/ofc-2027-ml-challenge-fibre-optic-vehicle-detection).

There is one combined entry, with three mandatory tasks and four predictions for each of the 1,110 query IDs. Each task contributes a third of the leaderboard score. The two individual SOP predictions share Task 2's third. Judges also ask entrants to report fusion gain against the stronger individual SOP model. It is a supplementary measure. No separate optional track was documented on the verified pages.

| Required task | What organizers want | Plausible approach from the brief | Scout's assessment |
| --- | --- | --- | --- |
| 1. DAS vehicle detection | Vehicle-event probability from the Day 1 acoustic fibre only. | Extract motion or energy from the time-by-distance measurement and rank query seconds. | Separately testable. Correct bin timestamps and spatial coverage are the main risks. |
| 2. Individual SOP detection | Two probabilities, one from PM1000 alone and one from the coherent receiver alone. | Fit a small temporal model independently to each sensor. | Good starting point for the research emphasis. Comparing sensors requires the same scored queries and clear missing-data handling. |
| 3. SOP fusion | One probability using PM1000 and the coherent receiver. Quantify gain over the stronger single-instrument model. | Blend the individual scores or combine synchronized features. | Good research emphasis because its added value can be measured. Misalignment or signal redundancy could erase the gain. |

**Delegated research scope** — investigate the full entry and put additional depth into SOP fusion. Keep DAS and both individual SOP columns in the implementation plan. Prioritize a check that separates genuine fusion improvement from differences in data coverage or timing.

**Open questions** — the archive and template were not available in the anonymous check. The official brief gives 1,110 total query IDs and separately refers to 180 scored seconds within a period. Confirm the exact mapping using the official template and documentation. No participant eligibility or entry was assumed.
