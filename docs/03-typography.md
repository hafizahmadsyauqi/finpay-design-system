# Typography

The Finpay brand typeface is **Kiro**, a clean geometric sans-serif. Where Kiro is unavailable
(web, partner systems), fall back to the system sans stack defined in the tokens.

```
"Kiro", "Segoe UI", "Helvetica Neue", Arial, sans-serif
```

## Type roles (from the brand guideline)

| Role | Style | Usage |
|---|---|---|
| **Headline** | Kiro **Regular** | Largest size on the layout. Section and page titles. |
| **Body** | Kiro **Light** | Second-largest size. Paragraphs and supporting copy. |
| **Call to action** | Kiro **Bold Italic** | Smallest size. Buttons and action prompts. |

Alignment can be **flush left** or **flush right**, matching the print-ad layout system.

## Weights

| Token | Weight |
|---|---|
| `--font-weight-light` | 300 |
| `--font-weight-regular` | 400 |
| `--font-weight-bold` | 700 |

## Type scale

A modular scale for digital products (rem-based):

| Token | Size | Suggested use |
|---|---|---|
| `--text-6xl` | 3.75rem | Hero headline |
| `--text-5xl` | 3rem | Page title |
| `--text-4xl` | 2.25rem | Section title |
| `--text-3xl` | 1.875rem | Subsection |
| `--text-2xl` | 1.5rem | Card / feature heading |
| `--text-xl` | 1.25rem | Lead paragraph |
| `--text-lg` | 1.125rem | Emphasized body |
| `--text-base` | 1rem | Body |
| `--text-sm` | 0.875rem | Captions, labels |
| `--text-xs` | 0.75rem | Fine print |

## Line height & tracking

- Headlines: `--leading-tight` (1.1), `--tracking-tight` (-0.02em).
- Body: `--leading-normal` (1.5), `--tracking-normal`.
- The brand wordmark uses **tightened tracking on "pay"** — a brand signature, not for body text.
