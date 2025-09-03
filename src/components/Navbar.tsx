import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-teal-600">
          PEDIA
        </Link>

        {/* Nav Links */}
        <div className="flex gap-6">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `hover:text-teal-600 ${
                isActive ? "text-teal-600 font-semibold" : "text-gray-700"
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/offers"
            className={({ isActive }) =>
              `hover:text-teal-600 ${
                isActive ? "text-teal-600 font-semibold" : "text-gray-700"
              }`
            }
          >
            Offers
          </NavLink>
          <NavLink
            to="/creators"
            className={({ isActive }) =>
              `hover:text-teal-600 ${
                isActive ? "text-teal-600 font-semibold" : "text-gray-700"
              }`
            }
          >
            Creators
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
