import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function ToggleTheme() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button 
      onClick={toggleTheme} 
      className="btn btn-sm btn-outline-light ms-auto"
      aria-label="Переключити тему"
    >
      {theme === "light" ? "🌞" : "🌙"}
    </button>
  );
}
