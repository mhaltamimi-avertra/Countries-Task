# Zustand Migration Guide

## Overview

Three zustand stores replace the previous local `useState` + custom hooks approach:

| Store File | Replaces | Purpose |
|---|---|---|
| `src/store/themeStore.jsx` | `useState` in `App.jsx` + prop-drilling to `Header` | Dark mode toggle (global) |
| `src/store/countriesStore.jsx` | `src/hooks/useCountries.jsx` | Countries list, search, filter, pagination |
| `src/store/countryStore.jsx` | `src/hooks/useCountry.jsx` | Single country detail with caching |

---

## themeStore.jsx

```jsx
import { create } from "zustand";

const useThemeStore = create((set) => ({
  darkMode: false,
  toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
}));

export default useThemeStore;
```

- **`darkMode`** — boolean, shared globally
- **`toggleDarkMode`** — flips the value

### Migration

**Before (App.jsx):**
```jsx
const [darkMode, setDarkMode] = useState(false);
// ...
<Header darkMode={darkMode} onToggle={() => setDarkMode((prev) => !prev)} />
```

**After (App.jsx):**
```jsx
const darkMode = useThemeStore((s) => s.darkMode);
// ...
<Header />
```

**Before (Header.jsx):**
```jsx
const Header = ({ darkMode, onToggle }) => { ... };
```

**After (Header.jsx):**
```jsx
const darkMode = useThemeStore((s) => s.darkMode);
const toggleDarkMode = useThemeStore((s) => s.toggleDarkMode);
// no props needed
```

---

## countriesStore.jsx

```jsx
const useCountriesStore = create((set, get) => ({
  countries: [],
  loading: false,
  error: null,
  hasMore: true,
  fetchedParams: "",

  fetchCountries: async (search = "", region = "", offset = 0) => {
    const { fetchedParams, countries } = get();

    // cache guard — skip re-fetch if params haven't changed
    if (offset === 0 && fetchedParams === `${search}|${region}` && countries.length > 0) {
      return;
    }

    set({ loading: true, error: null, fetchedParams: `${search}|${region}` });

    try {
      let url = `${API_URL}?limit=25&offset=${offset}`;
      if (search) url += `&names.common=${search}`;
      if (region) url += `&region=${region}`;

      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${API_KEY}` },
      });
      if (!res.ok) throw new Error(`API Error ${res.status}`);

      const countriesData = await res.json();

      if (offset === 0) {
        set({ countries: countriesData.data.objects });
      } else {
        set((state) => ({
          countries: [...state.countries, ...countriesData.data.objects],
        }));
      }

      set({ hasMore: countriesData.data.meta.more });
    } catch (err) {
      set({ error: err.message });
    } finally {
      set({ loading: false });
    }
  },
}));
```

- **`countries`**, **`loading`**, **`error`**, **`hasMore`** — same shape as before
- **`fetchedParams`** — internal cache key (`"search|region"`) so navigating back to the home page doesn't re-fetch
- **`fetchCountries(search, region, offset)`** — call this manually via `useEffect`

### Migration

**Before (HomePage.jsx):**
```jsx
const { countries, loading, error, hasMore } = useCountries(search, region, offset);
```

**After (HomePage.jsx):**
```jsx
const countries = useCountriesStore((s) => s.countries);
const loading = useCountriesStore((s) => s.loading);
const error = useCountriesStore((s) => s.error);
const hasMore = useCountriesStore((s) => s.hasMore);
const fetchCountries = useCountriesStore((s) => s.fetchCountries);

useEffect(() => {
  fetchCountries(search, region, offset);
}, [search, region, offset, fetchCountries]);
```

---

## countryStore.jsx

```jsx
const useCountryStore = create((set, get) => ({
  countriesCache: {},
  loading: false,
  error: null,

  getCountry: (code) => get().countriesCache[code],

  fetchCountry: async (code) => {
    const cached = get().countriesCache[code];
    if (cached) return; // skip API call if already cached

    set({ loading: true, error: null });
    try {
      const res = await fetch(...);
      const country = (await res.json()).data.objects[0];

      set((state) => ({
        countriesCache: { ...state.countriesCache, [code]: country },
      }));
    } catch (err) {
      set({ error: err.message });
    } finally {
      set({ loading: false });
    }
  },
}));
```

- **`countriesCache`** — `{ [alpha3code]: countryObject }`, accumulates fetched countries
- **`getCountry(code)`** — synchronous read from cache (returns `undefined` if not fetched yet)
- **`fetchCountry(code)`** — skips API if `code` is already in cache

### Migration

**Before (CountryPage.jsx):**
```jsx
const { country, loading, error } = useCountry(code);
```

**After (CountryPage.jsx):**
```jsx
const country = useCountryStore((s) => s.getCountry(code));
const loading = useCountryStore((s) => s.loading);
const error = useCountryStore((s) => s.error);
const fetchCountry = useCountryStore((s) => s.fetchCountry);

useEffect(() => {
  fetchCountry(code);
}, [code, fetchCountry]);
```

### Caching benefit

Navigating border countries or going back to a previously visited country:
- First visit → API call, cached
- Second visit → instant, no network request

---

## Back button change

In `CountryPage.jsx`, the Back button was changed from `<Link to='/'>` to `navigate(-1)`:

```jsx
<button onClick={() => navigate(-1)} className="...">
  ← Back
</button>
```

This preserves the HomePage's scroll position, search text, filter, and loaded countries because:
1. The zustand store holds all fetched data
2. Browser back restores the previous route + scroll position
3. No re-fetch happens thanks to `fetchedParams` cache guard

---

## File structure

```
src/store/
  themeStore.js       (old .js version, untouched)
  themeStore.jsx      (new active version)
  countriesStore.js   (old .js version, untouched)
  countriesStore.jsx  (new active version)
  countryStore.js     (old .js version, untouched)
  countryStore.jsx    (new active version)
```

To fully remove the old approach:
1. Delete `src/hooks/useCountries.jsx` and `src/hooks/useCountry.jsx`
2. Delete `src/store/*.js` (the `.js` versions)
3. Remove the commented-out old code blocks from each component
