import { useEffect, useState } from "react";

const API_URL = "https://api.restcountries.com/countries/v5/codes.alpha_3/";
const API_KEY = "rc_live_b354a3bdcdd540fa820ce49de17eaf29";

const useCountry = (code) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [country, setCountry] = useState(null);

  useEffect(() => {
    async function fetchCounty() {
      setLoading(true);
      try {
        const res = await fetch(`${API_URL}${code}`, {
          headers: { Authorization: `Bearer ${API_KEY}` },
        });
        if (!res.ok) {
          throw new Error(`API Error  ${res.status}`);
        }
        const countryData = await res.json();
        setCountry(countryData.data.objects[0]);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchCounty();
  }, [code]);

  return { country, loading, error };
};

export default useCountry;
