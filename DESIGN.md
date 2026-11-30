# مصاريف البيت — Design system

Light, calm, one accent. The interface is built like an inset-grouped iOS app and carries one signature element: the **lattice meter** (a row of 20 square cells, like a mashrabiya screen) that fills cell by cell as money is spent.

## Principles
1. **One number first.** Each tab opens on the figure that answers its question: left to spend this month (Home), how much of the salary plan is carried out (Salary lines), the adherence score (Plan), net spending (Report).
2. **Each thing lives in one place.** Plan lines appear only under Plan → Salary lines; Home keeps the number, the balances and recent activity.
3. **One accent, used for meaning.** Deep green means "yours / on track / act here". Ochre and coral appear only when a limit is near or crossed. Everything else is ink on white.
4. **The lattice is the only meter.** Budgets, the cycle, and plan parts all use the same 20-cell lattice, so a glance reads the same way everywhere. No rings, no gauges.
5. **Right-to-left all the way.** Lattices fill from the reading start, time charts run from right to left in Arabic, chevrons point the reading way.
6. **Motion explains change, nothing else.** See Motion.

## Tokens (CSS custom properties, `build/tokens.css`)
| Role | Token | Value |
|---|---|---|
| Ground | `--bg` | `#f2f3f2` |
| Grouped cell | `--cell` | `#ffffff` |
| Fill (inputs, chips) | `--fill` | `#eeeeee` |
| Ink / secondary / muted | `--ink` `--ink-2` `--muted` | `#0a0a0a` `#3b3e3c` `#626663` (5.5:1 on ground) |
| Accent | `--accent` `--accent-press` `--accent-tint` | `#1f6b3a` `#17542d` `#e6efe9` |
| Near the limit | `--near` `--near-fill` `--near-tint` | `#965700` `#ad720f` `#fbf1e1` |
| Over the limit | `--over` `--over-fill` `--over-tint` | `#b3352a` `#d4513f` `#fbeae7` |
| Empty lattice cell | `--lattice-empty` | `#e4e6e4` |

Categories carry an identity colour (`--c-house` saffron, `--c-car` blue, `--c-bills` teal, `--c-health` rose, `--c-personal` olive, `--c-fun` amber, `--c-other` slate, `--c-fixed` graphite) on their icon tiles and in the spending breakdown; the colour never signals state. Other multi-series charts use the green ramp.

**Hero card.** The left-to-spend figure sits on the one green card in the app, with a faint mashrabiya star pattern at its far edge, white lattice cells and the pace note as a pill. It turns brick red only when the month's allocation is overspent. Cards elsewhere are white with a soft two-layer shadow (`--e-card`) on a slightly darker ground.

## Type
One family, `App`, assembled with `unicode-range`: **Noto Kufi Arabic** for Arabic, **Host Grotesk** for Latin and all numerals (tabular, lining). Both self-hosted in `fonts/`.

| Role | Size | Weight |
|---|---|---|
| Hero number | `clamp(2.25rem, 10vw, 2.875rem)`; long values step down | 600 |
| Large title | 1.75rem | 700 |
| Section title | 1.0625rem | 700 |
| Body / callout | .9375rem / .875rem | 400–500 |
| Subhead / footnote / caption | .8125 / .75 / .6875rem (never under 11px) | 400 |
Form fields are always 16px so iOS never zooms on focus.
Arabic line height 1.65. Currency unit sits after the number at 66% size, minimum 11px.

## Space, shape, elevation
4-pt scale (`--s1`…`--s10`), 16px gutter (12px under 360px). Radii: cells 16, controls 12, sheets 28, lattice cells 3. Elevation is used only on bars (hairline), the add button, and sheets.

## Components
- **Navbar**: blurred, shows the page title once the large title scrolls away; settings at the trailing end, back at the leading end.
- **Tab bar**: five slots, the centre one is the add button (50px disc). Labels 11px.
- **Large title + subtitle** per tab; cycle picker as a tinted pill beside it.
- **Inset grouped section**: title outside, white rounded cell inside, rows with 0.5px separators.
- **Row**: icon tile (accent tint), title, subtitle, trailing value, chevron. ≥52px tall.
- **Lattice**: `lattice(pct,{key,tone,mark,slim,label})`, always `role="img"` with a spoken summary.
- **Salary line (check row)**: a circle that fills with a check when the line is complete, the line name struck through, "paid of planned" at the trailing end, a slim lattice while partly paid. Spending lines use the full lattice with "left" in the status colour.
- **Segmented control**: one sliding indicator.
- **Sheet**: grabber, centred title, Cancel at the leading end, primary action pinned at the bottom.

## Motion (`build/motion.css`)
| Moment | Treatment | Why |
|---|---|---|
| Tab switch | 160ms fade | high frequency, orientation only |
| Settings push / pop | 280ms slide from the reading end / 220ms back | hierarchy |
| App launch | title and balance fade, sections rise 8px, lattice cells fill once | one reveal per session |
| New spending | only the newly filled lattice cells animate; balance counts to the new value (≤700ms); the new row arrives with a green wash | feedback |
| Sheets | 360ms rise on an iOS-like curve, 200ms exit | continuity |
| Mode switches (segments) | indicator glides 280ms, content fades 160ms | continuity |
Reduced motion: nothing moves or scales; changes still read through short fades and colour.

## Content
Modern Standard Arabic first, English second. Sentence case. Buttons name the result ("احفظ المصروف" → toast "حُفظ المصروف"). No "daily allowance" or "spend today" anywhere.
