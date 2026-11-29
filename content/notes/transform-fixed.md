---
title: The transform that trapped a modal
date: 2026-11-27
summary: A dialog's backdrop stopped at the edge of a table, because of a line of CSS that looked like it did nothing.
evidence: "Found in the running app after a refactor, and fixed in the fifteen places that used the animation."
---

After a refactor, the dialogs in a large app started looking broken. Their dark backdrop covered only part of the screen, and stopped neatly at the edge of a table.

## The setup

The app is a tool analysts use all day, full of wide tables and deep trees. Its dialogs used the usual pattern: a backdrop with `position: fixed`, sized to fill the window, which should cover everything whatever is scrolled where.

Instead, each backdrop measured itself against a box in the middle of the page.

## What fixed actually means

`position: fixed` usually means "relative to the window". That's only true while nothing above the element changes the rule.

> margin: a transform that moves nothing still changes what fixed means.

An element positioned with `fixed` is placed against its **containing block**. Normally that's the viewport. But if any ancestor has a `transform` other than `none`, that ancestor becomes the containing block instead, and the fixed element is positioned and sized against it. "Fill the window" quietly becomes "fill that ancestor".

It doesn't matter what the transform does. `translateY(0)` moves the element by nothing and still counts.

![A browser window with a table inside it. The table has transform: translateY(0). A dialog backdrop inside the table, meant to cover the whole window, covers only the table, because the table has become its containing block.](diagram:fixed-trap "The backdrop asked to fill its containing block. The transform made that the table, not the window.")

Several other properties have the same effect, so it's worth knowing the list: the separate `translate`, `rotate` and `scale` properties, `filter`, `backdrop-filter` and `perspective`, each with a value other than `none`; `will-change` naming any of them; and `contain` set to `paint` or `layout`.

## Why it broke

The cause was an entrance animation that slid content up into place. Something like this:

```css
@keyframes enter {
  from {
    transform: translateY(1rem);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}
```

The animation ended on `translateY(0)`, and that end state stayed on the element. The content looked exactly as it did before, but it now carried a transform, so every dialog opened inside it was trapped in its box.

The fix was to set the transform back to nothing once the animation was done. That fixed both symptoms at once, the short backdrop and the clipped edge. The same animation was used in fourteen other places, so the same trap was waiting in each of them, and those were fixed together.

## Finding it next time

When a fixed element is the wrong size, the cause is in one of its ancestors, not in the element. This walks up from the element and names the first ancestor that traps it:

```js
function trap(el) {
  const set = (value) =>
    value !== undefined && value !== "none";
  let node = el.parentElement;
  while (node) {
    const s = getComputedStyle(node);
    const props = [
      s.transform, s.translate, s.rotate, s.scale,
      s.filter, s.backdropFilter, s.perspective,
    ];
    if (
      props.some(set) ||
      /transform|translate|rotate|scale|filter|perspective/
        .test(s.willChange) ||
      /paint|layout|strict|content/.test(s.contain)
    ) {
      return node;
    }
    node = node.parentElement;
  }
  return null;
}
```

Run it in the console on the misbehaving element.

## What I took from it

- An animation's last frame is a style like any other. If it stays on the element, it can change layout long after the motion is over.
- "Does nothing" and "changes nothing" are different. `translateY(0)` moves nothing, and changed what `position: fixed` means for everything inside it.
- When one bug shows up in one place, search for the pattern behind it. Here it was fifteen places, not one.

This came from the [enterprise map and data tool](/work/map-tool).
