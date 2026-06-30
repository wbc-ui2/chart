<p align="center">
  <img src="https://cdn.jsdelivr.net/npm/@wbc-ui2/chart/logo/chart2.svg" alt="@wbc-ui2/chart" width="220" style="max-width: 100%;"/>
</p>

<p align="center">
  <strong>Charts as Data. Vue 2. ECharts.</strong><br/>
  <em>Pass a plain object — <code>{ Jan: 120, Feb: 200 }</code> — and get an Apache ECharts visualization. Simple key-values, typed data, full configs, GeoJSON, or a remote URL. Ship a chart in seconds, not a config file.</em>
</p>

<p align="center">
<a href="https://www.npmjs.com/package/@wbc-ui2/chart"><img src="https://img.shields.io/npm/v/@wbc-ui2/chart?color=1976D2" alt="npm"></a>
<a href="https://www.npmjs.com/package/@wbc-ui2/chart?activeTab=versions"><img src="https://img.shields.io/npm/dm/@wbc-ui2/chart?color=1976D2" alt="downloads"></a>
<a href="https://github.com/wbc-ui2/chart/blob/main/LICENSE"><img src="https://img.shields.io/npm/l/@wbc-ui2/chart?color=blue" alt="license"></a>
<a href="https://vuejs.org"><img src="https://img.shields.io/badge/vue-2.7%2B-42b883" alt="vue"></a>
</p>

<p align="center">
  <a href="https://chart2.wbc-ui.com">📘 Docs & Playground</a> ·
  <a href="https://github.com/wbc-ui2/chart">🐙 GitHub</a> ·
  <a href="https://chart2.wbc-ui.com">▶️ Playground</a> ·
  <a href="https://wbc-ui.com">💎 Pro</a>
</p>

<p align="center">
  <img src="./assets/hero-data-charts.webp"
       alt="@wbc-ui2/chart — data-driven charts powered by Apache ECharts"
       width="780"/>
</p>

<p align="center">
  <img src="./assets/mermaid-architecture.png"
       alt="Architecture diagram"
       width="680"/>
</p>

---

## Why?

