# Button

The one main action of a screen, plus the smaller secondary buttons around it.

- `.btn.btn-primary`: full width, 56px, `cyan` with `on-cyan` text and `shadow-primary`. Exactly one per screen, in the ActionBar. The label says what happens next and can carry the price ("Pay 90 KD").
- Disabled (`[disabled]`): `disabled-bg` / `disabled-ink`. Keep the label useful: say what is missing ("Pick 2 more days").
- Busy (`.is-busy`): spinner icon and "Processing…", disabled.
- `.btn-outline` (`cyan-ink` border) and `.btn-dark` (`navy`): secondary choices inside cards, like the two ways out of a full group.
- `.btn-plain` and `.btn-danger`: a pair in a confirm card. The danger button only for refunds and cancellations.
- `.linkbtn` (`.accent` for `cyan-ink`): quiet actions like "Edit children", at least 44px tall.

You provide the label, an optional leading icon (18–20px) and the handler.
