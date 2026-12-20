# Install Eruo

[Русский](INSTALLATION_ru.md) · [README](../README.md)

Eruo needs an agent that can search the web and read and write files in the
project. The `npx` installation method requires Node.js 22.20 or newer and Git.

## Install from GitHub

Open a terminal in the project where you want to use Eruo and run:

```sh
npx skills@1.11.0 add warbr1ng3r/eruo --skill eruo-scout eruo-explore eruo-solutions eruo-strategy --copy
```

Select your agent when prompted. To specify it up front, add `--agent`
followed by its identifier, such as `codex`. Add `-g` to install for all your
projects. The default scope is the current project.

To reproduce a run or stay on a specific [release tag](https://github.com/warbr1ng3r/eruo/tags),
append the tag to the repository name. For example:

```sh
npx skills@1.11.0 add warbr1ng3r/eruo@v1.1.0 --skill eruo-scout eruo-explore eruo-strategy --copy
```

Use the same tag to reinstall that version, or specify another tag to
switch versions. The untagged command follows the repository's default
branch. See the [installer reference](https://github.com/vercel-labs/skills/blob/main/docs/commands.md#source-formats).

## Install from a local checkout

```sh
git clone https://github.com/warbr1ng3r/eruo.git
```

From your target project, run the same installation command with the absolute
path to the checkout in place of `warbr1ng3r/eruo`. To install by hand, copy
the complete `skills/eruo-scout`, `skills/eruo-explore`,
`skills/eruo-solutions`, and `skills/eruo-strategy` directories into your
agent's skill directory. Keep them side by side for skill handoffs.

If your agent lists both a project and a user copy of the same skill, choose
the intended path or use the explicit-path prompt below. Codex lists
same-name installs separately. Eruo follows sibling skills from the selected
installation. Scout can shortlist or review tracks on its own, and Strategy
can compare approaches from saved evidence without Explore.
[Codex skill discovery](https://learn.chatgpt.com/docs/build-skills#where-codex-loads-local-skills)

## Open a skill explicitly

If your agent does not discover Eruo by name, give it the actual path and your
task:

> Read `/path/to/skills/eruo-strategy/SKILL.md` and follow its instructions.
> Research this competition using the supplied brief: [link or text].

Use `eruo-scout/SKILL.md` to find competitions or compare tracks.
Use `eruo-explore/SKILL.md` for the research.
Use `eruo-solutions/SKILL.md` to build or extend a solution library.

## Update and removal

To update, rerun the installation command for the same scope and agent. If you
installed by hand, update the checkout and copy the folders again. Keep a backup
of any local edits before updating or removing copied folders.

To remove the Eruo skills from the current project, run this command.

```sh
npx skills@1.11.0 remove eruo-scout eruo-explore eruo-solutions eruo-strategy
```

Add `-g` to remove a global installation. If you installed by hand, remove
the folders you copied.
