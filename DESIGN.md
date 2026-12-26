# 4wordtech design system

**Idea:** software as something you can take apart. A quiet, warm page carries precise line drawings, and the hero stack explains the business: five layers, one team. Style reference: Dribbble shot 28011489 (Hickory concept by Naimur Rahman). We borrow the language, never its artwork or copy.

## Color
| Token | Value | Use |
| --- | --- | --- |
| `canvas` | #FCFBF8 | Page |
| `sand` | #F1EFE9 | Alternate bands |
| `ink` | #16130F | Text, primary buttons |
| `mute` | #69645A | Secondary text |
| `coal` | #242019 | Closing band, footer, one dark panel per page |
| `iris`, `sky`, `sage`, `amber` | pale | Accents. `-wash` for grounds, the plain token for marks and selected states. Never for text |

Iris is a softened form of the brand cobalt, and leads. The other three only separate things that sit side by side (layers, services, phases).

## Type
Host Grotesk at 400 and 500. No bold headlines. DM Mono (`.label`) for data, units and UI captions only.
Classes: `t-mega`, `t-1`, `t-2`, `t-3`, `t-4`, `t-lead`, `t-cap`, `label`.

## Shape
Square corners (2 to 3px), 1px hairlines, no drop shadows. Interface cards are the exception: 9px corners with a pale frame, so they read as product. `.frame` adds corner handles, `.folder` cuts the tab, `.cell` is the halftone timeline cell.

## Drawings
`src/components/iso`: `kit.tsx` has the primitives (Box, Can, planes, halftone Dots), `Stack.tsx` the five layers, `Art.tsx` every other scene. Thin warm-grey lines, white faces, one accent per drawing.

## Blender renders
Used as two-tone halftone prints behind the demos and in the closing band. Never in full color. Rebuild with `3d/build.py` then `3d/prints.py`.

## Motion
Every entrance is timed, plays once and ends fully solid. Nothing is tied to scroll position.

- **Mechanism:** a `data-rv` block keeps its children paused until `MotionRoot` adds `data-in`. Outside such a block the same classes play on load.
- **Order:** drawing or panel, headline word by word, body copy, then buttons.
- **Classes:** `.w` word, `.f` rise and fade, `.fade`, `.wipe`, `.pop`, `.draw` line drawing, `.lay` stack layer, `.fan` folders, `.stagger` children in turn.
- **Timing:** use `delay(block, part)` from `components/ui`. Easing is `--out` for entrances and `cubic-bezier(0.65,0,0.15,1)` for things that travel.
- **Changes in place:** old copy leaves in 150ms before new copy arrives. The highlight slides between labels.
- **Header:** always visible, so the back-to-top button stays in reach. The footer fills the space below it.
- **Limits:** the word list can be paused. Without JavaScript or with reduced motion, everything is visible.
