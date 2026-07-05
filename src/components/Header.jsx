import { Link } from "react-router-dom";
import useThemeStore from "../store/themeStore.jsx";

// --- old Header (prop-driven) ---
// const Header = ({ darkMode, onToggle }) => {
//   return (
//     <header className='flex items-center justify-between px-8 py-5 bg-white shadow-sm dark:bg-gray-800'>
//       <Link to='/'>
//         <h1 className='text-2xl font-bold text-gray-900 dark:text-white'>
//           Where in the Wrold
//         </h1>
//       </Link>
//       <button
//         onClick={onToggle}
//         className='flex items-center gap-2 text-sm font-medium text-gray-800 dark:text-white'>
//         {darkMode ? "☀️" : "🌙"} {darkMode ? "Light Mode" : "Dark Mode"}
//       </button>
//     </header>
//   );
// };

const Header = () => {
  const darkMode = useThemeStore((s) => s.darkMode);
  const toggleDarkMode = useThemeStore((s) => s.toggleDarkMode);

  return (
    <header className='flex items-center justify-between px-8 py-5 bg-white shadow-sm dark:bg-gray-800'>
      <Link to='/'>
        <h1 className='text-2xl font-bold text-gray-900 dark:text-white'>
          Where in the Wrold
        </h1>
      </Link>
      <button
        onClick={toggleDarkMode}
        className='flex items-center gap-2 text-sm font-medium text-gray-800 dark:text-white'>
        {darkMode ? "☀️" : "🌙"} {darkMode ? "Light Mode" : "Dark Mode"}
      </button>
    </header>
  );
};

export default Header;
