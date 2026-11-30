# Founder Runway (RunwayOS)

A startup runway calculator that tells founders when they will run out of money, and lets them test what changes if they cut costs or grow revenue.

**Live demo:** [founder-runway.vercel.app](https://founder-runway.vercel.app)

## What it does

Enter three numbers: **cash in the bank**, **monthly recurring revenue (MRR)** and **monthly burn**. The app shows:

- **Runway:** how many months of cash are left, and the date cash reaches zero.
- **Default Alive or Default Dead:** whether the company reaches profitability before the money runs out, using Paul Graham's test.
- **Stress level:** healthy (more than 12 months), amber (6 to 12 months) or critical (6 months or less).
- **A 14-month cash chart** that compares your current path with the scenario you are testing.
- **Pro insights:** the extra MRR needed to break even, the burn-to-revenue ratio and the daily burn.

### Scenario modeling

Two sliders let you test changes without editing your base numbers:

- **Expense reduction:** cut burn by up to 50%.
- **Revenue growth:** raise MRR by up to 100%.

You can save named scenarios and switch between them to compare plans.

### Fundraising calculator

Pick a target runway (for example, 18 months). The app works out how much to raise to cover that period, then adds a 20% buffer for unexpected costs.

### Sharing and export

- **Shareable link:** your numbers are stored in the URL, so a copied link opens with the same values.
- **Share card:** generates a 1200 × 628 image for social media in the browser, using HTML Canvas.
- **PDF export:** downloads a one-page runway analysis, built in the browser with `@react-pdf/renderer`.

Everything runs in the browser. There is no backend, and nothing you enter is sent to a server.

## Tech stack

| Area | Tools |
|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling and motion | Tailwind CSS 4, Motion |
| Charts | Recharts |
| Export | `@react-pdf/renderer` (PDF), HTML Canvas (share image) |
| Icons | Lucide |
| Hosting | Vercel |

## How the numbers are calculated

All the financial logic lives in one place, `lib/calculations.ts`, so the dashboard, chart and PDF use the same results.

```
effective burn = burn × (1 − expense reduction %)
effective MRR  = MRR × (1 + revenue growth %)
net burn       = effective burn − effective MRR
runway         = cash ÷ net burn        (unlimited if net burn ≤ 0)
```

- The company is **Default Alive** when it is profitable now, or would be under the scenario.
- **Daily burn** is net burn ÷ 30.5.
- The **fundraising target** is net burn × target months × 1.2.

## Project structure

```
app/
  page.tsx                 Main page: inputs, results, scenarios, fundraising
  data/mockData.ts         Default input values
components/
  Dashboard/               Sidebar inputs, results, chart, insights, scenarios, fundraising
  Export/                  Share card (Canvas) and PDF export
  Conversion/              Call-to-action section
  ui/                      Reusable UI pieces (cards, inputs, animated numbers)
lib/
  calculations.ts          Runway, scenario and chart calculations
  url-state.ts             Syncs inputs with URL parameters for shareable links
  pdf-template.tsx         Layout of the exported PDF
  config.ts                Site name, links and call-to-action text
docs/                      Project summary, plan and task notes
```

## Running it locally

```bash
git clone https://github.com/chiizzy1/founder-runway.git
cd founder-runway
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). No environment variables are needed.

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Builds for production |
| `npm run start` | Runs the production build |
| `npm run lint` | Runs ESLint |

To change the site name, links or call-to-action text, edit `lib/config.ts`.

## Shareable link parameters

| Parameter | Meaning | Allowed values |
|---|---|---|
| `cash` | Cash in the bank | 0 or more |
| `mrr` | Monthly recurring revenue | 0 or more |
| `burn` | Monthly burn | 0 or more |
| `er` | Expense reduction (%) | 0 to 50 |
| `rg` | Revenue growth (%) | 0 to 100 |

Example: `/?cash=500000&mrr=20000&burn=60000&er=10`
