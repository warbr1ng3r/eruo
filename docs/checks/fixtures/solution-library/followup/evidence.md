# DCASE 2024 Task 4 — experiment brief

The target is sound event localization with partially missing class
annotations. Compare changes with the official Mean Teacher baseline on
the same DESED strong-label and MAESTRO soft-label validation splits.
[Official task brief](https://dcase.community/challenge2024/task-sound-event-detection-with-heterogeneous-training-dataset-and-potentially-missing-labels)

### c-01

Use DESED PSDS1 and MAESTRO macro-average partial AUC. The initial
smoothing check requires at least +0.005 DESED PSDS1 and at most
0.002 loss in MAESTRO partial AUC against the unmodified baseline.
These are experiment gates for this fixture.

### c-02

Track event-based F1 for DESED events shorter than 0.5 seconds at a matched
operating point. Keep recording partitions fixed. Keep valid soft labels
even when their values are fractional, and leave unannotated classes
outside supervised loss. Any fit or tuning uses the training or tuning
partition rather than the held-out portion used for the reported comparison.

### e-01

The [historical Lin solution](knowledge/solutions/tracks/dcase-2019-task4/solutions/Lin_ICT_task4_3.md)
motivated adapting the smoothing window to class durations. Excess smoothing
can erase short events. Postprocessing can be compared on cached predictions
without changing training.
