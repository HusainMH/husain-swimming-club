# DiscountMeter

The family-discount meter on the Children screen: three bars that fill as children are added.

`.meter-card` holds an icon, a status message and three `.bar` steps (1 child, 2 children 10% off, 3+ 15% off). With one child the first bar is `cyan` (`.c`) and the message invites a second. Once a discount unlocks, add `.on` (`coral-card`, `coral-line`) and fill bars with `coral` (`.r`). The message has `role="status"`.
