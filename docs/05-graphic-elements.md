# Graphic Elements & Layout

## The graphic element

The brand's signature graphic element is composed from the **rounded shape of the logotype**,
**rotated 25° to the left**. Width and height are adjustable depending on usage.

- **Color:** primary brand colors **only**.
- **Rotation:** `-25deg`.
- **Placement:** aligned to the **right edge** of the layout. Maximum placement is **15% of the
  layout width** from the left edge.

```css
.finpay-graphic {
  transform: rotate(-25deg);
  /* fill with a primary brand color only */
  background: var(--finpay-teal);
  border-radius: var(--radius-pill);
}
```

## Print / ad layout system

Basic advertising uses **four foundation elements**:

1. **The Logo** — always at the **top-left** of the layout.
2. **The Headline** — Kiro Regular, largest font size. Body copy in Kiro Light (second largest);
   call-to-action in Kiro Bold Italic (smallest). Alignment flush left or flush right.
3. **The Image** — the photographic subject.
4. **Graphic Elements** — aligned to the right edge; size and placement adjustable.

### Proportions referenced in the guideline

- Graphic element block: ~**25% of layout width**.
- Logo block: ~**15% of layout width**.

## Imagery

Imagery is the one element **exempt** from the brand color palette — photographs run full color.
Everything else (type, shapes, UI chrome) aligns to the Finpay palette.
