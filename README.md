# Country Website

Browse and search countries around the world. Built with React, Vite, and Tailwind CSS.

## Features

- **Search** – Find countries by name with real-time, debounced search
- **Filter by region** – Narrow down results by continent (Africa, Americas, Asia, Europe, Oceania)
- **Country details** – View flag, native name, population, region, sub-region, capital, currencies, languages, and bordering countries
- **Dark mode** – Toggle between light and dark themes
- **Responsive grid** – Adapts from 1 to 4 columns depending on screen size

## Tech Stack

- **React 19** – UI library
- **Vite 8** – Build tool and dev server
- **Tailwind CSS 4** – Utility-first CSS framework (class-based dark mode)
- **React Router 7** – Client-side navigation
- **Lodash** – Debouncing search input
- **Ionicons** – Icons (loaded via CDN)
- **ESLint** – Code linting with React-specific rules

## Data Source

All country data is fetched from the [REST Countries API](https://restcountries.com).

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Scripts

| Command           | Description              |
| ----------------- | ------------------------ |
| `npm run dev`     | Start development server |
| `npm run build`   | Build for production     |
| `npm run preview` | Preview production build |
| `npm run lint`    | Run ESLint               |

## Project Structure

```
src/
├── App.jsx                  # Root component, routing, dark mode state
├── main.jsx                 # React DOM entry point
├── index.css                # Global styles and Tailwind import
├── components/
│   ├── Header.jsx           # App title and dark mode toggle
│   ├── SearchBar.jsx        # Search input with magnifying glass icon
│   ├── FilterList.jsx       # Region filter dropdown
│   ├── CountryCard.jsx      # Country card (flag image + body)
│   └── CountryCardBody.jsx  # Country info (name, population, region, capital)
├── hooks/
│   ├── useCountries.jsx     # Fetch, search, and filter country list
│   └── useCountry.jsx       # Fetch a single country by alpha-3 code
└── pages/
    ├── HomePage.jsx         # Search bar, filter, and country grid
    └── CountryPage.jsx      # Full country detail page
```