**@wbc-ui2/chart** wraps [Apache ECharts](https://echarts.apache.org/) so you stop hand-writing chart configs. The `src` prop is polymorphic — pass the simplest thing that describes your data and the component infers the rest.

### Write a chart in one line

```html
<!-- Before: xAxis/yAxis/series boilerplate. After: key → value. -->
<WBChart :src="{ Q1: 120, Q2: 200, Q3: 150, Q4: 80 }" style="height: 350px;" />
```

### Type it when you want a specific shape

```html
<WBChart :src="{ type: 'pie', data: { Direct: 335, Email: 310, Ads: 234 } }" style="height: 400px;" />
```

### Or hand it a full ECharts config when you need full control

```html
<WBChart :src="fullEchartsOptions" style="height: 400px;" />
```

> **One component. One `<WBChart>` tag.** Simple data or full config — the same prop. Everything is data.

---

## What is @wbc-ui2/chart?

A **Vue 2.7+ component** — `<WBChart>` — that turns data into an ECharts visualization. Works standalone or as a plugin inside the `@wbc-ui2/core` (WBC) ecosystem.

| Surface | Role |
|---|---|
| `<WBChart :src="...">` | The renderer — detects the input shape and builds the ECharts option |
| `src` (polymorphic) | Full config · simple key-value · typed `{ type, data }` · GeoJSON · URL · local/served file |
| `theme` | ECharts theme name or custom theme object |
| `wbcObj` | WBC wrapper config (card, title, caption…) when used inside `@wbc-ui2/core` |

`src` accepts: a full ECharts options object, a simple `{ label: value }` map (→ bar chart), a typed `{ type: 'pie'|'line'|'scatter'|…, data }`, GeoJSON (auto-mapped), an `http(s)` URL, a local `./file.json` (via `require.context`), or a served `/file.json`. Auto-resizes via `ResizeObserver`.

**Who's it for?** Dashboards, analytics views, reports, and any app that needs charts without per-chart config boilerplate.

---

## Usage Examples

### Level 1 — Key-value → bar chart
```html
<WBChart :src="{ Mon: 120, Tue: 200, Wed: 150, Thu: 80, Fri: 70 }" style="height: 350px;" />
```

### Level 2 — Typed data
```html
<WBChart :src="{ type: 'line', data: { Jan: 820, Feb: 932, Mar: 901, Apr: 934 } }" style="height: 350px;" />
```

### Level 3 — Inside a WBC tree, styled
```html
<WBC :item="{
  comp: 'WBChart',
  options: {
    style: { height: '400px' },
    props: {
      src: { type: 'pie', data: { Chrome: 60, Firefox: 20, Safari: 15, Edge: 5 } },
      wbcObj: { default_0: '<~VCard,blue lighten-5 pa-4>', default_1: 'h3__Browser share|blue darken-1' }
    }
  }
}" />
```

---

## 🚀 Try it in 30 seconds

```bash
# Live interactive lab — paste any data, see the chart render
open https://chart2.wbc-ui.com
```

> Explore every input shape at **[chart2.wbc-ui.com](https://chart2.wbc-ui.com)** — paste data, switch chart types, copy the snippet back to your project.

---

## Installation

### Prerequisites

- **Node.js** ≥ 18 · **Vue 2.7.x** (Vue 3 tracked as `@wbc-ui3/chart`)
- **[`echarts`](https://www.npmjs.com/package/echarts)** ≥ 5 (the charting engine)
- **[`@wbc-ui2/core`](https://www.npmjs.com/package/@wbc-ui2/core)** — optional; only needed for `wbcObj` wrapping / local-file loading

### npm (recommended)

```bash
npm install @wbc-ui2/chart echarts

# Peer dependencies — install once per project
npm install vue@^2.7.16
# Optional, for WBC integration:
npm install @wbc-ui2/core
```

### Yarn / pnpm

```bash
yarn add @wbc-ui2/chart echarts vue@^2.7.16
pnpm add @wbc-ui2/chart echarts vue@^2.7.16
```

### Vue 2 plugin registration

```javascript
// main.js
import Vue from 'vue';
import WBChartPlugin from '@wbc-ui2/chart';
Vue.use(WBChartPlugin);
// Optional — register @wbc-ui2/core first for wbcObj + local-file loading:
// import wbcCore from '@wbc-ui2/core';
// Vue.use(wbcCore, { context: require.context('./src', true, /\.json$/) });
// Use <WBChart :src="..."> anywhere in your app.
```

### Troubleshooting common install errors

| Symptom | Cause | Fix |
|---|---|---|
| Chart doesn't render | No height on the element | ECharts needs a height: `style="height: 400px;"`. |
| `Cannot find module 'echarts'` | `echarts` is a peer dep, not bundled | `npm install echarts@^5`. |
| `WBC is not registered` (using `wbcObj`) | `@wbc-ui2/core` not registered | `Vue.use(wbcCore)` before `Vue.use(WBChartPlugin)`. |
| Local `./file.json` won't load | `require.context` not provided to core2 | `Vue.use(wbcCore, { context: require.context('./src', true, /\.json$/) })`. |

For worked examples, see [chart2.wbc-ui.com](https://chart2.wbc-ui.com).

---

## ⚡ The Component Under the Hood

<details>
<summary>Mermaid diagram (interactive fallback)</summary>
<p align="center">
  <img src="./assets/mermaid-under-the-hood.png"
       alt="Component architecture"
       width="680"/>
</p>
</details>

- **Polymorphic inference**: `src` is analyzed at runtime. Simple KV pairs become bar charts, structured objects map to specific types, and full configs pass through.
- **Auto-fetching**: Pass a URL or relative JSON file, and the component fetches and parses it asynchronously.
- **Responsive by default**: Integrated `ResizeObserver` automatically redraws the chart when the container bounds change.

---

## 💎 Free vs Pro

> **`@wbc-ui2/chart` is open-source and a complete charting component today** — every input shape, all ECharts chart types, themes, responsive resize, and WBC integration are free. The Pro lane follows the same open-core tiering as the underlying [`@wbc-ui2/core`](https://www.npmjs.com/package/@wbc-ui2/core) engine.

| Capability | Free | Pro |
|---|---|---|
| Polymorphic `src` (config / KV / typed / GeoJSON / URL / file) | ✅ Full | ✅ Full |
| All ECharts chart types + themes + responsive resize | ✅ Full | ✅ Full |
| WBC integration (`wbcObj`) | ✅ | ✅ |
| Depth / item caps on the rendered WBC tree | core2 free caps | ∞ (via core2 Pro) |
| Advanced engine hooks & headless extraction | — | ✅ (via core2 Pro) |

👉 **[Compare in detail →](https://wbc-ui.com/free-vs-pro)** · **[Buy Pro →](https://wbc-ui.com/pricing)**

---

## 🌐 Ecosystem

`@wbc-ui2/chart` is a sibling package in the **@wbc-ui2** monorepo. Every package is published to npm and shares the same versioning line.

| Package | What it adds | Status |
|---|---|---|
| [`@wbc-ui2/core`](https://www.npmjs.com/package/@wbc-ui2/core) | "UI as Data" engine — the foundation | 🟢 GA |
| [`@wbc-ui2/code`](https://www.npmjs.com/package/@wbc-ui2/code) | JSON-driven code editor + live run | 🟢 GA |
| **[`@wbc-ui2/chart`](https://www.npmjs.com/package/@wbc-ui2/chart)** | **ECharts integration** *(this package)* | 🟢 GA |
| [`@wbc-ui2/dataviewer`](https://www.npmjs.com/package/@wbc-ui2/dataviewer) | JSON / data-table explorer | 🟢 GA |
| [`@wbc-ui2/latex`](https://www.npmjs.com/package/@wbc-ui2/latex) | LaTeX math rendering | 🟢 GA |
| [`@wbc-ui2/mermaid`](https://www.npmjs.com/package/@wbc-ui2/mermaid) | Diagram-as-code rendering | 🟢 GA |
| [`@wbc-ui2/alert`](https://www.npmjs.com/package/@wbc-ui2/alert) | Notification / toast system | 🟢 GA |
| [`@wbc-ui2/press`](https://www.npmjs.com/package/@wbc-ui2/press) | Markdown-driven docs engine | 🟢 GA |

---

## Build artifacts

| Format | File |
|---|---|
| ESM | `dist/chart2.es.js` |
| UMD | `dist/chart2.umd.js` |

---

## 📄 License

MIT © [Wissem Boughamoura](https://github.com/wissemb11) · [wi-bg.com](https://www.wi-bg.com) · [wbc-ui.com](https://wbc-ui.com)
