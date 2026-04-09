import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function Navbar() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div className="bg-white shadow-md px-8 py-4 flex justify-between items-center">
      <h1 className="text-lg font-semibold text-gray-700">
        Welcome Back 👋
      </h1>
      <div className="flex items-center gap-3">
        <button
          onClick={toggleTheme}
          className="bg-slate-700 hover:bg-slate-800 text-white px-4 py-2 rounded-xl transition-all"
        >
          {theme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-xl transition-all">
          Logout
        </button>
      </div>
    </div>
  );
}

export default Navbar;