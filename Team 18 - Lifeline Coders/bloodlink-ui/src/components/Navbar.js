import { Link, NavLink } from "react-router-dom";
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navStyle = "px-4 py-2 rounded-lg transition duration-300";
  const activeStyle = "bg-red-500 text-white";

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* LOGO */}
        <Link to="/" className="text-2xl font-bold text-red-600">
          ❤️ BloodLink
        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex gap-4">

          {/* ✅ HOME */}
          <NavLink
            to="/"
            className={({ isActive }) =>
              `${navStyle} ${isActive ? activeStyle : "text-gray-700 hover:bg-gray-100"}`
            }
          >
            Home
          </NavLink>

          {/* ✅ DASHBOARD */}
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `${navStyle} ${isActive ? activeStyle : "text-gray-700 hover:bg-gray-100"}`
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/register"
            className={({ isActive }) =>
              `${navStyle} ${isActive ? activeStyle : "text-gray-700 hover:bg-gray-100"}`
            }
          >
            Register Donor
          </NavLink>

          <NavLink
            to="/request"
            className={({ isActive }) =>
              `${navStyle} ${isActive ? activeStyle : "text-gray-700 hover:bg-gray-100"}`
            }
          >
            Request Blood
          </NavLink>

          <NavLink
            to="/login"
            className={({ isActive }) =>
              `${navStyle} ${isActive ? activeStyle : "text-gray-700 hover:bg-gray-100"}`
            }
          >
            Login
          </NavLink>
        </div>

        {/* MOBILE BUTTON */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="md:hidden flex flex-col px-6 pb-4 gap-2 bg-white">

          <NavLink to="/" onClick={() => setMenuOpen(false)}>Home</NavLink>
          <NavLink to="/dashboard" onClick={() => setMenuOpen(false)}>Dashboard</NavLink>
          <NavLink to="/register" onClick={() => setMenuOpen(false)}>Register Donor</NavLink>
          <NavLink to="/request" onClick={() => setMenuOpen(false)}>Request Blood</NavLink>
          <NavLink to="/login" onClick={() => setMenuOpen(false)}>Login</NavLink>

        </div>
      )}
    </nav>
  );
}

export default Navbar;