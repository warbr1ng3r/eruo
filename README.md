<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/brand/readme-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="docs/assets/brand/readme-light.svg">
  <img alt="Eruo logo" src="docs/assets/brand/readme-light.svg" width="320" height="80">
</picture>

Eruo helps you find competitions, compare their tracks, and research
open-ended tasks. It studies the brief, theory, and practical examples,
then compares approaches against the task's criteria. Once you choose a
direction, it writes a plan and updates it as you test your decisions.

[Русская версия](README_ru.md) · [Agent Skills](https://agentskills.io/)

## Get started

Run this in your terminal and select your agent if prompted. The installer requires
Node.js 22.20 or newer and Git. The `-g` flag installs the skills for use
across your projects.

```sh
npx skills@1.11.0 add warbr1ng3r/eruo -g --skill eruo-scout eruo-explore eruo-strategy --copy
```

Open the project where the research should go. Try this prompt.

> $eruo-scout Upcoming online hackathons for a team of two with two weekends.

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

Reply in the same chat. You can simply say “I’ll take the accessibility
track” or “Start with option 1 and borrow the comparison method from
option 3.” You can also propose your own approach.

If you already picked an event, start at its tracks by giving Scout the
name or the official link. To stop after getting a shortlist, a track
review, or the research, say so in your request.

> $eruo-scout Review all tracks at [event link]. We have two people and one
> weekend. Tell me what the judges expect and which tracks fit us. Just
> compare the tracks.

You can delegate any of the decisions. To get a plan without replying at
each step, ask Scout to choose the competition, track, and approach.

> $eruo-scout Find an online hackathon a team of two can enter in one weekend.
> Choose the event, track, and starting approach for us and write plan.md.
> Prefer public rules and an idea we can test in a few hours.

### Research a question or task with Explore

Give Explore a brief, a link, or a question. It checks the starting facts,
looks at theory and practical examples, and studies past competition
entries when relevant. It looks for approaches that worked, where they
failed, and which findings apply to your situation. Start with `dossier.md`
for the readable summary. Open `evidence.md` when you want the details or
the sources behind a claim.

> $eruo-explore Research ways for a volunteer repair café to manage its
> walk-in queue. We have two volunteers and one shared tablet. Look at
> what similar events tried and what we could test in one afternoon.

Ask for more research in plain language. For example, “Add examples of
events that managed the queue on paper, and check what happened when
several visitors arrived together.”

### Turn research into a decision with Strategy

Start with Strategy if you already have research or want the agent to
research and compare options in one request. With a fresh task, Strategy
uses Explore first. With existing research, point Strategy to the saved
summary or evidence when you want it to use a specific study.

Strategy explains the trade-offs, rates each option against your criteria,
and proposes a first check that could change the decision. After you pick
an approach or delegate the choice, `plan.md` records what to do first and
how to tell whether it worked.

> $eruo-strategy We need to search 500 help articles locally on a laptop.
> We have a day to build a baseline. Research and compare approaches, give
> me a first check for each, and wait for my choice before writing the plan.

If you want to choose later in a new chat, ask Strategy to save the
numbered comparison. Then give the saved file's path and your choice.

### Run the first check and keep the plan current

Ask Strategy to run a check when you're ready, or share the result of a
check you ran. It records the outcome in the plan and updates what to do
next. If a result puts the approach in doubt, ask it to compare alternatives
again or tell it which direction you want to try.

> $eruo-strategy Update our repair café plan. Intake averaged four minutes
> against our two-minute target. Record the result and propose the next
> check we can do with one tablet.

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
