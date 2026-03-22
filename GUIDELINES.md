# UKRAINE AIR RAID ALERT MAP — Project Guidelines

> **For use with Cursor AI / Claude Code**
> Author: Sofiia | March 2026 | Version 1.0

---

## 1. Project Overview

This app displays a live, interactive map of Ukraine showing which regions currently have active air raid alerts due to drone attacks, missile threats, or other dangers. Users can view the current status of all 26 regions at a glance and drill into the alert history of any specific region.

The app must be bilingual (Ukrainian and English), support multiple time zones, and be designed from the start to connect to a live data API when the API token becomes available.

### 1.1 Core Purpose

- **Primary goal:** Show real-time air raid alert status for every region of Ukraine on an interactive SVG map.
- **Secondary goal:** Provide historical alert data per region, filtered by date, with duration information.
- **Tertiary goal:** Serve as a useful English-language resource for the international community tracking the situation in Ukraine.

### 1.2 Target Users

Ukrainian citizens checking alert status across the country, diaspora Ukrainians abroad who want to monitor the safety of their home regions, international observers and journalists, and NGO workers (including Eyes on Ukraine) who need situational awareness.

---

## 2. Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js (React) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Backend / Database | Supabase (PostgreSQL + real-time subscriptions) |
| Map Rendering | Inline SVG from provided `index.js` file (26 regions) |
| Alert Data API | alerts.in.ua API (token required, see Section 7) |
| Hosting / Deployment | Vercel |
| Internationalization | next-intl or react-i18next (Ukrainian + English) |

---

## 3. App Structure & Pages

### 3.1 Main Page (Home / Dashboard)

The main page is the core of the app. It has two side-by-side sections:

**LEFT SIDE — Interactive SVG Map:**

The interactive SVG map of Ukraine, divided by all 26 regions. Each region is color-coded based on its current alert status:

| Status | Color | Meaning |
|--------|-------|---------|
| Active Air Raid | RED (`#EF4444`) — with subtle pulse/glow animation | Air raid alert is currently active |
| Pre-Alert | YELLOW/AMBER (`#F59E0B`) | Threat detected, alert may be imminent |
| No Alert | DEFAULT (light gray or green `#22C55E`) | No active threat |

The ENTIRE region should fill with the corresponding color, not just an outline or dot. When a region changes status, the color transition should be animated (smooth CSS transition, about 0.5 seconds).

**Hover behavior:** When a user hovers over a region on the map, show a tooltip with: region name, current status, and the time the current alert started (if active).

**Click behavior:** When a user clicks a region, navigate them to that region's detail page (see Section 3.3).

**RIGHT SIDE — Sidebar Region List:**

A sidebar list of all 26 regions showing their current alert status. Each row shows:
- A colored status indicator dot
- The region name (in the selected language)
- The time since the alert started (if active)

The list should be sortable: by name (A-Z), by status (active alerts first).

Include a count summary at the top, e.g.: "7 regions under alert, 3 pre-alert, 16 clear."

### 3.2 Responsive Layout

- **Desktop (>1024px):** Map on the left (~60% width), sidebar list on the right (~40%).
- **Tablet (768–1024px):** Map on top, list below.
- **Mobile (<768px):** Map on top (full width, scrollable), list below. The map should remain usable on mobile with pinch-to-zoom or tap-to-select regions.

### 3.3 Region Detail Page

**URL structure:** `/region/[region-id]` (e.g., `/region/kyiv`, `/region/kharkiv`)

This page shows the full alert history for a specific region. It must include:

1. Region name and current status (with the same color coding as the main map).
2. A date picker/filter allowing the user to select a specific day. Default to today. The date list should go back to January 1, 2026. Dates should be shown as: "Today", "Yesterday", then "March 19, 2026", "March 18, 2026", etc.
3. For each selected day, show a list of all alerts that occurred: start time, end time, duration (e.g., "2h 14m"), and alert type (air raid, missile, drone, etc.).
4. A small map thumbnail in the corner showing just this region highlighted.
5. A "Back to full map" link/button.

---

## 4. Complete Region List

The app MUST include ALL 26 regions. Do not skip any. The SVG map in `index.js` uses the following IDs, which must be matched exactly in the codebase:

