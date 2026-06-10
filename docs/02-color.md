# Color

Finpay relies on a tightly selected palette to stay readily identifiable. Typography and all
graphic elements (excluding imagery) must align to this palette.

> ⚠️ **Always use the exact values listed.** Don't pull colors from files that were auto-converted
> between color modes — conversions are rarely equal to the specified values.

## Primary palette

| Swatch | Name | HEX | RGB | CMYK | Pantone |
|---|---|---|---|---|---|
| 🟦 | **Finpay Navy** | `#00205B` | 0 / 32 / 91 | 100 / 85 / 5 / 36 | 281 C |
| 🟦 | **Finpay Teal** | `#009CA6` | 0 / 156 / 166 | 96 / 0 / 31 / 2 | 320 C |
| 🟨 | **Finpay Yellow** | `#FFB81C` | 255 / 184 / 28 | 0 / 31 / 98 / 0 | 1235 C |
| 🟥 | **Finpay Red** | `#E4002B` | 228 / 0 / 43 | 0 / 93 / 79 / 0 | 185 C |

**Navy** is the dominant brand color and the default for text and primary UI. Teal, yellow, and
red are accents — used to convey the colorful, multi-product nature of Finpay.

## Extended scales (digital UI)

The 50–900 scales are derived tints/shades for screen interfaces (buttons, states, backgrounds).
The `500` step always equals the exact brand value. See [`tokens/colors.json`](../tokens/colors.json).

## Neutrals

Neutral grays for text, surfaces, and borders run from `#F8F9FA` (surface) to `#151111` (near-black).
Deep navy neutrals `#1C2A56` / `#2F3C64` echo the brand navy for darker UI chrome.

## Semantic roles

| Role | Token | Value |
|---|---|---|
| Primary | `--color-primary` | `#00205B` |
| Secondary | `--color-secondary` | `#009CA6` |
| Accent | `--color-accent` | `#FFB81C` |
| Danger / Error | `--color-danger` | `#E4002B` |
| Success | `--color-success` | `#009CA6` |
| Warning | `--color-warning` | `#FFB81C` |
| Background | `--color-background` | `#FFFFFF` |
| Surface | `--color-surface` | `#F8F9FA` |
| Text (primary) | `--color-text-primary` | `#00205B` |
| Text (secondary) | `--color-text-secondary` | `#4B5563` |

## Accessibility

- **Navy `#00205B` on white** → contrast ratio ≈ 13.6:1 (passes AAA).
- **White on Navy** → same ratio; the safest pairing for buttons and headers.
- **Yellow `#FFB81C`** has low contrast on white — use it as a fill/accent, never for small text on white. Pair it with navy text.
- **Red `#E4002B` on white** → ≈ 4.9:1 (passes AA for normal text). Reserve for errors/destructive actions.
