import React from "react";
import { Link } from "react-router-dom";
import ToggleTheme from "./ToggleTheme";

export default function Header() {
  return (
    <header style={{ backgroundColor: "#007bff", padding: "1rem" }}>
     <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <nav>
        <ul style={{ display: "flex", gap: "1rem", listStyle: "none", margin: 0 }}>
          <li>
            <Link to="/home" className="link">
              Головна
            </Link>
          </li>
          <li>
            <Link to="/contact" className="link">
              Контакти
            </Link>
          </li>
          <li>
            <Link to="/about" className="link">
              Про мене
            </Link>
          </li>
        </ul>
      </nav>
       <ToggleTheme />
       </div>
    </header>
  );
}
