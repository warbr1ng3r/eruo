<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/brand/readme-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="docs/assets/brand/readme-light.svg">
  <img alt="Eruo logo" src="docs/assets/brand/readme-light.svg" width="320" height="80">
</picture>

Eruo helps your agent research open-ended tasks, hackathons, and competitions.
It reads the brief, studies theory, practical examples, and past winners,
then compares approaches against the task's criteria. Once you choose a
direction, it writes a plan and updates it as you test your decisions.

[Русская версия](README_ru.md) · [Agent Skills](https://agentskills.io/)

## Get started

Run this in your terminal and select your agent if prompted. The installer requires
Node.js 22.20 or newer and Git. The `-g` flag installs the skills for use
across your projects.

```sh
npx skills@1.11.0 add warbr1ng3r/eruo -g --skill eruo-explore eruo-strategy --copy
```

Open the project where the research should go. Try this prompt.

> Use eruo-strategy. Research this competition and suggest several approaches.
> Here are the rules: [link or brief].

Use `eruo-explore` for the research stage on its own. For project-local
installation, manual setup, updates, or removal, see the
[installation guide](docs/INSTALLATION.md).

## Working with a project

[Eruo Explore](skills/eruo-explore/SKILL.md) keeps detailed findings and
sources in `evidence.md` and writes a readable summary in `dossier.md`.
Ask it to expand the research in plain language, such as “Find more
competitions where a simpler approach won.”

[Eruo Strategy](skills/eruo-strategy/SKILL.md) uses the evidence to compare
options. Choose one, combine ideas, or bring your own. Strategy records your
choice in `plan.md` and updates the next steps as checks pass or fail.

See the [WebMCP Challenge example](docs/examples/webmcp-challenge-2026-open-web/dossier.md)
(in Russian) for the [evidence](docs/examples/webmcp-challenge-2026-open-web/evidence.md),
[plan](docs/examples/webmcp-challenge-2026-open-web/plan.md), and
[browser checks](docs/examples/webmcp-challenge-2026-open-web/check-04.md).

## Capabilities and verification limits

Use an agent that can read and write project files and search the web.
Installation was verified for Claude Code, Codex, Cursor, and OpenCode.
The full research-to-plan workflow was exercised in Codex.
