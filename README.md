# Country Website

Browse, search, and explore countries around the world with infinite scroll, region filtering, and dark mode.

Built with **React 19**, **Vite 8**, **Tailwind CSS 4**, and **Zustand**.

---

## Tech Stack

| Layer | Technology |
|---|---|
| UI | React 19 |
| Build | Vite 8 |
| Styling | Tailwind CSS 4 (class-based dark mode) |
| Routing | React Router 7 |
| State Management | Zustand 5 |
| API | REST Countries API |
| Utilities | Lodash (debounce) |
| Linting | ESLint |

---

## Project Structure

```
src/
├── main.jsx                         # Entry point, BrowserRouter
├── App.jsx                          # Root layout, routes, dark mode class
├── index.css                        # Tailwind imports + global styles
│
├── store/                           # Zustand state management
│   ├── themeStore.jsx               # Dark mode toggle (global)
│   ├── countriesStore.jsx           # Country list + search/filter/pagination
│   └── countryStore.jsx             # Individual country detail with caching
│
├── components/
│   ├── Header.jsx                   # App title + dark mode toggle
│   ├── SearchBar.jsx                # Debounced search input
│   ├── FilterList.jsx               # Region filter dropdown
│   ├── CountryCard.jsx              # Country card (flag + info)
│   └── CountryCardBody.jsx          # Country info (name, population, region, capital)
│
└── pages/
    ├── HomePage.jsx                 # Country grid with infinite scroll
    └── CountryPage.jsx              # Full country detail with border links
```

---

## State Management (Zustand)

Three stores replace the previous local `useState` + custom hooks pattern.

### themeStore
```
State:      darkMode (boolean)
Actions:    toggleDarkMode()
Scope:      Global — any component reads/writes without prop drilling
```

### countriesStore
```
State:      countries[], loading, error, hasMore, fetchedParams
Actions:    fetchCountries(search, region, offset)
Scope:      HomePage — persists across navigations so going back doesn't re-fetch
Caching:    Skips re-fetch if params haven't changed AND data already loaded
```

### countryStore
```
State:      countriesCache{code: country}, loading, error
Accessors:  getCountry(code)
Actions:    fetchCountry(code)
Scope:      CountryPage — caches by alpha-3 code
Caching:    Skips API call if code already in cache; border country navigation is instant
```

---

## Data Flow

```
User action → Component → Store action → API call → Store update → Component re-render

HomePage:
  Scroll/search/filter → fetchCountries(params) → REST API → store.countries → grid re-renders

CountryPage:
  Navigate to /country/:code → fetchCountry(code) → REST API → store.countriesCache → detail re-renders
  (Second visit to same code: cache hit, no API call)
```

All API calls go through `https://api.restcountries.com/countries/v5` with a Bearer token.

---

## Features

- **Search** — Real-time debounced search by country name
- **Filter by region** — Africa, Americas, Asia, Europe, Oceania
- **Infinite scroll** — Loads 25 countries at a time via IntersectionObserver
- **Country details** — Flag, native name, population, region, sub-region, capital, TLD, currencies, languages, border countries
- **Border country navigation** — Click any border country code to navigate; cached so it loads instantly on return
- **Back navigation** — Uses `navigate(-1)` so HomePage scroll position and data are preserved
- **Dark mode** — Global toggle persisted via zustand
- **Responsive** — 1–4 column grid adapting to screen size

---

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

---

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

---

## Data Source

[**REST Countries API**](https://restcountries.com) — provides country data including names, flags, currencies, languages, borders, and more.
