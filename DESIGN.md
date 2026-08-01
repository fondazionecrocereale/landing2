---
name: Neon Kinetic
colors:
  surface: '#131315'
  surface-dim: '#131315'
  surface-bright: '#39393b'
  surface-container-lowest: '#0e0e10'
  surface-container-low: '#1c1b1d'
  surface-container: '#201f21'
  surface-container-high: '#2a2a2c'
  surface-container-highest: '#353437'
  on-surface: '#e5e1e4'
  on-surface-variant: '#d8bfd5'
  inverse-surface: '#e5e1e4'
  inverse-on-surface: '#313032'
  outline: '#a18a9f'
  outline-variant: '#534153'
  surface-tint: '#fbabff'
  primary: '#fbabff'
  on-primary: '#570065'
  primary-container: '#e644ff'
  on-primary-container: '#4d0059'
  inverse-primary: '#a200ba'
  secondary: '#d3fbff'
  on-secondary: '#00363a'
  secondary-container: '#00eefc'
  on-secondary-container: '#00686f'
  tertiary: '#d1bcff'
  on-tertiary: '#3c0090'
  tertiary-container: '#a178ff'
  on-tertiary-container: '#34007f'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffd6fd'
  primary-fixed-dim: '#fbabff'
  on-primary-fixed: '#36003f'
  on-primary-fixed-variant: '#7c008e'
  secondary-fixed: '#7df4ff'
  secondary-fixed-dim: '#00dbe9'
  on-secondary-fixed: '#002022'
  on-secondary-fixed-variant: '#004f54'
  tertiary-fixed: '#e9ddff'
  tertiary-fixed-dim: '#d1bcff'
  on-tertiary-fixed: '#23005b'
  on-tertiary-fixed-variant: '#5700c9'
  background: '#131315'
  on-background: '#e5e1e4'
  surface-variant: '#353437'
typography:
  display-lg:
    fontFamily: Sora
    fontSize: 72px
    fontWeight: '800'
    lineHeight: 80px
    letterSpacing: -0.04em
  display-lg-mobile:
    fontFamily: Sora
    fontSize: 40px
    fontWeight: '800'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Sora
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-lg-mobile:
    fontFamily: Sora
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  body-md:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  code-sm:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 48px
---

## Brand & Style

The design system is centered on a high-energy, "fluor" aesthetic designed for maximum visual impact. It targets a modern, tech-forward audience, evoking feelings of power, speed, and digital innovation. 

The style is a fusion of **Glassmorphism** and **High-Contrast Dark Mode**. It utilizes deep, near-black backgrounds to allow the "Electric Violet" primary accent to vibrate against the screen. The interface should feel like a glowing dashboard in a high-tech environment—sharp, luminous, and responsive. Visual depth is created through vibrant background blurs and intense, neon-tinted glows rather than traditional shadows.

## Colors

The palette is dominated by **Electric Violet (#DF00FF)**, a highly saturated neon used for primary actions, critical state indicators, and focal points. 

- **Primary:** #DF00FF — The "fluor" heart of the system. Used for interactive elements and brand accents.
- **Secondary:** #00F0FF — A cyan "Cyber" blue used for secondary data points and cooling contrast.
- **Surface:** #0A0A0C — A deep, "Ink" black that provides the high-contrast foundation.
- **Elevated Surface:** #16161D — A slightly lighter neutral for cards and containers.

Gradients should transition from the Primary #DF00FF to the Tertiary #7000FF to create a sense of internal energy and "powerful" depth.

## Typography

This design system employs a tiered typographic approach to reinforce its technical, modern narrative. 

- **Display & Headlines:** Uses **Sora** for its geometric, futuristic construction. Large headlines should use heavy weights (700-800) and tighter letter spacing to feel "dense" and impactful.
- **Body:** Uses **Geist** for a clean, minimal, and highly legible reading experience. It maintains a technical edge without sacrificing clarity.
- **Data & Labels:** Uses **JetBrains Mono** for small labels, buttons, and metadata to emphasize a developer-centric or high-tech precision.

All headings should favor a "Neon Glow" text-shadow when used sparingly for emphasis.

## Layout & Spacing

The layout follows a **Fluid Grid** model with a hard 8px rhythm. 

- **Desktop:** 12-column grid with 24px gutters. Large 48px margins create a "floating" app aesthetic.
- **Tablet:** 8-column grid with 20px gutters.
- **Mobile:** 4-column grid with 16px gutters.

Spacing should be generous to avoid clutter, allowing the vibrant neon elements "room to breathe." Components use dynamic padding that scales based on the viewport to ensure the interface feels tight and responsive.

## Elevation & Depth

Depth is not achieved through shadow, but through **Luminance and Opacity**.

1.  **Level 0 (Base):** #0A0A0C (Solid).
2.  **Level 1 (Card):** #16161D with a 1px border of 10% white opacity.
3.  **Level 2 (Active/Hover):** Background blur (20px) with a semi-transparent violet tint (Primary @ 15% opacity).
4.  **The "Glow" Rule:** Active elements (like buttons or toggles) emit an external glow using the Primary color with a 20px-40px blur radius at low opacity (20-30%) to simulate a neon light cast on the surface below.

## Shapes

The design system utilizes **Soft** geometry (0.25rem - 0.75rem) to maintain a modern, sophisticated look that isn't overly organic. 

- **Small Components (Buttons, Inputs):** 4px (0.25rem) radius for a sharp, technical feel.
- **Large Containers (Cards, Modals):** 12px (0.75rem) radius.
- **Iconography:** Strokes should be consistent 2px width with slightly rounded ends to match the UI's "Soft" corner logic.

## Components

- **Buttons:** Primary buttons are solid Electric Violet (#DF00FF) with black text. On hover, they gain a 20px neon glow. Secondary buttons use a 1px violet border with a "glass" background.
- **Inputs:** Dark backgrounds (#0A0A0C) with a subtle 1px border. Upon focus, the border turns Primary Violet and the entire field gains a subtle inner glow.
- **Chips:** Monospaced text (JetBrains Mono) inside "pill" containers with high-contrast fills (e.g., Violet fill with Black text).
- **Cards:** Use a "Glass-Dark" effect—15% opacity white fill over the dark background with a 20px backdrop blur.
- **Progress Bars:** Use a linear gradient from #7000FF to #DF00FF, with a small "glow head" at the leading edge of the progress.
- **States:** Error states use a "Fluorescent Red" (#FF3131), keeping the saturation levels consistent with the primary brand violet.