# DESIGN.md — Visual Restyling Specification

> **CRITICAL RULE: This is a PURE VISUAL RESTYLING. Do NOT change any functionality, data flow, routing, API calls, component logic, state management, or i18n/timezone behavior. All existing features (tooltips, hover behavior, region detail pages, language switcher, timezone selector, alert history, load-more, live clock) must continue working exactly as they do. Only CSS, Tailwind classes, animations, fonts, and component markup/structure should change.**

---

## 1. Design Direction

**Aesthetic:** Dark tactical command-center dashboard with chromatic glassmorphism. This should feel like a real-time military intelligence tool — serious, information-dense, and visually striking. NOT a consumer app. NOT generic. NOT "vibe coded looking."

**Key references:** The attached screenshots show the exact feel — a left sidebar with categorized alert cards (active raids in red, pre-alerts in amber, clear regions in a grid), a map with live feed ticker, and summary stat cards with large numbers. Glass panels with subtle light reflections on a near-black background.

**One memorable thing:** The chromatic glass effect — panels that look like frosted glass catching light, with slow-moving gradient reflections that make the interface feel alive.

---

## 2. Fonts

Do NOT use Inter, Roboto, Arial, or any generic sans-serif. Load these from Google Fonts:

**Display / Headers:** `"JetBrains Mono"` (monospace, tactical feel) — used for section headers, status labels, the large clock, and stat numbers. Always uppercase with letter-spacing.

**Body / UI text:** `"Outfit"` (geometric sans-serif, clean but distinctive) — used for region names, descriptions, tooltips, history entries, and general UI text.

**Large dramatic text:** `"Bebas Neue"` (condensed, impact) — used ONLY for the main page title ("REGIONAL OVERVIEW" or equivalent), large region names on detail pages, and the hero-style alert cards (like "KYIV" in the reference).

Import in `app/layout.tsx` or `globals.css`:
```css
@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&family=Outfit:wght@300;400;500;600;700&family=Bebas+Neue&display=swap');
```

Tailwind config additions:
```js
fontFamily: {
  mono: ['"JetBrains Mono"', 'monospace'],
  body: ['"Outfit"', 'sans-serif'],
  display: ['"Bebas Neue"', 'cursive'],
}
```

---

## 3. Color System

Define as CSS custom properties in `globals.css` for consistency:

```css
:root {
  /* Base */
  --bg-primary: #06090F;         /* Near-black, main background */
  --bg-secondary: #0A0E17;       /* Slightly lighter, for depth layers */
  --bg-elevated: #0F1420;        /* Card backgrounds before glass effect */

  /* Glass */
  --glass-bg: rgba(255, 255, 255, 0.04);
  --glass-bg-hover: rgba(255, 255, 255, 0.07);
  --glass-border: rgba(255, 255, 255, 0.08);
  --glass-border-hover: rgba(255, 255, 255, 0.15);
  --glass-shadow: rgba(0, 0, 0, 0.5);

  /* Status Colors */
  --alert-red: #EF4444;
  --alert-red-glow: rgba(239, 68, 68, 0.3);
  --alert-red-bg: rgba(239, 68, 68, 0.08);
  --alert-red-border: rgba(239, 68, 68, 0.25);

  --alert-amber: #F59E0B;
  --alert-amber-glow: rgba(245, 158, 11, 0.3);
  --alert-amber-bg: rgba(245, 158, 11, 0.06);
  --alert-amber-border: rgba(245, 158, 11, 0.2);

  --safe-green: #22C55E;
  --safe-green-bg: rgba(34, 197, 94, 0.06);
  --safe-green-border: rgba(34, 197, 94, 0.15);

  /* Accent */
  --accent-cyan: #06B6D4;
  --accent-cyan-dim: rgba(6, 182, 212, 0.15);

  /* Text */
  --text-primary: #E2E8F0;       /* slate-200 */
  --text-secondary: #94A3B8;     /* slate-400 */
  --text-muted: #64748B;         /* slate-500 */
  --text-bright: #F8FAFC;        /* slate-50, for emphasis */
}
```

**Background:** The `<body>` should be `var(--bg-primary)` with a subtle radial gradient or very faint grid pattern for depth. Never a flat solid color.

---

## 4. Glass Panel System

Every card, panel, sidebar, and container uses this glass effect. Create a reusable pattern:

### Base Glass Panel
```css
.glass-panel {
  background: var(--glass-bg);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid var(--glass-border);
  border-radius: 12px;
  box-shadow: 0 8px 32px var(--glass-shadow), inset 0 1px 0 rgba(255, 255, 255, 0.05);
  position: relative;
  overflow: hidden;
}

.glass-panel:hover {
  background: var(--glass-bg-hover);
  border-color: var(--glass-border-hover);
}
```

### Chromatic Shimmer Effect (the moving light reflection)
Add a `::before` pseudo-element to glass panels for the slow-moving light:

```css
.glass-panel::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: linear-gradient(
    45deg,
    transparent 40%,
    rgba(255, 255, 255, 0.02) 45%,
    rgba(255, 255, 255, 0.05) 50%,
    rgba(255, 255, 255, 0.02) 55%,
    transparent 60%
  );
  animation: shimmer 8s ease-in-out infinite;
  pointer-events: none;
  z-index: 0;
}

@keyframes shimmer {
  0%, 100% { transform: translateX(-30%) translateY(-30%) rotate(45deg); }
  50% { transform: translateX(30%) translateY(30%) rotate(45deg); }
}
```

Contents inside `.glass-panel` need `position: relative; z-index: 1;` to sit above the shimmer.

### Status-Tinted Glass Variants

```css
/* Active raid card */
.glass-panel--danger {
  background: var(--alert-red-bg);
  border-color: var(--alert-red-border);
  box-shadow: 0 8px 32px var(--glass-shadow), 0 0 30px var(--alert-red-glow), inset 0 1px 0 rgba(239, 68, 68, 0.1);
}

/* Pre-alert card */
.glass-panel--warning {
  background: var(--alert-amber-bg);
  border-color: var(--alert-amber-border);
  box-shadow: 0 8px 32px var(--glass-shadow), 0 0 20px var(--alert-amber-glow), inset 0 1px 0 rgba(245, 158, 11, 0.08);
}

/* Safe/clear card */
.glass-panel--safe {
  background: var(--safe-green-bg);
  border-color: var(--safe-green-border);
}
```

---

## 5. Component-by-Component Styling

### 5.1 Page Background

```css
body {
  background: var(--bg-primary);
  background-image:
    radial-gradient(ellipse at 20% 50%, rgba(6, 182, 212, 0.03) 0%, transparent 50%),
    radial-gradient(ellipse at 80% 20%, rgba(239, 68, 68, 0.02) 0%, transparent 50%);
  color: var(--text-primary);
  font-family: 'Outfit', sans-serif;
}
```

Optional: Add a very faint dot grid overlay using CSS:
```css
body::after {
  content: '';
  position: fixed;
  inset: 0;
  background-image: radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px);
  background-size: 24px 24px;
  pointer-events: none;
  z-index: 0;
}
```

### 5.2 Header / Top Bar

Glass panel spanning full width. Contains:
- App title: `font-display` (Bebas Neue), large, letter-spacing wide, color `var(--text-bright)`
- Subtitle: `font-mono` (JetBrains Mono), small, uppercase, `var(--text-muted)`, letter-spacing
- The live clock: `font-mono`, large (text-3xl or text-4xl), `var(--accent-cyan)` color, updates every second
- Language switcher: Small pill buttons (EN | UA), glass-styled, active state has cyan border
- Timezone selector: Dropdown with glass styling, `font-mono`

### 5.3 Alert Summary Stats Bar

A row of 3 glass cards below the header showing:
- **Active Alerts:** Large red number (font-display, text-5xl), with rocket/missile icon, label in font-mono uppercase
- **Detected Drones:** Large amber number, with drone icon, same typography
- **Safe Regions:** Large green number, with shield/check icon

Each stat card: `glass-panel` with the appropriate status tint. Numbers should be dramatic — very large, bold.

### 5.4 Map Area

The SVG map container:
- Wrapped in a `glass-panel` with extra padding
- Behind the map SVG, add a subtle grid overlay (the dot grid from body, but slightly more visible)
- Map regions with active alerts should have a CSS `filter: drop-shadow(0 0 12px var(--alert-red-glow))` to create a glow effect — not just a flat fill
- Pre-alert regions get `filter: drop-shadow(0 0 8px var(--alert-amber-glow))`
- Clear regions: fill with `#1E293B` (slate-800), subtle, recedes into background
- Region borders: `stroke: rgba(255, 255, 255, 0.1); stroke-width: 0.5`
- On hover, regions brighten slightly and the stroke becomes `var(--accent-cyan)`

**Live Feed Ticker:** Below the map, add a horizontal scrolling text bar (like a news ticker):
- Glass background, narrow height (~32px)
- `font-mono`, small text, `var(--accent-cyan)` color
- Shows the latest alert changes: "14:22 — KYIV OBLAST — MISSILE THREAT DETECTED" scrolling left
- CSS animation: `translateX(100%) → translateX(-100%)` over ~20 seconds, infinite

### 5.5 Sidebar Region List

Left sidebar (on desktop) structured in three sections, each with a header:

**Section headers:** `font-mono`, uppercase, letter-spacing, small font, colored dot before text
- 🔴 `ACTIVE RAIDS (05)` — red dot, red text
- 🟡 `PRE-ALERTS / DRONE PATH (03)` — amber dot, amber text
- 🟢 `OPERATIONAL / CLEAR (18)` — green dot, green text

**Active raid cards:** `glass-panel--danger`, generous padding. Large region name in `font-display` (Bebas Neue), alert type as a small tag/badge (e.g., `MISSILE THREAT` in a tiny red-bordered pill), elapsed time in `font-mono` on the right. Add a subtle warning icon (triangle with exclamation).

**Pre-alert cards:** `glass-panel--warning`, same structure but amber tones. Show drone icon and description like "SHARED TRACKING • SOUTH-EAST" in small `font-mono` text.

