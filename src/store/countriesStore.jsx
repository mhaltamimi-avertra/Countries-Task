import { create } from "zustand";

const API_KEY = "rc_live_b354a3bdcdd540fa820ce49de17eaf29";
const API_URL = "https://api.restcountries.com/countries/v5";

const useCountriesStore = create((set, get) => ({
  countries: [],
  loading: false,
  error: null,
  hasMore: true,
  fetchedParams: "",

  fetchCountries: async (search = "", region = "", offset = 0) => {
    const state = get();
    const params = `${search}|${region}`;

    if (offset === 0 && state.fetchedParams === params && state.countries.length > 0) {
      return;
    }

    if (state.fetchedParams === params && state.countries.length > offset) {
      return;
    }

    set({ loading: true, error: null, fetchedParams: params });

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

export default useCountriesStore;
