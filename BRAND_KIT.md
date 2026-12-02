# Motov Brand Kit

Derived from the live EpicVIN marketing design system at [epicvin.com](https://epicvin.com/) (captured Dec 2026 from homepage HTML/` :root` + component CSS). Values below are **extracted**, not estimated, unless noted.

## Color palette

| Role | Token | Hex | HSL | Usage |
| --- | --- | --- | --- | --- |
| Primary CTA | `--primary` / `--brand-orange` | `#FFB300` | `hsl(42 100% 50%)` | Main buttons (`--main-button`) |
| Primary hover | `--brand-orange-hover` | `#FFC700` | `hsl(47 100% 50%)` | `.button--main:hover` |
| Primary foreground | `--primary-foreground` | `#000000` | `hsl(0 0% 0%)` | Text on orange CTAs |
| Accent / link | `--accent` / `--brand-blue` | `#0084FF` | `hsl(209 100% 50%)` | Accent buttons, focus ring, underlines |
| Accent hover | `--brand-blue-hover` | `#0071DB` | `hsl(209 100% 43%)` | `.button--accent:hover` |
| Accent foreground | `--accent-foreground` | `#FFFFFF` | `hsl(0 0% 100%)` | Text on blue actions |
| Dark blue | `--brand-blue-dark` / secondary fg | `#00386C` | `hsl(209 100% 21%)` | Emphasis text on soft blue |
| Ghost blue / surface | `--secondary` / `--brand-blue-ghost` | `#EFF7FF` | `hsl(210 100% 97%)` | Soft section / secondary fills |
| Blue tint 10% | `--brand-blue-01` | `#0084FF1A` | — | Soft blue overlays |
| Blue tint 3% | `--brand-blue-03` | `#0084FF08` | — | Whisper blue washes |
| Background | `--background` | `#FFFFFF` | `hsl(0 0% 100%)` | Page canvas |
| Foreground | `--foreground` | `#181818` | `hsl(0 0% 9%)` | Body / headings (`--eerie-black`) |
| Muted surface | `--muted` | `#F5F5F5` | `hsl(0 0% 96%)` | `--white-smoke` |
| Muted text | `--muted-foreground` | `#666666` | `hsl(0 0% 40%)` | `--dark-grey` |
| Supporting text | `--brand-emperor` | `#555555` | `hsl(0 0% 33%)` | Secondary copy |
| Placeholder | `--brand-grey` | `#999999` | `hsl(0 0% 60%)` | Input placeholders |
| Border / input | `--border` / `--input` | `#CCCCCC` | `hsl(0 0% 80%)` | `--light-grey` |
| Soft border | `--brand-border-soft` | `#E6E6E6` | `hsl(0 0% 90%)` | Dividers / plate inputs |
| Footer / sidebar | `--sidebar` | `#F8F8F8` | `hsl(0 0% 97%)` | `--footer-bg` |
| Destructive | `--destructive` | `#FF001F` | `hsl(353 100% 50%)` | Errors / invalid |
| Success | `--success` | `#00C808` | `hsl(122 100% 39%)` | Positive status |

### Semantic shadcn mapping

| shadcn token | EpicVIN source |
| --- | --- |
| `--primary` | `--orange` / `--main-button` |
| `--secondary` | `--ghost-blue` |
| `--accent` | `--main-blue` / `--accent-button` |
| `--ring` | `--main-blue` |
| `--destructive` | `--red` |
| `--muted` | `--white-smoke` |
| `--muted-foreground` | `--dark-grey` |
| `--border` / `--input` | `--light-grey` |

## Typography

| Spec | Value |
| --- | --- |
| Family | **Inter**, `sans-serif` fallback |
| Weights | `400` regular, `500` medium, `600` semibold, `700` bold |
| Body letter-spacing | `-0.02em` |
| Heading weight | `700` (`heading--xs` uses `600`) |
| Heading line-height | `1.2` |
| Body / UI line-height | `1.2`–`1.5` (UI controls lean `1.2`) |

### Type scale (`.heading--*`)

| Token | Mobile | Desktop (≥1200px) |
| --- | --- | --- |
| `xxl` | 30px | 44px |
| `xl` | 26px | 36px |
| `l` | 22px | 31px |
| `m` | 20px | 26px |
| `s` | 18px | 22px |
| `xs` | 16px / weight 600 | 18px / weight 600 |

Supporting UI sizes observed: `11–15px` captions/meta, `14–18px` body/controls, `17–20px` primary VIN input.

Configured in `app/layout.tsx` via `next/font` → `--font-sans` (Inter 400–700) and `--font-mono` (Geist Mono for code only).

## Radii

| Pattern | Value | Notes |
| --- | --- | --- |
| Surface / card | `10px` (`0.625rem`) | Default `--radius` |
| Soft panel / plate input | `20px` | Secondary search shells |
| Pill CTA / VIN shell | `50px` / `3.125rem` | `--radius-pill` / `rounded-full` |
| Avatar / spinner | `50%` | Circular |

## Elevation

| Token | Value | Seen on |
| --- | --- | --- |
| `--brand-shadow-sm` | `0 3px 10px rgba(0,0,0,.1)` | Cookie card |
| `--brand-shadow-md` | `0 7.25px 10.875px rgba(0,0,0,.15)` | VIN search group |
| `--brand-shadow-lg` | `0 10px 15px rgba(0,0,0,.07)` | Primary outline button |
| `--brand-shadow-xl` | `0 10px 20px 0 rgba(0,0,0,.15)` | Modals |

## Spacing & layout

| Pattern | Value |
| --- | --- |
| Container max | `1440px` (`.holder`) |
| Gutter mobile | `20px` |
| Gutter tablet (≥768) | `35px` |
| Gutter desktop (≥1200) | `50px` |
| Common gaps | `8 / 10 / 15 / 20 / 30 / 40 / 50px` |

## Component conventions

### Buttons

- Base: pill (`border-radius: 50px`), `font-weight: 700`, horizontal padding `30px`, transition `0.3s ease`
- **Main** (map to `variant="default"`): bg `#FFB300`, text black, min-height `55px`, font-size `18px`, hover `#FFC700`
- **Accent** (map to blue actions): bg `#0084FF`, text white, same size, hover `#0071DB`
- **Ghost**: `2px` `#CCC` border, `#666` text, min-height `45px`, font-size `15px`
- **Login / outline**: `1px` blue border, blue text, compact `30px` height

Use `rounded-full` (or `rounded-pill`) on marketing CTAs; keep default shadcn radius for dense UI controls.

### Inputs / search

- VIN group: white fill, `2px` orange border, pill radius, soft drop shadow, min-height `55px` (desktop `76px`)
- Placeholder color: `#999`
- Focus: border emphasis, no heavy outline ring beyond brand blue
- Invalid: border `#FF001F`

### Cards / surfaces

- White or ghost-blue fills
- ~`10px` corner radius
- Light shadows (`sm`/`md`); avoid heavy multi-layer stacks
- Footer / chrome on `#F8F8F8`

## Implementation files

- Tokens: `app/globals.css`
- Fonts: `app/layout.tsx`
- shadcn config: `components.json` (`cssVariables: true`)

## Source notes

- Live CSS variables on epicvin.com take precedence over Brandfetch’s simplified trio (`#FBB104`, `#EFF7FF`, `#000000`). Brandfetch yellow is adjacent to production `#FFB300`.
- Marketing site typeface is **Inter** (self-hosted `/cf-fonts/...`); a separate app stylesheet references Nunito — Motov follows the public marketing system.
- Dark theme in `globals.css` is an **implementation extension** (EpicVIN marketing is light-first), built from `--dark-blue` / `--ghost-blue` / CTA orange.
