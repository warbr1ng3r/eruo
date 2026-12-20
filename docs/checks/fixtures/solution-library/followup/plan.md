# DCASE 2024 Task 4 — plan

Current approach: test class-dependent median smoothing on Mean Teacher outputs.
Next action: run [F-01](#check-f-01) and compare with the baseline.

Evidence: [current track brief](evidence.md).

## Current approach and decision

The user selected duration-dependent smoothing for the first check. Use
the original Mean Teacher postprocessing as the control. Try the candidate
on cached outputs before committing to any change to training.

## First check

<a name="check-f-01"></a>

### F-01 — duration-dependent smoothing

Estimate windows from strong training labels only. Compare the selected
window setting from the tuning partition on the held-out validation
partition with baseline postprocessing. Use the same cached scores.
Require DESED PSDS1 improvement of at least 0.005 and MAESTRO partial AUC
loss of at most 0.002. Record short-event F1 as a diagnostic.
[Criteria](evidence.md#c-01) · [Short-event slice](evidence.md#c-02) ·
[Historical starting point](evidence.md#e-01)

## Next steps and fallback

Review the result against the gates and diagnostic slice. The next
experiment and any change of approach are decisions for the user.

## History

The user selected F-01 as the first check.
