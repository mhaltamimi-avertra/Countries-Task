import { useEffect, useState } from "react";

const API_KEY = "rc_live_b354a3bdcdd540fa820ce49de17eaf29";
const API_URL = "https://api.restcountries.com/countries/v5";

const useCountries = (search = "", region = "", offset = 0) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [countries, setCountries] = useState([]);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    async function fetchCountries() {
      setLoading(true);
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
          setCountries(countriesData.data.objects);
        } else {
          setCountries((prev) => [...prev, ...countriesData.data.objects]);
        }

        setHasMore(countriesData.data.meta.more);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchCountries();
  }, [search, region, offset]);

  return { countries, loading, error, hasMore };
};

export default useCountries;
