# Implementation Plan: Startup Runway Calculator

**Goal**: Build a FREE tool that founders actually USE → Capture leads → Convert to clients.

---

## Product Overview

| Attribute          | Value                                          |
| ------------------ | ---------------------------------------------- |
| **Name**           | RunwayOS (working title)                       |
| **Type**           | Free Lead Magnet Tool                          |
| **Purpose**        | Attract founders → Capture emails → Convert    |
| **Hook**           | "When will your startup die?"                  |
| **Differentiator** | PDF export, share cards, "Default Alive" badge |

---

## Competitive Analysis

Existing tools (Pilot, RookieOven, Fincent, runwaycalculator.com) are:

- Static calculators with no scenario modeling
- No export functionality (founders can't share with investors)
- Generic design with no emotional resonance
- No email capture (missed lead opportunity)

**Our Edge**: Scenario sliders + PDF export + shareable cards + "Default Alive" badge

---

## Design References

| Site                           | What to Steal                                          |
| ------------------------------ | ------------------------------------------------------ |
| [Linear](https://linear.app)   | Clean dark mode, purpose-built feel, subtle animations |
| [Mercury](https://mercury.com) | Financial clarity, founder-friendly, trust signals     |
| [Stripe](https://stripe.com)   | Bold typography, developer-cred, dark-themed UI        |
| [Equals](https://equals.app)   | Modern spreadsheet aesthetic, data visualization       |

### Elements to AVOID

- ❌ Busy gradients or heavy visual noise
- ❌ Playful/cartoon illustrations (we're serious)
- ❌ Light mode (dark = financial/premium)
- ❌ Generic stock imagery
- ❌ Overly corporate/enterprise aesthetic
- ❌ Excessive animations that distract from data

---

## Core Features

### Calculator Inputs

- Current Cash (bank balance today)
- Monthly Revenue (MRR)
- Monthly Expenses (burn)

### Calculator Outputs

- **Runway** (months remaining — the HERO number)
- **Zero Cash Date** (exact calendar date)
- **"Default Alive?" Badge** (Paul Graham's survival metric)
- **Stress Score** (low/amber/critical based on runway)

### Scenario Modeling (Key Differentiator)

- Slider: "Cut expenses by X%" → See runway extend
- Slider: "Grow revenue by X%" → See runway extend
- Side-by-side scenario comparison
- Visual graph showing cash over time

### Export & Share (Lead Capture Hooks)

- **PDF Export**: Investor-ready one-pager (requires email)
- **Share Card**: Branded image for Twitter/LinkedIn
- **Email Capture**: Required for full analysis access

---

## User Flow

```
LANDING ("When will your startup die?")
        ↓
CALCULATOR (3 inputs → instant preview)
        ↓
PREVIEW (Runway number + basic chart)
        ↓
EMAIL GATE ("Enter email for full analysis + PDF")
        ↓
FULL RESULTS (Scenarios + Export + Share)
        ↓
CONVERSION ("I build tools like this")
```

---

## Page Structure (Single Page, Four Sections)

```
┌──────────────────────────────────────┐
│  SECTION 1: HERO + INPUTS            │
│  "When Will Your Startup Die?"       │
│  [Cash] [Revenue] [Expenses]         │
│  [Calculate]                         │
└──────────────────────────────────────┘
               ↓ scroll
┌──────────────────────────────────────┐
│  SECTION 2: RESULTS (The "Dashboard")│
│  [Main Layout: Grid System]          │
│                                      │
│  [Left Col: Key Metrics]             │
│  • Runway: 8.4 months (Big Number)   │
│  • Badge: Default Alive (Red/Green)  │
│  • Zero Cash Date: Oct 15, 2026      │
│                                      │
│  [Right Col: Interactive Chart]      │
│  • Cash Balance (Line Chart)         │
│  • Toggle: Show 'No Revenue' path    │
│                                      │
│  [Bottom Row: PRO INSIGHTS]          │
│  • Survival Gap: "Need +$4k MRR"     │
│  • Burn Ratio: Expenses vs Revenue   │
│  • 12-Month Projection: -$120k Cash  │
└──────────────────────────────────────┘
               ↓ scroll
┌──────────────────────────────────────┐
│  SECTION 3: SCENARIOS (Interactive)  │
│  [Control Panel]                     │
│  • Slider: Expense Cut (0-50%)       │
│  • Slider: Revenue Growth (0-20%)    │
│  • "Hire One Person" (Toggle -$5k)   │
│                                      │
│  [Impact Cards]                      │
│  • "Cutting 10% adds +1.2 months"    │
│  • "Hiring 1 dev reduces runway by 2m"│
│  [Export PDF] [Share on Twitter]     │
└──────────────────────────────────────┘
               ↓ scroll
┌──────────────────────────────────────┐
│  SECTION 4: CONVERSION               │
│  "You did in 30s what takes hours."  │
│  [Get a Free Teardown]               │
│  [See Tools I Built for Founders]    │
│  [Join Founder Tools Newsletter]     │
└──────────────────────────────────────┘
```

---

## UI Direction

- **Theme**: "Financial Clarity" — Dark mode default
- **Accent Colors**:
  - Green `#10B981` (healthy/positive)
  - Red `#F43F5E` (warning/danger)
  - Amber `#F59E0B` (caution zone)
  - Blue `#3B82F6` (interactive)
- **Typography**: Bold headlines, large numbers (runway is the HERO)
- **Mobile First**: Must work perfectly on phone

---

## Brand Guidelines

### Color Palette

| Token              | Hex       | Usage                                 |
| ------------------ | --------- | ------------------------------------- |
| `--bg-primary`     | `#0A0A0B` | Page background                       |
| `--bg-secondary`   | `#141415` | Card backgrounds                      |
| `--bg-tertiary`    | `#1E1E20` | Input fields, hover states            |
| `--text-primary`   | `#FAFAFA` | Headlines, runway number              |
| `--text-secondary` | `#A1A1AA` | Body text, labels                     |
| `--accent-green`   | `#10B981` | Healthy, positive, Default Alive: YES |
| `--accent-red`     | `#F43F5E` | Critical, danger, Default Alive: NO   |
| `--accent-amber`   | `#F59E0B` | Caution, warning zone                 |
| `--accent-blue`    | `#3B82F6` | Interactive elements, links           |
| `--border`         | `#27272A` | Subtle borders, dividers              |

### Typography

| Element       | Font  | Weight          | Size     |
| ------------- | ----- | --------------- | -------- |
| Headline      | Inter | 700 (Bold)      | 48-72px  |
| Subheadline   | Inter | 600 (Semibold)  | 24-32px  |
| Body          | Inter | 400 (Regular)   | 16-18px  |
| Caption       | Inter | 500 (Medium)    | 12-14px  |
| Runway Number | Inter | 800 (Extrabold) | 96-144px |

### Keywords to PRIORITIZE

- ✅ "When will your startup die?"
- ✅ "Default Alive" (Paul Graham authority)
- ✅ "Runway" (the #1 founder anxiety)
- ✅ "30 seconds" (speed/efficiency)
- ✅ "Investor-ready" (for PDF export)
- ✅ Numbers over words ("8.4 months" not "a few months")

### Keywords to AVOID

- ❌ "Free forever" (sounds cheap)
- ❌ "Tool" (boring — use "calculator")
- ❌ Generic startup jargon ("scale", "disrupt", "synergy")
- ❌ "AI-powered" (not relevant here)

---

## Tech Stack

| Layer     | Technology              |
| --------- | ----------------------- |
| Framework | Next.js 15 (App Router) |
| Styling   | Tailwind CSS v4         |
| Charts    | Recharts                |
| Animation | Motion                  |
| PDF       | @react-pdf/renderer     |
| Email     | Resend (optional)       |
| Hosting   | Vercel                  |

---

## File Structure

```
founder-runway/
├── app/
│   ├── page.tsx              # Single-page calculator
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Tailwind v4 config
├── components/
│   ├── Calculator/
│   │   ├── InputPanel.tsx
│   │   ├── ResultsDisplay.tsx
│   │   ├── ScenarioSliders.tsx
│   │   └── DefaultAliveBadge.tsx
│   ├── Charts/
│   │   └── RunwayChart.tsx
│   ├── Export/
│   │   ├── PDFExport.tsx
│   │   └── ShareCard.tsx
│   ├── EmailGate/
│   │   └── CaptureModal.tsx
│   └── Conversion/
│       └── CTASection.tsx
├── lib/
│   ├── calculations.ts       # Business logic
│   └── pdf-template.ts       # PDF generation
└── docs/
    ├── project_summary.md
    └── implementation_plan.md
```

---

## Business Logic

```typescript
// Net Burn Rate
netBurn = monthlyExpenses - monthlyRevenue

// Runway in Months
runway = currentCash / netBurn

// Zero Cash Date
zeroCashDate = today + (runway * 30 days)

// Default Alive Check (Paul Graham)
defaultAlive = revenueGrowthRate > burnGrowthRate

// Stress Score
stressScore =
  runway > 12 ? "healthy" :
  runway > 6 ? "amber" :
  "critical"

// NEW: Pro Insights Calculations
// 1. Survival Gap: How much extra MRR needed to stop burning cash?
survivalGap = monthlyExpenses - monthlyRevenue

// 2. Burn Ratio: How much are we spending for every $1 earned?
burnRatio = monthlyExpenses / monthlyRevenue

// 3. Daily Burn: Visceral "cost per day"
dailyBurn = netBurn / 30
```

---

## Conversion Strategy

**Emotional Moment Messaging**:

> "You just did in 30 seconds what most founders struggle with for hours.
> I build tools like this — but custom, embedded in YOUR product."

**CTAs (Priority Order)**:

1. **Primary**: "Get a Free Teardown" — Offer to analyze their product's UX
2. **Secondary**: "See 3 Tools I Built for Founders" — Case studies, not portfolio
3. **Tertiary**: "Join the Founder Tools Newsletter" — Email capture

---

## Distribution Plan

1. **X/Twitter**: "Built a free tool. How long til your startup dies?"
2. **LinkedIn**: Professional framing for founder audience
3. **Founder DMs**: "Made this for you. No catch."
4. **Product Hunt**: Launch for visibility
5. **Indie Hackers**: Share in relevant communities

---

## Success Metrics

| Metric          | Target             |
| --------------- | ------------------ |
| Calculators run | 100+ in first week |
| Emails captured | 30+                |
| Shares          | 15+                |
| Inbound DMs     | 5+                 |
| Booked calls    | 2-3                |

---

## Timeline

| Phase        | Dates           | Duration |
| ------------ | --------------- | -------- |
| Planning     | Feb 1           | ✅ Done  |
| Core Build   | Feb 2-5         | 4 days   |
| Export/Share | Feb 6           | 1 day    |
| Polish       | Feb 7           | 1 day    |
| Deploy       | Feb 8           | 1 day    |
| **Launch**   | **Feb 8, 2026** | 🚀       |

### Launch Checklist

- [ ] Tool live on Vercel
- [ ] OG image / social card ready
- [ ] X/Twitter thread drafted
- [ ] LinkedIn post drafted
- [ ] Product Hunt submission prepared
- [ ] 10 founder DMs ready to send