| # | SVG ID | English Name | Ukrainian Name |
|---|--------|-------------|----------------|
| 1 | `cherkasy` | Cherkasy Oblast | Черкаська область |
| 2 | `chernihiv` | Chernihiv Oblast | Чернігівська область |
| 3 | `chernivtsi` | Chernivtsi Oblast | Чернівецька область |
| 4 | `crimea` | Crimea (AR Crimea) | Автономна Республіка Крим |
| 5 | `dnipropetrovsk` | Dnipropetrovsk Oblast | Дніпропетровська область |
| 6 | `donetsk` | Donetsk Oblast | Донецька область |
| 7 | `ivano-frankivsk` | Ivano-Frankivsk Oblast | Івано-Франківська область |
| 8 | `kharkiv` | Kharkiv Oblast | Харківська область |
| 9 | `kherson` | Kherson Oblast | Херсонська область |
| 10 | `khmelnytskyi` | Khmelnytskyi Oblast | Хмельницька область |
| 11 | `kirovohrad` | Kirovohrad Oblast | Кіровоградська область |
| 12 | `kyiv` | Kyiv Oblast | Київська область |
| 13 | `kyiv-city` | Kyiv City | місто Київ |
| 14 | `luhansk` | Luhansk Oblast | Луганська область |
| 15 | `lviv` | Lviv Oblast | Львівська область |
| 16 | `mykolaiv` | Mykolaiv Oblast | Миколаївська область |
| 17 | `odessa` | Odessa Oblast | Одеська область |
| 18 | `poltava` | Poltava Oblast | Полтавська область |
| 19 | `rivne` | Rivne Oblast | Рівненська область |
| 20 | `sumy` | Sumy Oblast | Сумська область |
| 21 | `ternopil` | Ternopil Oblast | Тернопільська область |
| 22 | `vinnytsia` | Vinnytsia Oblast | Вінницька область |
| 23 | `volyn` | Volyn Oblast | Волинська область |
| 24 | `zakarpattia` | Zakarpattia Oblast | Закарпатська область |
| 25 | `zaporizhia` | Zaporizhzhia Oblast | Запорізька область |
| 26 | `zhytomyr` | Zhytomyr Oblast | Житомирська область |

---

## 5. Key Features

### 5.1 Language Switcher

A toggle button (visible in the header/nav bar) that lets users switch between Ukrainian (Українська) and English.

- Default language: Ukrainian.
- The selected language should be saved to `localStorage` so it persists between visits.
- ALL UI text must be translated: region names, status labels, button text, headers, date labels, tooltips, error messages.
- Use a standard i18n approach with translation files (e.g., JSON files for each locale: `uk.json` and `en.json`).

### 5.2 Time Zone Selector

A dropdown in the header allowing users to choose which time zone all times are displayed in.

Supported time zones:

