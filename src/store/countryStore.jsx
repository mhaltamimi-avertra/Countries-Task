import { create } from "zustand";

const API_URL = "https://api.restcountries.com/countries/v5/codes.alpha_3/";
const API_KEY = "rc_live_b354a3bdcdd540fa820ce49de17eaf29";

const useCountryStore = create((set, get) => ({
  countriesCache: {},
  loading: false,
  error: null,

  getCountry: (code) => get().countriesCache[code],

  fetchCountry: async (code) => {
    const cached = get().countriesCache[code];
    if (cached) return;

    set({ loading: true, error: null });
    try {
      const res = await fetch(`${API_URL}${code}`, {
        headers: { Authorization: `Bearer ${API_KEY}` },
      });
      if (!res.ok) {
        throw new Error(`API Error ${res.status}`);
      }
      const countryData = await res.json();
      const country = countryData.data.objects[0];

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

export default useCountryStore;
