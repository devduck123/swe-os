---
name: shape-project
description: Shape or challenge a new app idea or a big product direction, from the user's problem to a first build slice. Use before choosing a stack. Not for small, already-specified code changes.
metadata:
  title: Shape a project
  example: 'I want to build an AI meal planner for busy people. Use my SWE OS to shape it.'
---

# Shape a project

Turn an idea into a small, testable first version, and only then pick tools. Follow the [rules for every task](../README.md#rules-for-every-task).

## Steps

1. **Get the problem straight.** Answer these. Fill in what you can from context and mark guesses as assumptions. Ask the user only about answers that would change the direction.
   - Who exactly has this problem, and what do they do about it today?
   - What's painful about that workaround? If nothing is, there's no product.
   - What's the smallest change that would make their week better?
   - How will we know it worked? What result would make us stop?
2. **Challenge the idea.** Weigh it against what the user cares about: what they've told you, and for Tommy, [his list](../../profile/tommy.md#what-i-care-about). Name the weakest assumption plainly. Propose the cheapest way to test it before building: a spreadsheet, a fake door, five conversations, a manual version. It's fine to conclude that the idea needs no software, or that the AI part isn't the valuable part.
3. **Design the smallest valuable journey.** How the user arrives, the one core action, and how they know it worked. Include the empty state and the main error state. Assume a phone and a keyboard user. List the tempting extras you're leaving out.
4. **Derive the requirements from that journey.** Decide what data it stores, who it trusts, what it integrates with, its cost ceiling, and how much upkeep it can afford. If the product leans on a model, read [AI features](../../core/concerns/ai-features.md) now: whether a model is even the right tool, how you'll judge output quality, and the cost per use all shape the first version. Use the [concerns table](../../core/concerns/README.md#pick-the-concerns) to catch what's missing, like auth, personal data, or payments.
5. **Now pick the stack, and price it.** Start from [Defaults](../../profile/defaults.md) and anything the user already has. Prefer the fewest, simplest parts that carry the first version. For each part, say why it's there, what you left out, and what would make you add it. Then do the napkin math, sized to the project: users × actions per user per day × 30, for the audience you expect and for 10 times that, plus one bad month (a bot, a retry loop). Price each part at those numbers from its current pricing page, with the date, and name where its bill jumps. Eight friends need a few lines, not a table. Never invent free-tier numbers. [Performance and cost](../../core/guides/performance-and-cost.md) shows the method.
6. **Name the next step.** Usually it's the experiment from step 2 or the first build slice. The user agrees to the design before setup. If they decide to build, set the repo up with [start-project](../start-project/SKILL.md): the design and costs go in its `docs/design.md`, and the decisions in its `PROJECT.md`.

## Stop rules

- No framework or vendor names before step 5.
- Don't wait on a long questionnaire. Give useful reasoning with stated assumptions, then ask the one or two questions that matter most.
- Shaping alone doesn't authorize deploying, signing up for services, or spending money.

## Report

Keep it to about a page. Use these headings, and drop any that don't apply:

```
## The problem
Who, the painful situation, today's workaround.

## What I'd challenge
The weakest assumption, and a cheap way to test it.

## Success and stop signals

## First version
The journey, step by step. What's out of scope.

## Requirements
Only the ones that change the build.

## Design and cost
The parts and how a request flows through them. Each part and why, what's left out, and what would add it. What it costs at the expected audience and at 10 times it, with the math and dated sources.

## Next step
```
