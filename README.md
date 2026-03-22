# 🇺🇦 Ukraine Air Raid Alert Map

A real-time, interactive map of Ukraine displaying active air raid alerts across all 26 regions. Built to provide fast, reliable situational awareness for Ukrainians, the diaspora community, journalists, and international observers.

**Live site:** *(coming soon)*

---

## Features

- **Real-time alert data** — pulls live air raid alerts from the [alerts.in.ua](https://alerts.in.ua) API, updated every 30 seconds
- **Interactive SVG map** — all 26 oblasts color-coded by alert status (active raid, pre-alert, clear) with hover tooltips
- **Region detail pages** — click any region to view full alert history with timeline visualization, filterable by date
- **Bilingual** — full Ukrainian and English language support with one-click switching
- **Multi-timezone** — display times in EET, CET, UTC, ET, or PT
- **Mobile responsive** — fully usable on phones, tablets, and desktops
- **Tactical dark UI** — glassmorphism command-center aesthetic with animated elements

## Tech Stack

- **Framework:** Next.js (React) with TypeScript
- **Styling:** Tailwind CSS with custom glassmorphism system
- **Data source:** [alerts.in.ua](https://devs.alerts.in.ua/) API
- **Fonts:** JetBrains Mono, Bebas Neue, Outfit
- **Deployment:** Vercel

## Getting Started

### Prerequisites

- Node.js 18+
- An API token from [alerts.in.ua](https://devs.alerts.in.ua/)

### Installation

```bash
git clone https://github.com/sgaidam/Air-Raid.git
cd Air-Raid
npm install
```

### Environment Variables

Create a `.env.local` file in the root directory:

```
ALERTS_API_TOKEN=your_token_here
```

### Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Data Source

This app uses the [alerts.in.ua](https://alerts.in.ua) volunteer-built API, which aggregates official Ukrainian air raid alert data from government sources including the official "Air Alarm" Telegram channel, regional military administrations, and other verified sources.

## Author

Built by **Sofiia Gaidamaka**.

## License

This project is for non-commercial, informational use. The air raid alert data is provided by alerts.in.ua under their terms of service.

## Disclaimer

This application is not affiliated with the Ukrainian government. Do not use this for critical infrastructure or life-safety decisions. Data may be delayed. Always follow official local emergency instructions.
