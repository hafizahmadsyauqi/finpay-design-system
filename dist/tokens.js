/**
 * Finpay Design System — JavaScript / TypeScript token export
 * Source: Finpay Brand Identity Guidelines v.001 (2019)
 * Generated from /tokens. Do not edit by hand.
 */

export const colors = {
  brand: {
    navy: "#00205B",   // Pantone 281 C  — Trust
    teal: "#009CA6",   // Pantone 320 C  — Modern
    yellow: "#FFB81C", // Pantone 1235 C — Simplicity
    red: "#E4002B",    // Pantone 185 C  — Bold
  },
  navy: { 50: "#E6EAF1", 100: "#C0CBDD", 200: "#8B9CBE", 300: "#566D9F", 400: "#2B447D", 500: "#00205B", 600: "#001C50", 700: "#001640", 800: "#001030", 900: "#000A20" },
  teal: { 50: "#E0F5F6", 100: "#B3E5E8", 200: "#66CBD2", 300: "#19B1BB", 500: "#009CA6", 600: "#007D85", 700: "#005E64", 800: "#003F43", 900: "#002022" },
  yellow: { 50: "#FFF6E0", 100: "#FFE9B3", 200: "#FFD466", 300: "#FFC740", 500: "#FFB81C", 600: "#D99A12", 700: "#A6750D", 800: "#735008", 900: "#402C04" },
  red: { 50: "#FCE0E5", 100: "#F7B3BF", 200: "#EF6679", 300: "#EA334D", 500: "#E4002B", 600: "#BD0024", 700: "#8F001B", 800: "#610012", 900: "#330009" },
  neutral: { white: "#FFFFFF", 50: "#F8F9FA", 100: "#F2F2F2", 200: "#E4E7EC", 300: "#CDD2DA", 400: "#9AA3B2", 500: "#6B7280", 600: "#4B5563", 700: "#2F3C64", 800: "#1C2A56", 900: "#151111", black: "#000000" },
  semantic: {
    primary: "#00205B",
    secondary: "#009CA6",
    accent: "#FFB81C",
    danger: "#E4002B",
    background: "#FFFFFF",
    surface: "#F8F9FA",
    textPrimary: "#00205B",
    textSecondary: "#4B5563",
    border: "#E4E7EC",
  },
};

export const typography = {
  fontFamily: {
    brand: '"Kiro", "Segoe UI", "Helvetica Neue", Arial, sans-serif',
  },
  fontWeight: { light: 300, regular: 400, bold: 700 },
  fontSize: { xs: "0.75rem", sm: "0.875rem", base: "1rem", lg: "1.125rem", xl: "1.25rem", "2xl": "1.5rem", "3xl": "1.875rem", "4xl": "2.25rem", "5xl": "3rem", "6xl": "3.75rem" },
  lineHeight: { tight: 1.1, snug: 1.25, normal: 1.5, relaxed: 1.625 },
  letterSpacing: { tight: "-0.02em", normal: "0", wide: "0.04em" },
};

export const spacing = { 0: "0", 1: "0.25rem", 2: "0.5rem", 3: "0.75rem", 4: "1rem", 5: "1.25rem", 6: "1.5rem", 8: "2rem", 10: "2.5rem", 12: "3rem", 16: "4rem", 20: "5rem", 24: "6rem" };

export const radius = { none: "0", sm: "0.25rem", md: "0.5rem", lg: "1rem", pill: "999px", full: "9999px" };

export const shadow = {
  sm: "0 1px 2px rgba(0, 32, 91, 0.08)",
  md: "0 4px 12px rgba(0, 32, 91, 0.10)",
  lg: "0 12px 32px rgba(0, 32, 91, 0.14)",
};

export default { colors, typography, spacing, radius, shadow };
