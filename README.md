<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/brand/readme-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="docs/assets/brand/readme-light.svg">
  <img alt="Eruo logo" src="docs/assets/brand/readme-light.svg" width="320" height="80">
</picture>

Eruo helps you find competitions, compare their tracks, and research
open-ended tasks. It studies the brief, theory, and practical examples,
then compares approaches against the task's criteria. Once you choose a
direction, it writes a plan and updates it as you test your decisions.

[Website and Scout prompt builder](https://eruo.pages.dev/) · [Русская версия](README_ru.md) · [Agent Skills](https://agentskills.io/)

## Get started

Run this in your terminal and select your agent if prompted. The installer requires
Node.js 22.20 or newer and Git. The `-g` flag installs the skills for use
across your projects.

```sh
npx skills@1.11.0 add warbr1ng3r/eruo -g --skill eruo-scout eruo-explore eruo-solutions eruo-strategy --copy
```

Open the project where the research should go. Try this prompt.

> $eruo-scout Find upcoming online ML or product hackathons for a team of
> two. We have one weekend. Prefer public datasets and demos we can build
> without special hardware.

Build your own request with the [Scout prompt builder](docs/SCOUT_PROMPTS.md).
If you already have an event or track, [start from your choice](#find-a-hackathon-and-go-all-the-way-to-a-plan).

You can also write “Use eruo-scout” in your request. For manual setup,
installation in one project, or updates, see the
[installation guide](docs/INSTALLATION.md).

## How to use Eruo

Start with what you need today. Describe the outcome you want, include
any rules or deadlines you already know, and mention constraints that
could rule out an option, such as time, budget, or data access.

| What you want to do | Skill to start with |
| --- | --- |
| Find a competition or choose a track at an event you already know | [Scout](skills/eruo-scout/SKILL.md) |
| Understand a task, see how others solved it, and find evidence | [Explore](skills/eruo-explore/SKILL.md) |
| Add past competition solutions directly to the library | [Solutions](skills/eruo-solutions/SKILL.md) |
| Compare ways to solve a task, make a plan, or update one after a check | [Strategy](skills/eruo-strategy/SKILL.md) |

### Find a hackathon and go all the way to a plan

If Scout found candidates, reply with the competition you want. If you
already have an event, give Scout its official link or name to compare
the tracks. Scout checks the rules, dates, deliverables, judging, and
data access. You can ask it to stop after the shortlist or track review.

> $eruo-scout We picked this hackathon [official link]. Which tracks fit
> a two-person team with one weekend? Explain what each track requires,
> what data we can use, and how entries are judged.

**Once you choose a track, send one reply in the same chat.** Scout passes
the track to Explore. Explore researches it and automatically calls
Solutions to study past entries. Strategy uses those findings to compare
approaches and waits for your choice.

> I choose [track name]. Continue through comparison. Use eruo-explore
> to study the task, data, rules, and evaluation. Have eruo-solutions
> build a knowledge base. Aim for 3–5 comparable past tracks and several
> distinct solutions per track where available. Verify their ranks and
> scores, and read the relevant code.
>
> Then have eruo-strategy propose a baseline and 2–3 alternatives. Explain
> which past solutions inform each idea, what to adapt, and the first check
> to run with a split, metric, and success threshold. Wait for my choice.

If you chose the track outside Scout, start the same request with
`$eruo-explore` and provide the track name or official brief. The skill
names in the example show the sequence. A normal request to fully
research a selected track already triggers Solutions.

**After the comparison**, reply “Use option 2 and keep the baseline as
the control. Record the first check.” Strategy writes the plan once you
choose. You can also delegate the event, track, or approach selection.

### Research a question or task with Explore

Give Explore a brief, a link, or a question when you want to understand
the task before comparing approaches. It checks the starting facts,
studies methods and practical examples, and explains what applies to
your case. It saves the summary in `dossier.md` and the supporting
evidence in `evidence.md`.

> $eruo-explore We're entering the demand forecasting track [official
> link]. Research the task in depth. Focus on forecasting for products
> with little sales history and how to validate on future weeks.

Ask for more research in plain language. For example, “Find out how top
teams handled products with little or no sales history.”

### Collect and reuse competition solutions

Solutions picks past tracks that share the task, data, metric, or
validation setup. It checks official results, records places, awards
and published scores, and links available implementations to their
source revisions. It reads relevant code to explain which techniques
can transfer and records gaps when results or code are unavailable.
When the agent supports subagents, Solutions can assign historical
tracks to separate workers. Otherwise it collects them sequentially.

The library starts at `knowledge/solutions/index.md`. Strategy can use
it in this project in a new chat. Call `$eruo-solutions` directly when
you want to add more past tracks to the library.

### Turn research into a decision with Strategy

Start with Strategy when you want a comparison. It picks up the
research and library for the selected track. For a new task, it first
calls Explore, which also brings in Solutions for full competition
research.

Strategy explains the trade-offs, rates each option against your criteria,
and proposes a first check that could change the decision. After you pick
an approach or delegate the choice, `plan.md` records what to do first and
how to tell whether it worked.

> $eruo-strategy Use the saved forecasting research. Compare a seasonal
> baseline and a model that uses recent sales as features. Show the risks
> and propose a first check on held-out weeks. Wait for my choice.

Once you've chosen, reply with the roles you want each approach to play.

> $eruo-strategy Use the seasonal baseline as the control and gradient
> boosting as the challenger. Write plan.md for the comparison.

You can also start Strategy on a product decision outside a competition.

> $eruo-strategy Users of our analytics app drop off when asked to connect
> their first data source. Use brief.md to compare an onboarding demo with
> sample data and a guided setup. Propose how to measure activation and
> wait for my choice.

If you want to choose later in a new chat, ask Strategy to save the
numbered comparison. Then reopen the same project and give the track
name and your choice.

### Run the first check and keep the plan current

Ask Strategy to run a check when you're ready, or share the result of a
check you ran. It records the outcome in the plan and updates what to do
next. If a result puts the approach in doubt, ask it to compare alternatives
again or tell it which direction you want to try.

> $eruo-strategy Update plan.md from the forecasting check. On held-out
> weeks, boosting cut overall error from 18% to 16%, but error on new
> products rose from 21% to 24%. Compare that with the plan's criteria and
> update the next action.

If work is blocked, the next action tells you what will confirm you can
continue and which check to resume.

To pick up in a new chat, open the same project and name the
competition and track. Eruo finds the matching research or plan. If
several saved versions match, identify which one you want to use.

### See finished examples

- A browser challenge. The material is in Russian.
  [Research summary](docs/examples/webmcp-challenge-2026-open-web/dossier.md) ·
  [Plan](docs/examples/webmcp-challenge-2026-open-web/plan.md) ·
  [Browser check](docs/examples/webmcp-challenge-2026-open-web/check-04.md)
- A competition with several required tasks, from shortlist to a single
  submission plan. [OFC 2027 walkthrough](docs/examples/ofc-2027/README.md)

## Capabilities and verification limits

Use an agent that can read and write project files and search the web.
Installation was verified for Claude Code, Codex, Cursor, and OpenCode.
The full research-to-plan workflow was exercised in Codex.
