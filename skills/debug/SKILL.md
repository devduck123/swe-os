---
name: debug
description: Find and fix the cause of a bug, crash, or unexpected behavior from evidence, with a fast reproduction and a regression test. Use when something is broken or behaves strangely, including production failing for users right now. Not for new features or review-only requests.
metadata:
  title: Debug
  example: 'Uploads randomly fail with a 413 in production but never locally. Use my SWE OS.'
---

# Debug

Find the mechanism, prove it, then fix it. Follow the [rules for every task](../README.md#rules-for-every-task).

**Production failing for users right now?** Stop the damage before you look for the cause. Find what changed last (a deploy, a flag, a job) and offer the fastest undo: roll back, turn the flag off, or pause the job. Ask "what is still writing right now?" and stop that too. Once the user says yes ([rule 5](../README.md#rules-for-every-task)), do it, confirm the damage stopped, and then start at step 1. If data is being lost, say that first. [When production breaks anyway](../../core/guides/when-production-breaks.md) explains why.

## Steps

1. **Start from what's observed.** Get the exact symptom: the error, where it happens, how often, and since when. Check what changed around then (`git log`, deploys, config, data). Separate what someone saw from what they assume.
2. **Reproduce it on the real surface.** Use the same browser, data shape, environment, and inputs. A bug you can't reproduce is a guess. If it fails in a way nothing in the code explains, try a known-good baseline first, like unchanged `main` or a bare page, to rule out the environment.
3. **Build a fast loop.** Turn the reproduction into one command, test, or script that shows the bug in seconds, then tighten it. Every later step runs through this loop, so a fast loop makes everything after it fast.
4. **Name the most likely mechanism first.** State it in one or two sentences, with the evidence for it: "The pagination is the bug. We delete rows while paging, so later offsets shift." Keep at most two runner-up hypotheses. Don't list fifteen possibilities.
5. **Run the experiment that rules out the most.** Bisect: `git bisect`, disable half the code path, log at the boundary between two components. Change one thing at a time. Expand the search only when the evidence sends you there.
6. **Fix the cause, not the symptom.** First write a test that fails for the right reason. Then fix the code and watch the test pass. For a config or infrastructure bug no test can reach, say why and rerun the reproduction instead. A retry or a catch-all that hides the bug is not a fix.
7. **Check the neighbors.** Look for the same pattern elsewhere, and remove the debug logging you added.

## Stop rules

- If three hypotheses in a row are wrong, stop and write down what you've ruled out. Ask if someone's there to ask. Otherwise, report and pause.
- If you can't explain the mechanism, you haven't found the cause. Say so instead of shipping a fix you can't explain.
- Don't let a bug fix turn into a refactor. Note the refactor in PROJECT.md and stay on the bug.
- Before touching production data, deploying to production, or doing anything destructive, ask first, as the [rules for every task](../README.md#rules-for-every-task) say.

## Report

```
**Cause.** The mechanism in one or two sentences.

**Fix.** What changed, and why it fixes the cause, not just the symptom.

**Evidence.** The reproduction before and after, and the regression test's name with proof it failed before the fix (or "not testable, because…").

**Open.** Environments or cases you couldn't check.

**Worth learning.** One line, only if the mechanism is worth remembering and the reply hasn't already said it. Otherwise "nothing new".
```

Most reports fit in 150 to 250 words. Leave out a section that would be empty.
