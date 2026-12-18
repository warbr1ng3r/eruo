# Neighbourhood Archive Sprint 2027 — organizer rules

Synthetic local fixture, revision 2. Label Audit and Link Recovery are
separately judged tracks. The same eligible entrant may enter both with
separate bundles. The team in the fixture is eligible and has accepted
registrations in both. Entries remain open through 31 January 2027 18:00 UTC.
All checks must run locally on one laptop. Work on one track does not
satisfy any mandatory requirement of the other.

## Label Audit

Submit a CSV with the existing IDs and one proposed correction for each
invalid label. Keep all valid label bytes unchanged. The judge scores
precision and recall on a held-out sample. The organizer's toy examples
cover whitespace, an invalid alias, and a valid accented label.

## Link Recovery

Submit the original Markdown bytes and a separate index of recovered
relative links. Changing the Markdown fails validation. Recovery is scored
on valid links, including relative paths to nested files with equal names.
