const SearchBar = ({ onSearch }) => {
  return (
    <div className='flex items-center gap-2 px-6 py-3 bg-white rounded shadow w-full sm:w-96 dark:bg-gray-800'>
      <svg
        className='w-5 h-5 text-gray-400'
        fill='none'
        stroke='currentColor'
        viewBox='0 0 24 24'>
        <path
          strokeLinecap='round'
          strokeLinejoin='round'
          strokeWidth={2}
          d='M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z'
        />
      </svg>
      <input
        type='text'
        placeholder='Search for a country...'
        onChange={(e) => onSearch(e.target.value)}
        className='w-full text-sm text-gray-900 bg-transparent outline-none dark:text-white placeholder-gray-400'
      />
    </div>
  );
};

export default SearchBar;
