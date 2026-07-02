const FilterList = ({ onFilter }) => {
  return (
    <select
      onChange={(e) => onFilter(e.target.value)}
      className='px-4 py-3 text-sm bg-white rounded shadow outline-none dark:bg-gray-800 dark:text-white'>
      <option value=''>Filter by Region</option>
      <option value='africa'>Africa</option>
      <option value='americas'>Americas</option>
      <option value='asia'>Asia</option>
      <option value='europe'>Europe</option>
      <option value='oceania'>Oceania</option>
    </select>
  );
};

export default FilterList;
