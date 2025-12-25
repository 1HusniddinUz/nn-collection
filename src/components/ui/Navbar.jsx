import { NavLink } from "react-router-dom";

const Navbar = () => {
  const navClass = ({ isActive }) => (isActive ? "navLink active" : "navLink");

  return (
    <nav>
      <div className="container">
        <div className="logo_box">
          <h1>SOF KARAKUL</h1>
        </div>

        <div className="nav_links">
          <ul>
            <li>
              <NavLink to="/" end className={navClass}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/products" className={navClass}>
                Products
              </NavLink>
              <li>
                <NavLink to="/marketplaces" className={navClass}>
                  Marketplaces
                </NavLink>
              </li>
            </li>
            <li>
              <NavLink to="/about" className={navClass}>
                About
              </NavLink>
            </li>

            <li>
              <NavLink to="/contact" className={navClass}>
                Contact
              </NavLink>
            </li>
          </ul>
        </div>

        <div className="lang_provider">
          <select>
            <option value="uz">UZ</option>
            <option value="en">EN</option>
            <option value="ru">RU</option>
            <option value="tr">TR</option>
            <option value="fr">FR</option>
          </select>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