| Abbreviation | Full Name | UTC Offset |
|-------------|-----------|------------|
| EET | Eastern European Time (Ukraine's time zone) | UTC+2 |
| CET | Central European Time | UTC+1 |
| UTC | Coordinated Universal Time | UTC+0 |
| ET / EST | Eastern Time (US) | UTC-5 |
| PT / PST | Pacific Time (US) | UTC-8 |

- Default time zone: EET (Ukraine's local time).
- The selected time zone should be saved to `localStorage`.
- All timestamps throughout the app (alert start times, end times, history entries) must respect the selected time zone.
- Handle daylight saving time correctly (EET becomes EEST in summer, ET becomes EDT, etc.).

### 5.3 Real-Time Updates

When the live API is connected, the map must update in real time without the user needing to refresh the page.

Architecture: The backend polls the alerts.in.ua API periodically (every 15–30 seconds), writes changes to the Supabase database, and the frontend subscribes to those changes via Supabase real-time subscriptions.

- When a region's status changes, the SVG region color should animate smoothly to the new color.
- The sidebar list should also update instantly.

### 5.4 Static / Demo Mode (Phase 1)

Since the API token is not yet available, build the app first in "demo mode" with mock/static data.

- Create a mock data file (e.g., `mockAlerts.ts`) that simulates realistic alert data for all 26 regions.
- Include a mix of active alerts, pre-alerts, and clear statuses.
- Include mock history data for at least a few regions going back several days.
- **Critical:** The app should be structured so that swapping from mock data to live API data requires changing ONLY the data-fetching layer, not the UI components.

---

## 6. UI and Design Guidelines

### 6.1 Visual Style

- Clean and minimal. This is a safety/information tool, not a flashy consumer app.
- Dark mode by default (dark background helps the colored map regions stand out).
- Optionally support a light mode toggle.
- Use clear, readable typography. No decorative elements.
- The map should be the visual centerpiece.

### 6.2 Color Palette

| Element | Dark Mode | Light Mode |
|---------|-----------|------------|
| Background | `#0F172A` (slate-900) | `#F8FAFC` (slate-50) |
| Text | `#F1F5F9` (slate-100) | `#1E293B` (slate-800) |
| Alert Active (Red) | `#EF4444` | `#DC2626` |
| Pre-Alert (Yellow) | `#F59E0B` | `#D97706` |
| Clear (Green/Gray) | `#22C55E` or `#334155` | `#16A34A` or `#E2E8F0` |
| Map borders | `#475569` (slate-600) | `#94A3B8` (slate-400) |

### 6.3 Animations

- Regions with active air raids should have a subtle pulsing glow animation (a CSS keyframe that gently brightens and dims the red fill).
- Color transitions between states should take approximately 0.5 seconds (CSS transition on the fill property).
- Do NOT use heavy animations that would slow performance on mobile devices.

---

## 7. API Integration Plan

### 7.1 Data Source: alerts.in.ua

The primary data source is the **alerts.in.ua** API. It is a volunteer-built service that aggregates official Ukrainian air raid alert data from government Telegram channels and other verified sources.

- API documentation: https://devs.alerts.in.ua
- To get a token: fill out the request form on the developer page. Tokens are free for non-commercial use.

### 7.2 Key API Endpoints

- **Active alerts:** `GET https://api.alerts.in.ua/v1/alerts/active.json` — returns all currently active alerts across Ukraine, including alert type, region, and start time.
- **Alert history by region:** `GET https://api.alerts.in.ua/v1/regions/{uid}/alerts/{period}.json` — returns historical alerts for a specific region, with periods like `month_ago`, `week_ago`.
- **Air raid statuses:** `GET https://api.alerts.in.ua/v1/alerts/air_raid_statuses.json` — returns simplified active/inactive status for each oblast.
- All requests require an `Authorization: Bearer {token}` header.

### 7.3 Architecture: Backend Proxy

**IMPORTANT: Never expose the API token in frontend code.** The alerts.in.ua documentation explicitly requires using a backend proxy for public-facing services.

The architecture should be:
1. A Next.js API route (or Supabase Edge Function) calls the alerts.in.ua API with the token stored as a server-side environment variable.
2. This backend route writes alert data to the Supabase database.
3. The frontend subscribes to Supabase real-time changes and reads from the database — never directly from alerts.in.ua.

### 7.4 Mapping API Region IDs to SVG IDs

The alerts.in.ua API uses its own region UIDs (numeric IDs). Your SVG map uses string IDs (e.g., `kharkiv`, `kyiv-city`). You need a mapping file that connects each API region UID to the corresponding SVG region ID. Create this as a config file (e.g., `regionMapping.ts`) and include both the English and Ukrainian names for each region.

---

## 8. Database Schema (Supabase)

### 8.1 Tables

**Table: `regions`**

| Column | Type | Description |
|--------|------|-------------|
| `id` | text (PK) | Matches SVG ID (e.g., `kharkiv`) |
| `name_en` | text | English name |
| `name_uk` | text | Ukrainian name |
| `api_uid` | integer | alerts.in.ua numeric UID |
| `current_status` | text | `active`, `pre_alert`, or `clear` |
| `current_alert_type` | text (nullable) | `air_raid`, `missile`, `drone`, etc. |
| `alert_started_at` | timestamptz (nullable) | When current alert started |
| `updated_at` | timestamptz | Last update time |

**Table: `alert_history`**

| Column | Type | Description |
|--------|------|-------------|
| `id` | uuid (PK) | Auto-generated |
| `region_id` | text (FK → regions.id) | Which region |
| `alert_type` | text | Type of alert |
| `started_at` | timestamptz | Alert start time |
| `ended_at` | timestamptz (nullable) | Alert end time |
| `duration_seconds` | integer (nullable) | Computed when alert ends |
| `source` | text | e.g., `alerts.in.ua` |

### 8.2 Real-Time Subscriptions

Enable Supabase Realtime on the `regions` table so the frontend receives instant updates when `current_status`, `current_alert_type`, or `alert_started_at` change.

---

## 9. Recommended File Structure

```
ukraine-alerts/
├── app/                          (Next.js App Router)
│   ├── layout.tsx                (root layout with providers: i18n, timezone, theme)
│   ├── page.tsx                  (main dashboard page)
│   └── region/[id]/page.tsx      (region detail page)
├── components/
│   ├── UkraineMap.tsx            (SVG map component with dynamic coloring)
│   ├── RegionPath.tsx            (individual SVG region with hover/click/animation)
│   ├── RegionList.tsx            (sidebar list of all regions)
│   ├── RegionListItem.tsx        (single row in the sidebar list)
│   ├── AlertHistoryTable.tsx     (alert history for a specific region)
│   ├── LanguageSwitcher.tsx
│   ├── TimeZoneSelector.tsx
│   ├── StatusBadge.tsx           (colored badge component)
│   └── Tooltip.tsx
├── data/
│   ├── regions.ts                (SVG path data from index.js + region metadata)
│   ├── mockAlerts.ts             (static demo data)
│   └── regionMapping.ts          (API UID → SVG ID mapping)
├── lib/
│   ├── supabase.ts               (Supabase client setup)
│   ├── api.ts                    (backend data-fetching functions)
│   ├── timezone.ts               (timezone conversion utilities)
│   └── i18n/                     (translation files: en.json, uk.json)
└── public/                       (static assets)
```

---

## 10. Phased Build Plan

Build this app in phases. Complete each phase fully before moving to the next.

### Phase 1: Static Map with Mock Data

1. Set up the Next.js + TypeScript + Tailwind project.
2. Import the SVG map data from `index.js` and render the Ukraine map as an inline SVG with all 26 regions.
3. Create mock alert data with a realistic mix of statuses.
4. Implement region color-coding (red/yellow/default) based on mock data.
5. Build the sidebar region list alongside the map.
6. Add hover tooltips on map regions.
7. Make the layout responsive (desktop, tablet, mobile).

### Phase 2: Region Detail Pages + History

1. Create the region detail page (`/region/[id]`).
2. Build the date picker/filter (Today, Yesterday, then specific dates back to Jan 1, 2026).
3. Display alert history list with start time, end time, duration, and type.
4. Make clicking a map region or list item navigate to that region's detail page.

### Phase 3: Language & Time Zone

1. Set up the i18n system with translation files for Ukrainian and English.
2. Add the language switcher button in the header.
3. Translate ALL user-facing text in both languages.
4. Add the time zone selector dropdown in the header.
5. Implement time zone conversion for all displayed timestamps.
6. Save language and time zone preferences to `localStorage`.

### Phase 4: Supabase + Live Data

Once the API token is obtained:

- Set up Supabase project and create the database tables (see Section 8).
- Build the backend proxy (Next.js API route) to poll alerts.in.ua.
- Connect the frontend to Supabase real-time subscriptions.
- Replace mock data with live data throughout the app.
- Deploy to Vercel with environment variables for the API token and Supabase credentials.

### Phase 5: Polish & Deploy

- Add dark/light mode toggle.
- Add pulse animation on active-alert regions.
- Performance optimization (lazy loading, memoization of SVG paths).
- SEO and Open Graph meta tags.
- Error handling and loading states throughout.
- Accessibility audit (screen reader support, keyboard navigation).

---

## 11. Important Rules for the AI Coding Assistant

When building this app, follow these rules:

- **DO NOT skip regions.** All 26 regions must be present in the map, sidebar list, and database. Verify the count every time you modify the region list.
- **DO NOT hardcode alert data in UI components.** All alert data must flow from the data layer (mock file or Supabase). Components receive data via props or context.
- **DO NOT expose the API token in frontend code.** It must be a server-side environment variable only, accessed through API routes.
- **DO use the provided SVG path data from `index.js`.** Do not generate new map paths or use a different map library. The SVG data is already correct and tested.
- **DO keep the data-fetching layer separate from the UI.** When switching from mock data to live API, only the data source should change. No UI component should need modification.
- **DO handle edge cases:** regions with no data yet, API errors, network timeouts, and invalid date selections. Always show a helpful message rather than a broken UI.
- **DO build mobile-first.** The responsive layout is not optional. Test at 375px (mobile), 768px (tablet), and 1280px+ (desktop) widths.
- **DO commit frequently** with descriptive messages. Each phase should have multiple commits, not one giant commit at the end.

---

## 12. Getting the API Token

1. Go to https://devs.alerts.in.ua and fill out the form to request a free API token.
2. In the description, explain that this is a non-commercial project to help people monitor air raid alerts.
3. The token is typically issued within a few days.
4. Once received, store it as an environment variable named `ALERTS_API_TOKEN` in your `.env.local` file (for local development) and in Vercel's environment variables (for production).
5. **Never commit this token to Git.**

---

## 13. Reference Links

- alerts.in.ua (live alert map): https://alerts.in.ua
- alerts.in.ua developer API docs: https://devs.alerts.in.ua
- alerts.in.ua Python library: https://github.com/alerts-ua/alerts-in-ua-py
- ukrainealarm.com API (alternative): https://api.ukrainealarm.com
- Supabase documentation: https://supabase.com/docs
- Next.js documentation: https://nextjs.org/docs
- Vercel deployment: https://vercel.com/docs
