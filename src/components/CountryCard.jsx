import CountryCardBody from "./CountryCardBody";

const CountryCard = ({ country }) => {
  const flag = country.flag.url_png;
  const name = country.names.common;

  return (
    <div className='overflow-hidden bg-white rounded shadow dark:bg-gray-800'>
      <img
        src={flag || "https://placehold.co/300x200?text=No+Flag"}
        alt={`${name} flag`}
        className='object-cover w-full h-65'
      />
      <div className='p-5'>
        <CountryCardBody country={country} />
      </div>
    </div>
  );
};

export default CountryCard;
