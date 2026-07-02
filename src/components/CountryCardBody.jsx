const CountryCardBody = ({ country }) => {
  const name = country.names.common;
  const population = country.population;
  const region = country.region;
  const capital = country.capitals[0]?.name ?? "N/A";

  return (
    <>
      <h2 className='mb-3 text-lg font-bold text-gray-900 dark:text-white'>
        {name}
      </h2>
      <div className='space-y-1 text-sm text-gray-700 dark:text-gray-300'>
        <p>
          <span className='font-semibold'>Population: </span>
          {population.toLocaleString()}
        </p>
        {/* use toLocaleString() to format number and can i use new Intl.NumberFormat().format(population) */}
        <p>
          <span className='font-semibold'>Region: </span>
          {region}
        </p>
        <p>
          <span className='font-semibold'>Capital: </span>
          {capital}
        </p>
      </div>
    </>
  );
};

export default CountryCardBody;
