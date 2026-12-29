# bun-react-tailwind-template

To install dependencies:

```bash
bun install
```

To start a development server:

```bash
bun dev
```

To run for production:

```bash
bun start
```

To type check:

```bash
bun check
```

Run `bun fmt` to format the code.

This project was created using `bun init` in bun v1.4.5. [Bun](https://bun.com) is a fast all-in-one JavaScript runtime.

## Design

---
name: "Lumen Vault"
description: "A simple, architectural, and technological personal photo archive designed for mobile-first speed and encrypted clarity."
---

## Overview

Lumen Vault is a mobile-first personal photo storage system built for people who want the effortless speed of a modern photo stream paired with transparent, technological precision. Rather than hiding sync state, storage health, or image telemetry behind vague consumer metaphors, the interface surfaces clean, verifiable status indicators and crisp chronological structure while keeping the photographs themselves unobstructed.

The aesthetic blends **Minimalism** with **Architectural Precision**: crisp white and near-white cool surfaces, a pale muted-blue primary accent, slate-blue secondary tones, sharp micro-radii, and tabular monospace metadata.

## Colors

The palette is built around a **pale, muted blue** (`#A4CDF6` / `#396286`) anchored on **white and cool off-white** surfaces (`#FFFFFF`, `#F8F9FE`, `#F1F4FA`) with deep slate typography (`#2D333A`). Light mode is the primary experience.

- **Primary:** Pale muted blue (`primary-container` `#A4CDF6` with deep slate `#174567` text for filled actions and active chips; `#396286` for text telemetry and icons on white).
- **Secondary:** Cool slate-blue (`#526170` / `#D5E4F6`) supporting quiet metadata and secondary states.
- **Tertiary / Accent:** Soft periwinkle-slate (`#5D5B85` / `#C8C4F5`) for storage breakdown segments.
- **Surface Hierarchy:** Clean white (`surface-container-lowest: #FFFFFF`) and near-white cool steps (`surface: #F8F9FE` -> `surface-container-low: #F1F4FA` -> `surface-container: #EBEEF5`) separated by crisp 1px `outline-variant` hairlines.

--primary-outline-color: 

```yaml
colors:
  accent: "#A4CDF6"
  success: "#396286"
  warning: "#5D5B85"
  light:
    primary: "#396286"
    on-primary: "#F6F9FF"
    primary-container: "#A4CDF6"
    on-primary-container: "#174567"
    secondary: "#526170"
    on-secondary: "#F6F9FF"
    secondary-container: "#D5E4F6"
    on-secondary-container: "#455362"
    tertiary: "#5D5B85"
    on-tertiary: "#FBF7FF"
    tertiary-container: "#C8C4F5"
    on-tertiary-container: "#3F3E66"
    error: "#A83836"
    on-error: "#FFF7F6"
    error-container: "#FA746F"
    on-error-container: "#6E0A12"
    background: "#F8F9FE"
    on-background: "#2D333A"
    surface: "#F8F9FE"
    surface-dim: "#D5DAE3"
    surface-bright: "#F8F9FE"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F1F4FA"
    surface-container: "#EBEEF5"
    surface-container-high: "#E4E8F0"
    surface-container-highest: "#DDE3EB"
    on-surface: "#2D333A"
    surface-variant: "#DDE3EB"
    on-surface-variant: "#5A6067"
    outline: "#"
    outline-variant: "#ADB2BB"
    inverse-surface: "#0C0E12"
    inverse-on-surface: "#9B9DA1"
    inverse-primary: "#A4CDF6"
  dark:
    primary: "#ABCAEA"
    on-primary: "#24435D"
    primary-container: "#375570"
    on-primary-container: "#CFE6FF"
    secondary: "#B9C8DA"
    on-secondary: "#334250"
    secondary-container: "#2E3D4B"
    on-secondary-container: "#B2C1D3"
    tertiary: "#D6D3FF"
    on-tertiary: "#48476F"
    tertiary-container: "#C8C4F5"
    on-tertiary-container: "#3F3E66"
    error: "#FA746F"
    on-error: "#490006"
    error-container: "#871F21"
    on-error-container: "#FF9993"
    background: "#0C0E12"
    on-background: "#E0E6EE"
    surface: "#0C0E12"
    surface-dim: "#0C0E12"
    surface-bright: "#272D33"
    surface-container-lowest: "#000000"
    surface-container-low: "#101418"
    surface-container: "#161A1F"
    surface-container-high: "#1B2025"
    surface-container-highest: "#20262D"
    on-surface: "#E0E6EE"
    surface-variant: "#20262D"
    on-surface-variant: "#A6ABB4"
    outline: "#70767D"
    outline-variant: "#43484F"
    inverse-surface: "#F8F9FE"
    inverse-on-surface: "#535559"
    inverse-primary: "#44627D"
```

## Typography

A three-role technical type system: **Space Grotesk** for geometric, architectural screen titles and section headers; **Instrument Sans** for crisp, legible mobile UI labels and body copy; and **Space Mono** with `tabular-nums` for EXIF camera settings, timestamps, file sizes, and sync telemetry.

```yaml
typography:
  display-lg:
    fontFamily: "Space Grotesk"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Space Grotesk"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Space Grotesk"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.2px
  title-md:
    fontFamily: "Space Grotesk"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.3px
  mono-md:
    fontFamily: "Space Mono"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "Space Mono"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 14px
    letterSpacing: 0.2px
```

## Layout & Spacing

Mobile-first **Fluid Grid** tuned for `390px` viewports with `16px` outer page margins (`page-margin`) and tight `2px`–`4px` photo grid seams so personal photography breathes edge-to-edge. Component internals use `8px` and `12px` spacing steps, while major chronological or album sections separate cleanly with `24px` vertical rhythm.

```yaml
spacing:
  seam: 2px
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-lg: 16px
  gutter-xl: 24px
  section: 32px
  page-margin: 16px
```

## Elevation & Depth

**Tonal Layers + Low-Contrast Hairline Outlines.** Lumen Vault avoids heavy drop shadows and glassmorphism. Hierarchy comes from stepping between `surface`, `surface-container-low`, and `surface-container-lowest`, reinforced by crisp `1px` `outline-variant` borders on telemetry cards, search bars, and sticky navigation docks.

## Shapes

**Sharp Architectural.** Photo thumbnails use a razor-clean `2px` radius (`sm`) so grids feel like precision contact sheets. Cards, sheets, and input containers use `4px` (`DEFAULT`) to `8px` (`md`) radii, while filter chips and status pills use `9999px` (`full`) to remain immediately distinguishable as interactive controls.

```yaml
rounded:
  none: 0px
  sm: 2px
  DEFAULT: 4px
  md: 8px
  lg: 12px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, immediate, and mechanical. Tap feedback lands in `80ms`; sheet and detail transitions decelerate smoothly in `220ms`. Nothing loops or pulses unless actively syncing a real upload.

```yaml
motion:
  state-change:
    duration: 80ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 140ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Direct, calm, and technical without jargon. Example: `"Encrypted · 18.4 GB / 100 GB"` instead of `"Your memories are safe in the cloud!"`.
- **Capitalisation:** Sentence case for headings, labels, and chips; uppercase monospace only for file formats (`RAW`, `HEIC`, `4K`).
- **Terminology:** Use `Vault` for personal cloud storage, `Timeline` for the main photo stream, and `Albums` for curated folders.
- **Button and action labels:** Concise verb phrases (`Back up now`, `Export original`, `Add to album`).
- **Numbers, dates, and units:** ISO-inspired or crisp short dates (`Dec 28, 2026`), `tabular-nums` for all storage figures, photo counts, and EXIF telemetry (`f/1.8 · 1/250s · ISO 100`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Searchbar** → `@components/searchbar.html` — `searchbar-standard`, `searchbar-with-suggestions`
