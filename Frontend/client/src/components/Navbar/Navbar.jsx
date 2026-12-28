import { FaLandmark } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import NetworkDiagnostics from "../common/NetworkDiagnostics";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 p-3 rounded-xl text-white">
            <FaLandmark size={24} />
          </div>

          <div>
            <h1 className="font-bold text-xl text-slate-800">
              AI Grievance
            </h1>
            <p className="text-xs text-gray-500">
              Smart Governance Portal
            </p>
          </div>
        </div>

        {/* Navigation */}
        <ul className="hidden md:flex gap-8 font-medium">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? "text-blue-600 font-semibold"
                  : "text-gray-700 hover:text-blue-600 transition"
              }
            >
              Home
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive
                  ? "text-blue-600 font-semibold"
                  : "text-gray-700 hover:text-blue-600 transition"
              }
            >
              About
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive
                  ? "text-blue-600 font-semibold"
                  : "text-gray-700 hover:text-blue-600 transition"
              }
            >
              Contact
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/track"
              className={({ isActive }) =>
                isActive
                  ? "text-blue-600 font-semibold"
                  : "text-gray-700 hover:text-blue-600 transition"
              }
            >
              Track Grievance
            </NavLink>
          </li>
        </ul>

        {/* Buttons & Network Diagnostics Monitor */}
        <div className="flex items-center gap-3">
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

      </div>
    </nav>
  );
};

export default Navbar;