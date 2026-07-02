import { Link } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import FilterList from "../components/FilterList";
import CountryCard from "../components/CountryCard";
import useCountries from "../hooks/useCountries";
import { debounce } from "lodash";
import { useState, useMemo } from "react";

const HomePage = () => {
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("");

  const debouncedSearch = useMemo(
    () => debounce((value) => setSearch(value), 500),
    [],
  );

  // useMemo => save a computed value and dont recalculated on every render
  // like useCallback but this for values not function

  const { countries, loading, error } = useCountries(search, region);

  return (
    <>
      {loading && <p>Loading...</p>}

      {error && <p>Error: {error}</p>}

      <div className='px-8 py-8'>
        <div className='flex flex-col gap-4 mb-8 sm:flex-row sm:items-center sm:justify-between'>
          <SearchBar onSearch={debouncedSearch} />
          <FilterList onFilter={setRegion} />
        </div>
        <div className='grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
          {countries.map((country) => (
            <Link
              key={country.codes.alpha_3}
              to={`/country/${country.codes.alpha_3}`}>
              <CountryCard country={country} />
            </Link>
          ))}
        </div>
      </div>
    </>
  );
};

export default HomePage;
