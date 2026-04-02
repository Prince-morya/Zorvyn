# Zorvyn Finance Dashboard

A responsive financial dashboard built with React and Vite. The app focuses on a clean overview of balances, expenses, and monthly trends while keeping transaction management simple and readable.

## Project Overview

Zorvyn Finance Dashboard is a frontend-only finance workspace that uses mock data and local persistence. It simulates two user roles:

- Viewer: read-only access to all charts, insights, and transactions
- Admin: full access to add, edit, delete, and reset transactions

The UI is designed for quick scanning on desktop and mobile, with reusable sections for metrics, charts, insights, and transaction management.

## Features

- Summary cards for total balance, income, and expenses
- Monthly balance trend chart
- Spending breakdown chart by category
- Search, filter, and sort controls for transactions
- Role-based UI switching between viewer and admin
- Admin transaction form with add and edit support
- Insights panel with highest spending category, monthly comparison, and simple observations
- Local storage persistence for transactions, selected role, and theme
- Dark mode toggle
- Export visible transactions as CSV or JSON
- Responsive layout with empty-state handling

## Tech Stack

- React 19
- Vite 8
- Recharts
- Plain CSS with a modular component structure

## Project Structure

```text
src/
├─ components/
├─ context/
├─ data/
├─ utils/
├─ App.jsx
├─ App.css
├─ index.css
└─ main.jsx
```

## Setup Instructions

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

4. Run lint checks:

```bash
npm run lint
```

## Notes

- The app ships with seeded mock transactions for immediate exploration.
- Any transaction changes are saved to local storage in the browser.
- Export actions use the currently visible transaction list, so filters apply to exported data.
