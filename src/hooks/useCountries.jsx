import { useEffect, useState } from "react";

const API_KEY = "rc_live_bdfe367c5bca47b284af9d7ec71cd3c6";
const API_URL = "https://api.restcountries.com/countries/v5";

const useCountries = (search = "", region = "") => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [countries, setCountries] = useState([]);

  useEffect(() => {
    async function fetchCountries() {
      // const cached = localStorage.getItem("countries");
      // if (cached) {
      //   setCountries(JSON.parse(cached));
      //   return; // stop here, no need to fetch
      // }
      setLoading(true);
      try {
        let url = `${API_URL}?limit=25`;
        if (search) url += `&q=${search}`;
        if (region) url += `&region=${region}`;

        const res = await fetch(url, {
          headers: { Authorization: `Bearer ${API_KEY}` },
        });
        if (!res.ok) {
          throw new Error(`API Error ${res.status} `);
        }
        const countriesData = await res.json();
        // localStorage.setItem(
        //   "countries",
        //   JSON.stringify(countriesData.data.objects),
        // );
        setCountries(countriesData.data.objects);
        // console.log("whole response:", countriesData);
        // console.log("data level:", countriesData.data);
        console.log("objects array:", countriesData.data.objects);
        // console.log("first country:", countriesData.data.objects[0]);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchCountries();
  }, [search, region]);

  return { countries, loading, error };
};

export default useCountries;
