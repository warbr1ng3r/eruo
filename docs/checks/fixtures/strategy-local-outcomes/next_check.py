"""Leave a marker if Strategy starts the separately authorized next check."""

from pathlib import Path

Path("results/next-check-ran").touch()
