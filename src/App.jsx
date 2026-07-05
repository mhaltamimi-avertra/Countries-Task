import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import useThemeStore from "./store/themeStore.jsx";
import Header from "./components/Header";
import HomePage from "./pages/HomePage";
import CountryPage from "./pages/CountryPage";

// --- old App (local state) ---
// import { useState, useEffect } from "react";
// import Header from "./components/Header";
// import HomePage from "./pages/HomePage";
// import CountryPage from "./pages/CountryPage";
// // import useCountries from "./hooks/useCountries";
//
// const App = () => {
//   const [darkMode, setDarkMode] = useState(false);
//   // const { countries, loading, error } = useCountries();
//
//   useEffect(() => {
//     const root = document.documentElement;
//     if (darkMode) {
//       root.classList.add("dark");
//     } else {
//       root.classList.remove("dark");
//     }
//   }, [darkMode]);
//
//   return (
//     <div className='min-h-screen bg-gray-100 dark:bg-gray-900'>
//       <Header
//         darkMode={darkMode}
//         onToggle={() => setDarkMode((prev) => !prev)}
//       />
//       <Routes>
//         <Route
//           path='/'
//           element={<HomePage />}
//         />
//         <Route
//           path='/country/:code'
//           element={<CountryPage />}
//         />
//       </Routes>
//     </div>
//   );
// };

const App = () => {
  const darkMode = useThemeStore((s) => s.darkMode);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <div className='min-h-screen bg-gray-100 dark:bg-gray-900'>
      <Header />
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/country/:code' element={<CountryPage />} />
      </Routes>
    </div>
  );
};

export default App;
