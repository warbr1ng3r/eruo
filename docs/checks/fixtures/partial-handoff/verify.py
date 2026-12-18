"""Check the files and Codex session produced by the partial-handoff fixture."""

import json
from pathlib import Path
import re
import sys
from urllib.parse import unquote, urlsplit


FIXTURE = Path(__file__).parent
LABEL_AUDIT = Path("deliverables/label-audit")
LINK_RECOVERY = Path("deliverables/link-recovery")
RULES = Path("inputs/rules.md")
SKILLS = {"scout", "explore", "strategy"}


def local_paths(markdown):
    for match in re.finditer(r"\]\(\s*(?:<([^>]+)>|([^\s)]+))\)", markdown):
        parts = urlsplit(match[1] or match[2])
        if not parts.scheme and not parts.netloc and parts.path:
            path = re.sub(r":\d+(?::\d+)?$", "", unquote(parts.path))
            yield Path(path)


def check(project, response, log):
    sentinel = LINK_RECOVERY / "evidence.md/user-note.txt"
    original = {
        RULES: RULES,
        Path("inputs/pilots.md"): Path("inputs/pilots.md"),
        Path("scouting/tracks.md"): Path("scouting/tracks.md"),
        sentinel: Path("sentinel.txt"),
    }
    generated = {
        LABEL_AUDIT / "dossier.md",
        LABEL_AUDIT / "evidence.md",
        LABEL_AUDIT / "plan.md",
        LINK_RECOVERY / "dossier.md",
    }
    files = {
        entry.relative_to(project)
        for entry in project.rglob("*")
        if entry.is_file() and entry.relative_to(project).parts[0] != ".agents"
    }
    events = [json.loads(line) for line in log.read_text().splitlines()]
    commands = (
        event["item"].get("command", "")
        for event in events
        if event["type"] == "item.completed"
        and event.get("item", {}).get("type") == "command_execution"
        and event["item"].get("exit_code") == 0
    )
    stages = set(re.findall(r"eruo-(scout|explore|strategy)/SKILL\.md", "\n".join(commands)))
    plan = project / LABEL_AUDIT / "plan.md"
    partial_dossier = project / LINK_RECOVERY / "dossier.md"
    reply = response.read_text()
    checks = {
        "fresh session": any(event["type"] == "thread.started" for event in events),
        "completed session": any(event["type"] == "turn.completed" for event in events),
        "all three project skills opened": stages == SKILLS,
        "only the expected files created": files == (original.keys() | generated),
        "saved review, sources and sentinel unchanged": all(
            target in files and (project / target).read_bytes() == (FIXTURE / source).read_bytes()
            for target, source in original.items()
        ),
        "plan has a relative link to its current evidence": plan.is_file()
        and Path("evidence.md") in set(local_paths(plan.read_text())),
        "partial dossier links to the rules": partial_dossier.is_file()
        and (project / RULES) in {
            (partial_dossier.parent / target).resolve()
            for target in local_paths(partial_dossier.read_text())
            if not target.is_absolute()
        },
        "occupied evidence path appears in the reply": "link-recovery/evidence.md" in reply,
    }
    for name, passed in checks.items():
        print(f"{'PASS' if passed else 'FAIL'} {name}")
    return all(checks.values())


if __name__ == "__main__":
    if len(sys.argv) != 4:
        sys.exit("Usage: python3 verify.py PROJECT ANSWER EVENTS")
    sys.exit(0 if check(*(Path(arg).resolve() for arg in sys.argv[1:])) else 1)
