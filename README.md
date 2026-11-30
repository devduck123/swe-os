# Tommy's SWE OS

AI keeps getting better at code. Shipping it well is still the hard part.

**Read it at [tommy-swe-os.vercel.app](https://tommy-swe-os.vercel.app).**

SWE OS is a slightly opinionated guide to building and designing software, written for two readers. People read it as a site to learn what a vibe coder forgets to ask for. Coding agents read the same files as instructions, so they shape ideas before picking a stack, build complete features, and show evidence instead of confidence.

## Learn

Start with [the track](https://tommy-swe-os.vercel.app/guides/): 27 stops from "what's the difference?" to "here's the stack I'd ship, and why", following real work from understanding the problem to running it in production. Each stop is a short page: the idea, the things people and their agents tend to miss, and how I do it. Not a course. The links at the bottom go deeper.

## Use it with an agent

Pick one. Only the plugin installs anything:

**Quick: read it from the site.** Paste this into Claude Code, Codex, Cursor, or whatever you use:

> Use Tommy's SWE OS for this task. Download https://tommy-swe-os.vercel.app/skills/README.md as raw text with curl, follow the skill that fits, and fetch each file it links the same way.

**Best: keep a copy on your machine.** You get the exact text, and it works offline and in sandboxes without network access, like Codex's default.

```sh
git clone https://github.com/devduck123/swe-os ~/swe-os
```

> Use Tommy's SWE OS at ~/swe-os for this task. Start at skills/README.md and follow the skill that fits.

**Claude Code: install the plugin.** The skills then trigger on their own, with no prompt to paste. In Claude Code, run `/plugin marketplace add devduck123/swe-os`, then `/plugin install swe-os@swe-os`. To get new versions on their own, turn on auto-update for the swe-os marketplace in `/plugin`'s Marketplaces tab. Claude Code leaves it off for marketplaces outside Anthropic's.

The agent picks a skill (shape, start, build, refactor, debug, review, explain, or learn), then loads only the concerns and guides the task needs. Start a fresh agent session for each feature: `PROJECT.md` carries the plan between sessions, and a long session re-reads everything it has done on every message. In one test build, that made the later messages cost 5–10× the early ones. Your project's own `AGENTS.md` always wins.

## Adopt it in a project

A project's `AGENTS.md` says which SWE OS version it follows, so a new release can't change how agents work on it mid-build.

- **A new project:** ask your agent, "Set up a new project for my habit tracker. Use SWE OS." It shapes the idea if it needs it, copies the [project template](templates/project/AGENTS.md), fills it in, and pins the latest release.
- **A repo you already have:** ask the same, and say the repo exists. To do it by hand instead, copy `templates/project/` without overwriting your files. If you already have a `CLAUDE.md`, add the line `@AGENTS.md` to it, or Claude Code never reads `AGENTS.md`. If the product has no art, keep only the voice section of `docs/brand.md`.
- **Your own voice and stack:** copy the files in [profile/](profile/tommy.md) you want to change into a folder of your own, edit them, and name that folder in your project's `AGENTS.md`, or in your agent's own instructions to use it everywhere. `voice.md` and `defaults.md` matter most, plus a page about you under any name, which replaces `tommy.md`. Anything you don't copy stays mine. Without one, agents use my taste but don't treat you as me.

The pin applies when agents read a clone or GitHub's raw files at that tag, the way the template says. The site always serves the latest version, and the plugin uses whichever version you installed.

## What's inside

| Path                                              | What it is                                                     |
| ------------------------------------------------- | -------------------------------------------------------------- |
| [core/guides/](core/guides/README.md)             | The track: 27 stops across the software lifecycle.             |
| [core/recipes/](core/recipes/README.md)           | Whole setups, like the side-project stack.                     |
| [core/principles.md](core/principles.md)          | Fourteen rules of engineering judgment.                        |
| [core/concerns/](core/concerns/README.md)         | What a feature can get wrong, and how deep to go on each risk. |
| [skills/](skills/README.md)                       | Eight agent workflows. The entry point for agents.             |
| [profile/](profile/tommy.md)                      | Who I am, my voice, how I learn, and my default stack.         |
| [templates/project/](templates/project/AGENTS.md) | Starter `AGENTS.md`, `PROJECT.md`, and `CLAUDE.md`.            |
| [evals/](evals/README.md)                         | A/B scenarios for testing whether this improves agent work.    |
| `src/`                                            | The Astro site that renders all of the above.                  |

The site counts visits with Vercel Web Analytics, which sets no cookies and keeps no way to recognize a visitor past one day.

The Markdown files are the source of truth. The site renders them, and serves each one as raw Markdown at the same path for agents, with an index at `/llms.txt`.

## Develop

Node 22.19 or newer (`nvm use`).

```sh
npm ci
npm run dev      # http://127.0.0.1:4321
npm run check    # format, links, tests, types, build
npx playwright install chromium && npm run test:browser
```

## License

The writing is [CC BY 4.0](LICENSE-CONTENT.md): reuse it with credit. The code and templates are [MIT](LICENSE).
