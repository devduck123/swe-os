---
title: Accessibility
description: Can people use it with a keyboard, a screen reader, zoom, or less-than-perfect vision?
---

## Minimum bar

- Use native elements: `<button>` for actions, `<a>` for navigation, `<label>` tied to every input.
- Every control has an accessible name. Icon buttons need `aria-label` or visible text.
- Focus is visible, and the whole flow works with only a keyboard.
- Errors appear next to the field, in text, and are linked to it with `aria-describedby`.
- Text is at least 4.5:1 against what's behind it, large text 3:1, and a form field's edge and focus ring 3:1. Check every color pair you add, in every theme.
- Hover is a bonus, never the only way to find a control.
- Decorative art is hidden from screen readers (`aria-hidden="true"` or empty `alt`), and meaningful art gets a text alternative.
- Under `prefers-reduced-motion: reduce`, keep fades and drop movement, parallax, and looping animation. Anything that moves on its own for more than five seconds gets a pause control, whether it loops or repeats a few times, and delays count.
- Look at the rendered page. Source code alone can't tell you the focus order.

## When stakes rise

- Check 200% zoom.
- Make dynamic updates like "Saved" or new results announce themselves with a live region.
- Run an automated checker (axe), then do a manual keyboard pass. Tools find only part of the problems ([why](../guides/accessibility-in-practice.md)).
- Try the critical journey with a screen reader. Write down any barrier you can't fix yet.

## Common misses

- A `<div onClick>` that a keyboard can't reach.
- Placeholder text used as the only label.
- Color as the only signal for an error or status.
- A modal that doesn't trap focus or return it when it closes.

## Why, and more of what people miss

- [What a complete frontend feature includes](../guides/complete-frontend-features.md)
- [Accessibility in practice](../guides/accessibility-in-practice.md)
- [Accessibility is correctness](../principles.md#accessibility-is-correctness)
