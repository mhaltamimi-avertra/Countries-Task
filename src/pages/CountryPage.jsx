import { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import useCountryStore from "../store/countryStore.jsx";

// --- old CountryPage (useCountry hook) ---
// import { useParams, Link } from "react-router-dom";
// import useCountry from "../hooks/useCountry";
//
// const CountryPage = () => {
//   const { code } = useParams();
//   const { country, loading, error } = useCountry(code);
//
//   if (loading) return <p>Loading...</p>;
//   if (error) return <p>Error: {error}</p>;
//   if (!country) return null;

const CountryPage = () => {
  const { code } = useParams();
  const navigate = useNavigate();

  const country = useCountryStore((s) => s.getCountry(code));
  const loading = useCountryStore((s) => s.loading);
  const error = useCountryStore((s) => s.error);
  const fetchCountry = useCountryStore((s) => s.fetchCountry);

  useEffect(() => {
    fetchCountry(code);
  }, [code, fetchCountry]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!country) return null;

  const flag = country.flag.url_png;

  const name = country.names.common;

  const nativeKey = Object.keys(country.names.native)[0];

  const nativeName = country.names.native[nativeKey].common; // take first native name in any language (next time can select specific language for the native language you need)

  const population = country.population.toLocaleString();

  const region = country.region;

  const subRegion = country.subregion;

  const capital = country.capitals[0]?.name ?? "N/A";

  const topLevelDomain = country.tlds[0] ?? "N/A";

  const currencies = country.currencies[0]?.name ?? "N/A";

  const languages = country.languages.map((lang) => lang.name).join(", ");

  const borderCountries = country.borders ?? [];

  return (
    <div className='px-8 py-8'>
      <button
        onClick={() => navigate(-1)}
        className='inline-flex items-center gap-2 px-6 py-2 mb-8 text-sm bg-white rounded shadow cursor-pointer dark:bg-gray-800 dark:text-white'>
        ← Back
      </button>
      <div className='flex flex-col gap-12 lg:flex-row lg:items-center'>
        <div className='lg:w-1/2'>
          <img
            src={flag || "https://placehold.co/300x200?text=No+Flag"}
            alt={`${name} flag`}
            className='w-full rounded shadow'
          />
        </div>
        <div className='text-gray-900 lg:w-1/2 dark:text-white'>
          <h2 className='mb-6 text-3xl font-bold'>{name}</h2>
          <div className='grid gap-2 mb-8 sm:grid-cols-2'>
            <p>
              <span className='font-semibold'>Native Name:</span> {nativeName}
            </p>
            <p>
              <span className='font-semibold'>Population:</span> {population}
            </p>
            <p>
              <span className='font-semibold'>Region:</span> {region}
            </p>
            <p>
              <span className='font-semibold'>Sub Region:</span> {subRegion}
            </p>
            <p>
              <span className='font-semibold'>Capital:</span> {capital}
            </p>
            <p>
              <span className='font-semibold'>Top Level Domain:</span>
              {topLevelDomain}
            </p>
            <p>
              <span className='font-semibold'>Currencies:</span> {currencies}
            </p>
            <p>
              <span className='font-semibold'>Languages:</span> {languages}
            </p>
          </div>
          {borderCountries.length > 0 && (
            <div className='flex flex-col gap-2 sm:flex-row sm:items-center'>
              <span className='font-semibold'>Border Countries:</span>
              <div className='flex flex-wrap gap-2'>
                {borderCountries.map((border) => (
                  <Link
                    key={border}
                    to={`/country/${border}`}
                    className='px-4 py-1 text-sm bg-white rounded shadow dark:bg-gray-800 dark:text-white'>
                    {border}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CountryPage;
