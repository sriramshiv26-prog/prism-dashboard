# Prism Dashboard Framework

**A portable, reusable dashboard component library that transforms any data into beautiful, responsive multi-page dashboards — without vendor lock-in.**

## Features

✨ **6 Reusable Components**
- KPI Card — Single metric with trend indicator
- Time Series Chart — Trends over time (30/60/90 days)
- Heatmap — 2D intensity visualization
- Data Table — Sortable, filterable, pivotable
- Geographic Map — Location-based data visualization
- Bar/Pie Chart — Comparison and composition

🎨 **Design System**
- TypeUI color tokens (semantic colors)
- CSS variable system
- Responsive grid (12-column layout)
- Dark mode support
- WCAG AA accessibility

🚀 **Features**
- 3-page standard template (Executive/Detailed/Data)
- Sidebar filters with multiple data types
- PDF export (professional reports)
- CSV/JSON export (data extraction)
- Real-time data binding
- Auto-refresh with configurable intervals

📦 **Zero Dependencies on External Platforms**
- Works with React, Vue, or vanilla JavaScript
- Can be embedded in Next.js, Electron, static sites
- No vendor lock-in (unlike Databricks, Tableau, Looker)
- Full local data processing option

## Quick Start

### Installation

```bash
npm install prism-dashboard
```

### Basic Usage

```jsx
import { KPICard, TimeSeriesChart } from 'prism-dashboard';

function App() {
  return (
    <>
      <KPICard label="Critical Findings" value={4} severity="critical" />
      <TimeSeriesChart title="30-Day Trend" data={data} />
    </>
  );
}
```

## Use Cases

Reusable across 6+ projects:
- Cyber Sierra Atlas (security findings dashboard)
- CISSP Study Platform (quiz analytics)
- OSINT Platform (investigation tracking)
- Second Brain (knowledge synthesis)
- Task Cost Analysis (budget tracking)
- Any future project (plug & play)

## Tech Stack

- React 18 + TypeScript
- Tailwind CSS + TypeUI tokens
- Chart.js (visualizations)
- Leaflet.js (maps)
- Vite (build)

## Development

```bash
git clone https://github.com/sriramshiv26-prog/prism-dashboard.git
cd prism-dashboard
npm install
npm run dev
npm run storybook
```

## License

Apache 2.0

---

**Built with ❤️ using local LLMs (Ollama)**
