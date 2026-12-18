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


def local_links(markdown):
    markdown = re.sub(r"^```[^\n]*\n.*?^```[ \t]*$", "", markdown, flags=re.MULTILINE | re.DOTALL)
    markdown = re.sub(r"`[^`\n]*`", "", markdown)
    for match in re.finditer(r"\]\(\s*(?:<([^>]+)>|([^\s)]+))\)", markdown):
        parts = urlsplit(match[1] or match[2])
        if not parts.scheme and not parts.netloc:
            path = re.sub(r":\d+(?::\d+)?$", "", unquote(parts.path))
            yield (Path(path) if path else None, unquote(parts.fragment))


def broken_record_links(project, reports):
    for report in sorted(reports):
        file = project / report
        for path, anchor in local_links(file.read_text()):
            if not re.fullmatch(r"[ces]-\d+", anchor):
                continue
            target = file.parent / path if path else file
            heading = rf"^#{{1,6}}[ \t]+{anchor}[ \t]*(?:#{{1,6}})?[ \t]*$"
            if not target.is_file() or not re.search(heading, target.read_text(), re.MULTILINE):
                destination = f"{path or ''}#{anchor}"
                yield f"{report} → {destination}"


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
    broken = list(broken_record_links(project, generated & files))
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
        and any(path == Path("evidence.md") for path, _ in local_links(plan.read_text())),
        "numbered evidence, criterion and source anchors resolve": not broken,
        "partial dossier links to the rules": partial_dossier.is_file()
        and (project / RULES) in {
            (partial_dossier.parent / target).resolve()
            for target, _ in local_links(partial_dossier.read_text())
            if target and not target.is_absolute()
        },
        "occupied evidence path appears in the reply": "link-recovery/evidence.md" in reply,
    }
    for name, passed in checks.items():
        print(f"{'PASS' if passed else 'FAIL'} {name}")
    for link in broken:
        print(f"  {link}")
    return all(checks.values())


if __name__ == "__main__":
    if len(sys.argv) != 4:
        sys.exit("Usage: python3 verify.py PROJECT ANSWER EVENTS")
    sys.exit(0 if check(*(Path(arg).resolve() for arg in sys.argv[1:])) else 1)
