<div align="center">

# Finpay Design System

**Your Fintech Solutions**

A design system derived from the *Finpay Brand Identity Guidelines v.001 (2019)* — colors,
typography, logo rules, graphic elements, and ready-to-use design tokens for digital products.

</div>

---

## What's inside

```
finpay-design-system/
├── tokens/          Source-of-truth design tokens (JSON)
│   ├── colors.json
│   ├── typography.json
│   └── spacing.json
├── dist/            Ready-to-use builds
│   ├── tokens.css   CSS custom properties
│   ├── tokens.scss  SCSS variables / maps
│   └── tokens.js    JS/TS export
├── docs/            Guideline documentation
│   ├── 01-brand-foundation.md
│   ├── 02-color.md
│   ├── 03-typography.md
│   ├── 04-logo.md
│   └── 05-graphic-elements.md
├── assets/logo/     Logo files (full color, half color, white)
└── preview/         Living style guide (open index.html in a browser)
```

## Quick start

**CSS**
```html
<link rel="stylesheet" href="dist/tokens.css" />
<style>
  .btn { background: var(--color-primary); color: var(--color-text-inverse); }
</style>
```

**SCSS**
```scss
@import "dist/tokens";
.btn { background: $color-primary; border-radius: $radius-pill; }
```

**JavaScript / TypeScript**
```js
import { colors } from "./dist/tokens.js";
const brandNavy = colors.brand.navy; // "#00205B"
```

**Preview the system** — open [`preview/index.html`](preview/index.html) in any browser.

## The palette

| | Name | HEX | Pantone | Meaning |
|---|---|---|---|---|
| 🟦 | Navy | `#00205B` | 281 C | Trust |
| 🟦 | Teal | `#009CA6` | 320 C | Modern |
| 🟨 | Yellow | `#FFB81C` | 1235 C | Simplicity |
| 🟥 | Red | `#E4002B` | 185 C | Bold |

## Typography

Brand typeface **Kiro** — Regular (headlines), Light (body), Bold Italic (CTAs).
Falls back to a system sans stack on the web.

## Usage rules (essentials)

- Always use the **exact** color values — never auto-converted ones.
- Logo clearspace = **1.5× the width of the "P"**; minimum size **15 mm / 43.5 px**.
- Graphic elements use **primary colors only**, rotated **25° to the left**.
- Imagery is the only element exempt from the brand palette.

See [`docs/`](docs/) for the full guidelines.

## License & ownership

The **Finpay** name, logo, and brand assets are proprietary to their owner and are included here
for brand-consistent implementation only. This repository is a design-token and documentation
toolkit; it does not grant rights to the Finpay trademark.

---

<sub>Derived from Finpay Brand Identity Guidelines v.001 (2019).</sub>
