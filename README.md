# Sunflower Analytics

Advanced Frontend · Assignment 1 · Yersultan Zhanartov · CSE-2604M

A React single-page application for exploring sunflower seed yield and growing conditions in Kazakhstan. All 20 observations from 2023 to 2026 are **synthetic**. They illustrate the interface and cannot support agricultural conclusions or model evaluation.

## Run locally

Use Node.js 24 with npm. In the project directory run

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Close the terminal or press Ctrl+C to stop it. On a fresh machine the first install needs internet access. No API key, database or backend is required.

| Command | Result |
| --- | --- |
| `npm run build` | Create the production site in dist/ |
| `npm run preview` | Serve the built site locally after building |

## Demonstration

1. In **Overview**, select 2026 and click the Pavlodar bar. The region panel shows 1.86 t/ha. The chart also supports Tab followed by Enter or Space.
2. Switch to 2024. Pavlodar now shows 1.66 t/ha. In **Regions**, search for Akmola and select its row.
3. Click **Compare regions** and pick Kostanay as B. The difference is 1.47 − 1.83 = −0.36 t/ha. Region B cannot duplicate A.
4. To demonstrate an error, use the browser developer tools to block the request ending in `/api/records.json` and reload. Unblock the request, then click **Try again**. Throttling the connection makes the loading state easier to see.

## Project structure

```text
public/api/records.json       Mock HTTP response for 2023–2026
public/fonts/                 Local DM Sans font and its license
src/main.jsx                  Provider composition, header and hash navigation
src/features/overview/        Summary cards and a Recharts bar chart
src/features/regions/         Local search and region selection
src/features/comparison/      Two selectors and a signed difference table
src/shared/records.js         Fetch, validation and season list
src/shared/RecordsProvider.jsx  Async lifecycle and useRecords
src/shared/SelectionProvider.jsx  Year, region and useSelection
src/shared/metrics.js         Means, units and differences
src/shared/Details.jsx        Region panel shared by Overview and Regions
src/style.css                 Responsive styles
```

Feature containers call custom hooks and pass values and callbacks into views. No feature imports another feature. A hash change swaps the visible page while the providers stay mounted. Refreshing resets the year and region. Only the search query and second comparison choice belong to their respective screens.

## Data definitions

Each row has a unique ID, region and year. The example season is May through August for the weather and vegetation fields. Temperature is the seasonal mean in °C, rainfall is the seasonal total in mm and peak NDVI is the highest vegetation index in the interval. Seed yield is the harvest outcome in tonnes per hectare. Dashboard means give each region equal weight. A national yield estimate would require area data.

## Credits

The visual style adapts the student's previous Sunflower coursework. DM Sans is distributed under the [SIL Open Font License](public/fonts/LICENSE). The icons come from Lucide. The chart uses Recharts.
