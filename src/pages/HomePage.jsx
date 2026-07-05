import { useEffect, useRef, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { debounce } from "lodash";
import useCountriesStore from "../store/countriesStore.jsx";
import SearchBar from "../components/SearchBar";
import FilterList from "../components/FilterList";
import CountryCard from "../components/CountryCard";

// --- old HomePage (useCountries hook) ---
// import useCountries from "../hooks/useCountries";
//
// const HomePage = () => {
//   const [search, setSearch] = useState("");
//   const [region, setRegion] = useState("");
//   const [offset, setOffset] = useState(0);
//   const bottomRef = useRef(null);
//
//   const debouncedSearch = useMemo(
//     () =>
//       debounce((value) => {
//         setSearch(value);
//         setOffset(0);
//       }, 500),
//     [],
//   );
//
//   const handleFilter = (value) => {
//     setRegion(value);
//     setOffset(0);
//   };
//
//   const { countries, loading, error, hasMore } = useCountries(
//     search,
//     region,
//     offset,
//   );
//
//   const hasMoreRef = useRef(hasMore);
//   const loadingRef = useRef(loading);
//
//   useEffect(() => {
//     hasMoreRef.current = hasMore;
//     loadingRef.current = loading;
//   }, [hasMore, loading]);
//
//   useEffect(() => {
//     const observer = new IntersectionObserver((entries) => {
//       if (
//         entries[0].isIntersecting &&
//         hasMoreRef.current &&
//         !loadingRef.current
//       ) {
//         setOffset((prev) => prev + 25);
//       }
//     });
//
//     if (bottomRef.current) observer.observe(bottomRef.current);
//     return () => observer.disconnect();
//   }, []);
//
//   return (
//     <>
//       {error && <p>Error: {error}</p>}
//       <div className='px-8 py-8'>
//         <div className='flex flex-col gap-4 mb-8 sm:flex-row sm:items-center sm:justify-between'>
//           <SearchBar onSearch={debouncedSearch} />
//           <FilterList onFilter={handleFilter} />
//         </div>
//         <div className='grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
//           {countries.map((country) => (
//             <Link
//               key={country.codes.alpha_3 || country.names.common}
//               to={`/country/${country.codes.alpha_3}`}>
//               <CountryCard country={country} />
//             </Link>
//           ))}
//         </div>
//         {loading && <p className='text-center py-4'>Loading...</p>}
//         {!hasMore && (
//           <p className='text-center py-4'>
//             {search || region ? "No more results!" : "All countries loaded!"}
//           </p>
//         )}
//         <div
//           ref={bottomRef}
//           className='h-10'
//         />
//       </div>
//     </>
//   );
// };

const HomePage = () => {
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("");
  const [offset, setOffset] = useState(0);
  const bottomRef = useRef(null);

  const countries = useCountriesStore((s) => s.countries);
  const loading = useCountriesStore((s) => s.loading);
  const error = useCountriesStore((s) => s.error);
  const hasMore = useCountriesStore((s) => s.hasMore);
  const fetchCountries = useCountriesStore((s) => s.fetchCountries);

  const debouncedSearch = useMemo(
    () =>
      debounce((value) => {
        setSearch(value);
        setOffset(0);
      }, 500),
    [],
  );

  const handleFilter = (value) => {
    setRegion(value);
    setOffset(0);
  };

  useEffect(() => {
    fetchCountries(search, region, offset);
  }, [search, region, offset, fetchCountries]);

  const hasMoreRef = useRef(hasMore);
  const loadingRef = useRef(loading);

  useEffect(() => {
    hasMoreRef.current = hasMore;
    loadingRef.current = loading;
  }, [hasMore, loading]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (
        entries[0].isIntersecting &&
        hasMoreRef.current &&
        !loadingRef.current
      ) {
        setOffset((prev) => prev + 25);
      }
    });

    if (bottomRef.current) observer.observe(bottomRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {error && <p>Error: {error}</p>}
      <div className='px-8 py-8'>
        <div className='flex flex-col gap-4 mb-8 sm:flex-row sm:items-center sm:justify-between'>
          <SearchBar onSearch={debouncedSearch} />
          <FilterList onFilter={handleFilter} />
        </div>
        <div className='grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
          {countries.map((country) => (
            <Link
              key={country.codes.alpha_3 || country.names.common}
              to={`/country/${country.codes.alpha_3}`}>
              <CountryCard country={country} />
            </Link>
          ))}
        </div>
        {loading && <p className='text-center py-4'>Loading...</p>}
        {!hasMore && (
          <p className='text-center py-4'>
            {search || region ? "No more results!" : "All countries loaded!"}
          </p>
        )}
        <div
          ref={bottomRef}
          className='h-10'
        />
      </div>
    </>
  );
};

export default HomePage;
