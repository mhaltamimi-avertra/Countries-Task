# Old vs New — Differences

## Data Flow

### Old (hooks)
```
Hook (useState+useEffect) → API call → local state
```
Each component owns its own data. Navigate away → state is destroyed. Come back → re-fetch.

### New (zustand)
```
Store → API call → global state → any component reads it
```
Data lives outside components. Navigate away → state persists. Come back → instant (no fetch).

---

## 1. Dark Mode

| Aspect | Old | New |
|---|---|---|
| Where | `useState` in `App.jsx` | `themeStore.jsx` |
| Passed via | Props (`Header` receives `darkMode`+`onToggle`) | Direct import (`Header` reads store) |
| Re-fetch on back | N/A | N/A |

---

## 2. Countries List (HomePage)

| Aspect | Old (`useCountries.jsx`) | New (`countriesStore.jsx`) |
|---|---|---|
| State location | Inside the hook (local) | Inside the store (global) |
| Navigate to country & back | **Re-fetches** everything | **Skips** — cache guard checks `fetchedParams` |
| Duplicate guard | None | `countries.length > offset` check prevents re-fetching already-loaded pages |
| How it's used | `useCountries(search, region, offset)` | `useEffect(() => fetchCountries(...), [deps])` |

---

## 3. Country Detail (CountryPage)

| Aspect | Old (`useCountry.jsx`) | New (`countryStore.jsx`) |
|---|---|---|
| State location | Inside the hook (local) | Inside the store (global) |
| Cache | None — each visit = new API call | `countriesCache{code: data}` |
| Border country click | **Fresh API call** every time | **Cache hit** if already visited |
| Back to home & re-enter same country | **Another API call** | **Instant** — reads from cache |

---

## 4. Back Button

| Aspect | Old | New |
|---|---|---|
| Navigation | `<Link to="/">` — always goes to home | `navigate(-1)` — goes back in history |
| Scroll position | Lost | Preserved (browser restores it) |
| HomePage data | Re-fetched on mount | Stays in store, no re-fetch |

---

## 5. Key Concept Shifts

```
Old mindset:  "Each page fetches its own data when it mounts"
New mindset:  "Stores hold data. Components just read from stores and trigger fetches when needed."
```

```
Old: state lives inside hooks, dies on unmount
New: state lives in zustand store, survives navigation
```

---

## Files Changed

| File | What happened |
|---|---|
| `src/store/themeStore.jsx` | **New** — dark mode state |
| `src/store/countriesStore.jsx` | **New** — replaced `useCountries` hook |
| `src/store/countryStore.jsx` | **New** — replaced `useCountry` hook + added caching |
| `src/App.jsx` | Removed `useState`+props → reads `themeStore` |
| `src/components/Header.jsx` | Removed props → reads `themeStore` directly |
| `src/pages/HomePage.jsx` | Removed `useCountries` hook → reads `countriesStore` |
| `src/pages/CountryPage.jsx` | Removed `useCountry` hook → reads `countryStore` + `navigate(-1)` |
| `src/hooks/useCountries.jsx` | Unused (kept as reference) |
| `src/hooks/useCountry.jsx` | Unused (kept as reference) |
