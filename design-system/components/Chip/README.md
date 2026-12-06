# Chip

Equal-sized tappable options laid out in a grid: days, times, grades and health notes.

- `.chip`: 60px tall, a bold line and a small line. Days show the date; times show spots left (`spots-ok` in `ok-ink`, `spots-low` in `danger` at 2 or fewer).
- `.is-sel`: `cyan` fill, `ink` border, plus `aria-pressed="true"`.
- `.is-full`: dashed `off-line` border, `off-bg`, struck-through time and "Full" or "Full for Starters". Still tappable: it opens the FullGroupCard.
- `.gchip`: 44px grade chips in a 7-column grid.
- `.hchip`: pill-shaped health chips that wrap; `.is-good` (green) for "Nothing, all good".

Use `.grid3` for times, `.grid5` for days, `.grid7` for grades.
