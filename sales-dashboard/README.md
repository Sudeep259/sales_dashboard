# 📊 Springer Capital Sales Dashboard

A production-grade sales analytics dashboard built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, and **Recharts**, following the **Atomic Design** principle.

---

## 🚀 What This Project Does

This application visualizes annual sales performance data for 2022, 2023, and 2024. Key features include:

- 📅 **Year selector** — toggle between 2022, 2023, 2024
- 📈 **Multiple chart types** — Bar, Line, and Area charts (switchable)
- 🔍 **Custom filter input** — set a minimum revenue threshold to filter chart data
- 📊 **Units sold chart** — monthly volume breakdown
- 🔁 **Year-over-year comparison** — overlay all three years on one chart
- 📦 **Stat cards** — total revenue, profit, units, and margin at a glance
- 🎨 **Dark theme** — sleek editorial design with Syne + DM Sans typography

---

## 🏗️ Project Structure (Atomic Design)

```
src/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Redirects to /dashboard
│   ├── globals.css         # Global styles + font imports
│   └── dashboard/
│       └── page.tsx        # Dashboard route
├── components/
│   ├── atoms/              # Smallest reusable UI units
│   │   ├── StatCard.tsx
│   │   ├── YearSelector.tsx
│   │   ├── ChartTypeSelector.tsx
│   │   └── FilterInput.tsx
│   ├── molecules/          # Composed atoms
│   │   ├── SalesChart.tsx
│   │   ├── UnitsChart.tsx
│   │   └── YearComparisonChart.tsx
│   └── organisms/          # Full sections
│       └── Dashboard.tsx
├── lib/
│   └── data.ts             # Mock sales data + formatting utilities
└── types/
    └── index.ts            # TypeScript interfaces
```

---

## 🛠️ Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| Next.js | 15.0.0 | React framework, file-based routing, SSG |
| TypeScript | ^5 | Type safety across all components |
| Tailwind CSS | ^3.4 | Utility-first styling |
| Recharts | ^2.13 | Chart components (Bar, Line, Area) |
| Lucide React | ^0.263 | Icon library |

---

## ⚙️ Setup & Run

### Prerequisites
- Node.js 18.17+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/sales-dashboard.git
cd sales-dashboard

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

---

## 📦 Data Source

Sales data is mocked from Kaggle-style retail sales datasets. The data structure represents:
- Monthly revenue, units sold, and profit for 2022–2024
- Realistic growth patterns (+27.6% in 2023, +28.3% in 2024)

To swap in real data, replace the arrays in `src/lib/data.ts` with your API response.

---

## ✨ Enhancements Implemented

- ✅ **Custom Filter Input** — users set their own minimum revenue threshold
- ✅ **Multiple Chart Types** — Bar / Line / Area switcher
- ✅ **Year-over-Year comparison chart**
- 🔲 API Integration (future: replace mock data with live endpoint)

---

## 📸 Screenshots

> Dashboard displays stat cards, monthly revenue/profit chart, units chart, and YoY comparison.

---

## 👤 Author

Built for the Springer Capital Front-end Software Development Internship Final Assessment.
