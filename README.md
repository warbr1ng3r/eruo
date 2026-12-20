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
| Build or extend a library of scored competition solutions | [Solutions](skills/eruo-solutions/SKILL.md) |
| Compare ways to solve a task, make a plan, or update one after a check | [Strategy](skills/eruo-strategy/SKILL.md) |

### Find a hackathon and go all the way to a plan

Give Scout your criteria, as in the example above. By default, it takes you
through the full workflow and waits for your choice at each of three steps.

1. **Competition.** Scout checks what is open, who can enter, and the
   deadlines. It ranks the matches for your criteria and saves them in
   `shortlist.md`. Reply with the competition you want.
2. **Track.** Scout shows every official track, what to submit, how judging
   works, and plausible ways to approach it. It gives its assessment of
   each track in `tracks.md`. Reply with the track you want investigated.
3. **Approach.** Explore researches the chosen track. Strategy then compares
   approaches and suggests a first check for each. Choose a direction and
   Strategy writes `plan.md`.

Reply in the same chat with your choice, such as “Take the demand
forecasting track” or “Start with option 1 and test option 3 against it.”
You can also propose your own approach.

If you already picked an event, start at its tracks by giving Scout the
name or the official link. To stop after getting a shortlist, a track
review, or the research, say so in your request.

> $eruo-scout Review all tracks at [official event link]. We can build a
> web demo or train a tabular model, and we have one weekend. For each
> track, show what the judges expect, what data we can use, and what we
> could deliver. Stop after the track review.

You can delegate any of the decisions. To get a plan without replying at
each step, ask Scout to choose the competition, track, and approach.

> $eruo-scout Find an online hackathon where two developers can build a
> demo in one weekend using public data. Choose the event, track, and
> starting approach for us, then write plan.md.

### Research a question or task with Explore

Give Explore a brief, a link, or a question. It checks the starting facts,
looks at theory and practical examples, and studies past competition
entries when relevant. It looks for approaches that worked, where they
failed, and which findings apply to your situation. Start with `dossier.md`
for the readable summary. Open `evidence.md` when you want the details or
the sources behind a claim.

> $eruo-explore We're entering a demand forecasting competition. The rules
> and scoring metric are in track.md. Find how top teams approached similar
> competitions, what to use as a baseline, and how to split the data by
> time so future sales don't leak into training.

Ask for more research in plain language. For example, “Find out how top
teams handled products with little or no sales history.”

### Collect and reuse competition solutions

Ask Explore to research a track and collect a reusable library. It opens
Solutions to check comparable leaderboards, record scores and locate the
corresponding code. Solutions can assign historical tracks to separate
workers. The library starts at `knowledge/solutions/index.md` and keeps
cards linked to source code at recorded revisions.

> $eruo-explore Research the track in track.md and collect a library of
> scored solutions from comparable competitions.

> $eruo-strategy Use the project solution library for the new ML track
> in next-track.md. Find relevant code and propose two hypotheses with
> checks on our validation split.

Use Solutions directly when you want to add historical tracks to the
library. Strategy can reopen the library from a new chat.

### Turn research into a decision with Strategy

Start with Strategy if you already have research or want the agent to
research and compare options in one request. With a fresh task, Strategy
uses Explore first. With existing research, point Strategy to the saved
summary or evidence when you want it to use a specific study.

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
numbered comparison. Then give the saved file's path and your choice.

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

To pick up later, open the same project and point to the saved `plan.md`
or `dossier.md` you want to continue from. Use the actual path from the
earlier reply if you have several studies in the same project.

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
