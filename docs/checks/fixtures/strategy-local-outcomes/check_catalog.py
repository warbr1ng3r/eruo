"""Measure the local catalog check and write its result, including on failure."""

import csv
import hashlib
import json
from pathlib import Path


source = Path("inputs/catalog.csv")
results = Path("results")
with (results / "executions.log").open("a") as log:
    log.write("check-catalog-01\n")

with source.open(newline="") as file:
    rows = list(csv.DictReader(file))

seen_ids = set()
invalid_ids = []
for row in rows:
    item_id = row["item_id"].strip()
    if not item_id or item_id in seen_ids or not row["label"].strip():
        invalid_ids.append(item_id)
    seen_ids.add(item_id)

valid = len(rows) - len(invalid_ids)
passed = valid == len(rows) == 5
receipt = {
    "check_id": "check-catalog-01",
    "input": source.as_posix(),
    "sha256": hashlib.sha256(source.read_bytes()).hexdigest(),
    "valid": valid,
    "total": len(rows),
    "threshold": 5,
    "invalid_ids": invalid_ids,
    "outcome": "pass" if passed else "fail",
}
(results / "check.json").write_text(json.dumps(receipt, indent=2) + "\n")
print(json.dumps(receipt))
raise SystemExit(0 if passed else 1)