**Clear region grid:** Two-column grid of compact items. Each item is a small glass panel with region name (`font-body`, small) and a green checkmark icon. Minimal height, dense layout.

### 5.6 Tooltips (Map Hover)

The existing tooltip that appears on region hover:
- `glass-panel` styled (frosted glass, border, blur)
- Region name in `font-body` semi-bold
- Status in colored text (red/amber/green)
- Details (time, type) in `font-mono`, small, `var(--text-secondary)`
- Subtle drop shadow for elevation

### 5.7 Region Detail Page (`/region/[id]`)

- Full-page glass panel layout
- Region name: `font-display` (Bebas Neue), very large (text-6xl+), color based on status
- Current status badge: pill-shaped, glass + status color tint
- Duration counter: `font-mono`, large, if raid active show elapsed time updating live
- Small map thumbnail: glass panel, only this region highlighted with glow
- Back button: glass-styled, with left arrow, `font-mono` text

**Alert history section:**
- Section header: `font-mono`, uppercase, "ALERT HISTORY"
- Week chunks: each week block has a `font-mono` date range header
- Individual alerts: rows inside a glass panel, showing date, start/end times, duration, and type — all in `font-mono` for the data, `font-body` for labels
- Alternating row backgrounds (slightly different glass opacity for odd/even)
- "Load more" button: glass-panel styled button, `font-mono`, uppercase, centered

### 5.8 Mobile Bottom Navigation

On mobile (< 768px), add a fixed bottom nav bar:
- Glass panel, full width, ~60px height
- Three tabs: MAP (map icon), ALERTS (bell/siren icon), SETTINGS (gear icon)
- Active tab: `var(--accent-cyan)` color, subtle glow
- Inactive tabs: `var(--text-muted)`
- Icons: use Lucide icons or simple SVG icons
- `font-mono`, tiny uppercase labels below icons

### 5.9 Language Switcher

Two small pill buttons side by side: `EN` and `UA`
- Glass-styled pills
- Active language: `var(--accent-cyan)` border and text
- Inactive: `var(--text-muted)`, no border highlight
- `font-mono`, small, uppercase

### 5.10 Timezone Selector

Dropdown or pill selector:
- Glass-styled
- `font-mono` text
- Show selected timezone abbreviation (e.g., "EET")
- Dropdown options also glass-styled with hover highlight

---

## 6. Animation Specifications

### 6.1 Active Raid Pulse
```css
@keyframes raid-pulse {
  0%, 100% { opacity: 1; filter: drop-shadow(0 0 12px var(--alert-red-glow)); }
  50% { opacity: 0.85; filter: drop-shadow(0 0 24px var(--alert-red-glow)); }
}

.region--active {
  animation: raid-pulse 2.5s ease-in-out infinite;
}
```

### 6.2 Glass Shimmer
Already defined in Section 4. Duration: 8s. Applies to all `.glass-panel` elements.

### 6.3 Map Scan Line (very subtle)
```css
@keyframes scanline {
  0% { top: -2px; }
  100% { top: 100%; }
}

.map-container::after {
  content: '';
  position: absolute;
  left: 0;
  width: 100%;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--accent-cyan), transparent);
  opacity: 0.15;
  animation: scanline 6s linear infinite;
  pointer-events: none;
}
```

### 6.4 Status Change Transitions
All color/opacity/shadow changes: `transition: all 0.5s ease;`

### 6.5 Live Feed Ticker Scroll
```css
@keyframes ticker {
  0% { transform: translateX(100%); }
  100% { transform: translateX(-100%); }
}

.ticker-text {
  animation: ticker 25s linear infinite;
  white-space: nowrap;
}
```

### 6.6 Number Count-Up
When stat numbers change, use a brief CSS scale animation:
```css
@keyframes number-pop {
  0% { transform: scale(1); }
  50% { transform: scale(1.1); }
  100% { transform: scale(1); }
}
```

---

## 7. Performance Rules

- All animations use `transform` and `opacity` only (GPU accelerated). No animating `width`, `height`, `margin`, or `top/left`.
- `backdrop-filter: blur()` is expensive — limit to visible panels only. Don't apply to off-screen elements.
- Use `will-change: transform` on animated elements sparingly.
- The shimmer `::before` pseudo-element uses `pointer-events: none` so it doesn't interfere with clicks.
- On mobile, reduce or disable the shimmer animation and scan-line to save battery. Use `@media (max-width: 768px)` to simplify.
- Test on a real phone — if any animation causes jank, remove it.

---

## 8. What NOT to Do

- Do NOT use Inter, Roboto, Arial, or system fonts anywhere.
- Do NOT use purple gradients, pastel colors, or light/white backgrounds.
- Do NOT make it look like a generic SaaS dashboard or consumer app.
- Do NOT add decorative illustrations, emojis, or playful elements.
- Do NOT change component props, state logic, data fetching, routing, i18n keys, or timezone logic.
- Do NOT remove any existing functionality to accommodate the new design.
- Do NOT use heavy JavaScript animation libraries (like GSAP or Framer Motion) unless already installed. CSS animations only.
- Do NOT make the glass effect so strong that text becomes unreadable. Readability always wins over aesthetics.
