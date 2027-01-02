
import { useState } from "react";
import { FaLandmark } from "react-icons/fa";
import { FiMenu, FiX } from "react-icons/fi";
import { NavLink } from "react-router-dom";
import NetworkDiagnostics from "../common/NetworkDiagnostics";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
    { name: "Track Grievance", path: "/track" },
  ];

  const linkClass = ({ isActive }) =>
    `block font-medium transition ${
      isActive
        ? "text-blue-600 font-semibold"
        : "text-gray-700 hover:text-blue-600"
    }`;

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-lg shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 sm:px-6 lg:px-8 py-3 sm:py-4">

        {/* Logo */}
        <NavLink to="/" onClick={closeMenu}
          className="flex items-center gap-2 sm:gap-3 min-w-0">
          <div className="bg-blue-600 p-2 sm:p-3 rounded-xl text-white shrink-0">
            <FaLandmark size={22} />
          </div>

          <div className="min-w-0">
            <h1 className="font-bold text-lg sm:text-xl text-slate-800 whitespace-nowrap">
              AI Grievance
            </h1>
            <p className="text-[10px] sm:text-xs text-gray-500 whitespace-nowrap">
              Smart Governance Portal
            </p>
          </div>
        </NavLink>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex gap-5 lg:gap-8 font-medium">
          {navLinks.map((link) => (
            <li key={link.path}>
              <NavLink to={link.path} className={linkClass}>
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <NetworkDiagnostics />

          <NavLink to="/login">
            <button className="border border-blue-600 text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-600 hover:text-white transition text-xs font-semibold">
              Login
            </button>
          </NavLink>

          <NavLink to="/register">
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition shadow-lg text-xs font-semibold">
              Register
            </button>
          </NavLink>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 text-slate-800 hover:bg-gray-100 rounded-lg"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <FiX size={26} /> : <FiMenu size={26} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="md:hidden border-t border-gray-200 bg-white px-5 py-4 shadow-lg"
        >
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  onClick={closeMenu}
                  className={linkClass}
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-3 mt-5 pt-4 border-t border-gray-200">
            <NavLink to="/login" onClick={closeMenu}>
              <span className="block text-center border border-blue-600 text-blue-600 px-4 py-2 rounded-lg font-semibold">
                Login
              </span>
            </NavLink>

            <NavLink to="/register" onClick={closeMenu}>
              <span className="block text-center bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold">
                Register
              </span>
            </NavLink>

            <div className="flex justify-center">
              <NetworkDiagnostics />
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
