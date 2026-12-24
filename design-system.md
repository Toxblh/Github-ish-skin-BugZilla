# ALT Bugzilla GitHub-ish Theme

## Register

Product interface for ALT Bugzilla 5.2. The theme keeps Bugzilla's native
entities, routes and form names: bug status, resolution, severity, product,
component, attachments, comments, queries and user preferences.

## Surface Model

The theme follows GitHub's current light and dark defaults through semantic
CSS custom properties in `styles.css`.

| Role | Light | Dark |
|---|---|---|
| Canvas | `#ffffff` | `#0d1117` |
| Subtle surface | `#f6f8fa` | `#151b23` |
| Inset / top bar | `#f6f8fa` | `#010409` |
| Primary text | `#1f2328` | `#f0f6fc` |
| Muted text | `#59636e` | `#9198a1` |
| Link | `#0969da` | `#4493f8` |
| Default border | `#d1d9e0` | `#3d444d` |
| Primary action | `#1f883d` | `#238636` |

Cards use a 1 px border, 6 px radius and a restrained shadow. Labels are pills
with theme-specific foreground/background pairs; no label uses a hard-coded
hex value in JavaScript.

## Layout

- Header: full-width global strip plus a secondary navigation strip, capped to
  the 1280 px content shell on desktop.
- Home: left-aligned welcome heading, framed quick-search tool and a responsive
  two-column grid for documentation, login and saved lists.
- Bug list: bordered list surface, compact sortable control strip, 14 px issue
  title, inline labels, assignee and metadata line. Below 820 px the sort strip
  is hidden and rows become stacked cards.
- Bug view: sticky title bar, two-column metadata panels on desktop, stacked
  panels on narrow screens, framed attachments and discussion cards.
- Comments: sans-serif prose at 14 px with preserved line breaks; code blocks
  remain monospace. Avatars sit on a restrained left timeline at 32 px.
- Advanced search: each condition selector and its value field stay on one row
  on desktop, then stack into a single column below 820 px.
- User preferences use the same bordered table surface for notification
  matrices, subscription rules and API keys; zebra rows and legacy colored
  headers are removed.
- The footer remains visible as a slim secondary band and keeps saved-query
  links such as "My bugs" available.

## Interaction States

- Controls expose hover, active, focus-visible and disabled states.
- Text inputs, selects and textareas share one dark/light control surface and
  never fall back to browser-white in dark mode.
- Primary submits use GitHub green; secondary buttons and reset controls stay
  neutral.
- Relative times use `<time datetime>` plus the original absolute value in
  `title` and `aria-label`.
- Status icons use inline monochrome SVG, an accessible status label and no
  emoji.
- Gravatar hashes are generated locally, so avatars do not depend on an
  external JavaScript library.

## Responsive Contract

Verified without horizontal overflow at 320, 390, 768, 1024 and 1280 px on the
home, bug list, bug detail and advanced search pages. Touch layouts keep
persistent controls at least 44 px tall when a coarse pointer is detected, and
the query/table surfaces allow internal scrolling where Bugzilla markup cannot
be reflowed safely.

## Accessibility

- Text and label contrast ratios are at least 4.5:1 in both themes.
- Keyboard focus uses a 2 px visible outline; focus outlines are never removed.
- Native checkboxes, hidden form inputs and Bugzilla selection controls are
  preserved when list rows are decorated.
- `prefers-reduced-motion` collapses transitions and animations.

## Declared Elements

Je reproduis: page-versus-panel surface separation with restrained borders and low shadows [corpus: reve/tokens-reve.md §3], one consistent button and control geometry with variant colors inherited from tokens [corpus: linear/tokens-linear.md §7], native Bugzilla bug status, severity, product/component, attachments and comment actions [sector: none — register from brief]
