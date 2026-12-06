# HuSaiN Swimming Club

Calm, safe, fast. The design system behind the HuSaiN Swimming Club booking app: a phone web app where a parent in Kuwait books swim classes for children aged 5–17, from the home page to a Swim Pass, in about a minute.

Everything here was taken from the working prototype (`site/index.html`) and its brief (`CRAFTS.md`). Values are exact; nothing was invented.

## Who it is for

A parent on a phone with about 30 seconds and a toddler pulling their sleeve. Every decision serves that person:

- **One main button per screen**, always in the bottom action bar. Its label says what happens next ("Next: pick a class time", "Pay 90 KD").
- **Ask for as little as possible before paying**: a first name and an age for each child, then the parent's name and mobile. School, grade and health come after payment and can be skipped.
- **Show the saving before they pay**: the family discount appears on the Children screen as a meter and again in the Cart.
- **Every state says what to do next**: loading, full, declined.

## Voice and content

Plain, warm, short. Write like a coach talking to a parent at the poolside.

| Do | Don't |
| --- | --- |
| "Who's swimming?" | "Enter participant details" |
| "Add a first name so the coach knows who's who" | "Name is required" |
| "Your bank declined the payment. You were not charged." | "Transaction failed (error 402)" |
| "Join the waiting list (free)" | "Subscribe to availability notifications" |
| "Siblings save 10%. Three or more save 15%." | "Multi-enrolment discount applies" |

- Headings are questions or instructions, sentence case, ending with "?" or "." only when it reads naturally.
- Eyebrows are UPPERCASE, two or three words ("MEET THE TEAM", "1 · CHOOSE A PLAN").
- Money is in Kuwaiti dinars, written `50 KD` (number, space, KD), up to three decimals when needed.
- Times are `4:00 PM`; ranges use an en dash: `4–9 PM`, `ages 5–17`, `Sun–Thu`.
- Use the middle dot ` · ` to join short facts: "Month pass · Winter season".
- Reassure at the moment of worry: "Only the coach and lifeguard see this." under a health note; "You'll only be charged once." under Pay.

## Colour

Three families, each with one job. Pull them from `tokens.css`; never paste hex values.

- **Deep water (navy)**: `navy`, `navy-2`, `on-navy`, `on-navy-muted`. The hero, the payment summary, the Swim Pass. Same in both themes, so the brand moments always look the same.
- **Action (cyan)**: `cyan` is the only colour that means "tap here": the primary button, a selected chip, the progress bar, the focus ring. Text on it is always `on-cyan` (navy). When cyan has to be text on a light card, use `cyan-ink`.
- **Reward (coral)**: `coral` and its tints mean "you saved money" and nothing else. The discount meter, the reward card, the "Save 10 KD" badge. Don't use coral for errors.
- **Ground**: `bg` for the page, `surface` for cards, `line` / `line-strong` for borders, `ink` / `muted` / `faint` for text.
- **States**: `danger*` for errors, `ok-*` for success and open spots, `off-*` for full or unavailable, `disabled-*` for a primary button that cannot be pressed yet.
- **Gold** only frames photos.

Every text pairing meets 4.5:1 in both themes. A selected control is shown three ways (cyan fill, `ink` border, `aria-pressed`), never by hue alone. A full slot is dashed and struck through as well as grey.

## Type

One family: **Plus Jakarta Sans** (Google Fonts, weights 400–800), falling back to the system UI font.

- Headings are heavy: 800 weight with slightly tight tracking (`-0.02em`). `h1` (26px) once per screen, `h2` (24px) for home sections, `hero` (38px) only on the hero.
- Body text is 15px at 1.5. Inputs are 17px so phones don't zoom in.
- Every number that changes (prices, totals, counts) uses `font-variant-numeric: tabular-nums`.
- Eyebrows: 12px, 800, `0.12em` tracking, uppercase, `cyan-ink`.

## Layout and spacing

- One phone-width column, at most `column-max` (480px), centred. Side gutter `space-20`, or the safe-area inset if larger.
- A sticky top bar (back button, step title, "Step 2 of 5", a cyan progress bar) and a fixed bottom action bar holding the one primary button.
- Gaps come from the spacing scale: `space-10` inside a section, `space-16`–`space-18` between blocks, `space-24` between numbered steps, `space-32` between home sections.
- Choices are grids of equal chips: 3 columns for times, 5 for days, 7 for grades.

## Shape and depth

- Rounded and friendly: `radius-sm` (14px) for controls, `radius-md` (16px) for the main button, `radius-lg` (20px) for cards, `radius-pill` for pills and badges.
- Borders, not shadows. Cards have a 1px `line` border; interactive controls a 2px `line-strong` border that turns `ink` when selected.
- Only two shadows: `shadow-primary` (a cyan glow under the main button) and `shadow-photo`.
- Tap targets are at least `tap-min` (44px); main buttons `button-height` (56px).

## Motion

Small and purposeful, and all of it stops under `prefers-reduced-motion`.

- `up`: new content slides up 12px and fades in (0.3s).
- `pop`: rewards and success marks scale in with a small overshoot (0.5s).
- `wave`: the hero's bottom edge drifts sideways (9s loop).
- `ripple`: rings around the success tick.
- `pulse` on skeletons and `spin` on the spinner while loading.

## Iconography

20 line icons on a 24px grid: 2.2px stroke, round caps and joins, no fill, drawn in `currentColor` so they take the text colour. Shown at 16–22px. The SVG files in **Icons** are drawn in `ink` (#031B29) for previews; inline them in the app with `stroke="currentColor"`. Icons always sit beside a word, never alone, except the back button (which has an `aria-label`).

## Logo

There is no drawn logotype yet. The mark is the **wave** icon in navy on a 38px `cyan` tile with `radius-xs` corners, next to "HuSaiN Swimming Club" in 16px / 800. See **Logos**. Write the name exactly so: capital H, S and N in "HuSaiN".

## Imagery

Real people, warm and bright: coaches and lifeguards by the pool, children in the water. Team photos get a soft navy fade at the bottom, a thin `gold` inner frame and white caption text. The team photo in **Photos** is a placeholder; swap in a real club photo before going live.

## Signature moments

- **Discount meter**: three bars (1 child, 2 children 10% off, 3+ 15% off) that fill cyan, then coral, as children are added.
- **Reward card**: a coral card with bubbles: "Family discount unlocked! You save 12 KD".
- **Swim Pass**: a navy ticket per child with a cyan stripe, notches and a dashed tear line, the child's name large, and their group pill.

## Not synced

- The prototype is plain HTML and JavaScript with no component library, so there is no JavaScript bundle. The components here are the prototype's CSS classes (`components/bundle.css`) with static previews of their markup.
- Plus Jakarta Sans is loaded from Google Fonts; no font files are stored.
- The design references (Dribbble, Mobbin and stock photos in `references/`) belong to others and are not included.
- `font` (the CSS stack variable) became `type.families.sans`. Layout helpers (`.stack`, `.row`, `.g8` …) are kept in the stylesheet but not documented as components.
