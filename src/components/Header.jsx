import React from "react";
import { Link } from "react-router-dom";
import ToggleTheme from "./ToggleTheme";

export default function Header() {
  return (
    <header className="bg-primary p-3">
      <div className="d-flex justify-content-between align-items-center">
        <nav>
          <ul className="d-flex gap-3 list-unstyled m-0">
            <li>
              <Link to="/home" className="link-light text-decoration-none">
                Головна
              </Link>
            </li>
            <li>
              <Link to="/contact" className="link-light text-decoration-none">
                Контакти
              </Link>
            </li>
            <li>
              <Link to="/about" className="link-light text-decoration-none">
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
