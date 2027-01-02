
import {
  FaTachometerAlt,
  FaPlusCircle,
  FaHistory,
  FaRobot,
  FaUser,
  FaSignOutAlt,
  FaBell,
  FaSearchLocation,
} from "react-icons/fa";

import { FiX } from "react-icons/fi";
import { NavLink, useNavigate } from "react-router-dom";
import { logout } from "../../utils/auth";

const menuItems = [
  { name: "Dashboard", icon: <FaTachometerAlt />, path: "/citizen/dashboard" },
  { name: "Submit Complaint", icon: <FaPlusCircle />, path: "/submit-complaint" },
  { name: "My Complaints", icon: <FaHistory />, path: "/complaint-history" },
  { name: "Track Complaint", icon: <FaSearchLocation />, path: "/track-complaint" },
  { name: "Notifications", icon: <FaBell />, path: "/notifications" },
  { name: "AI Assistant", icon: <FaRobot />, path: "/assistant" },
  { name: "Profile", icon: <FaUser />, path: "/profile" },
];

const Sidebar = ({ mobileOpen, onClose }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    onClose();
    logout();
    navigate("/login");
  };

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="md:hidden fixed inset-0 z-40 bg-black/50"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed md:sticky
          top-0 left-0
          z-50 md:z-30
          w-72 max-w-[85vw]
          h-screen
          shrink-0
          bg-slate-900 text-white
          flex flex-col
          shadow-xl
          overflow-y-auto
          transition-transform duration-300 ease-in-out
          ${mobileOpen
            ? "translate-x-0"
            : "-translate-x-full md:translate-x-0"}
        `}
      >
        {/* Logo */}
        <div className="p-6 border-b border-slate-700 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-blue-400">
              AI Grievance
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Citizen Portal
            </p>
          </div>

          {/* Close button only inside mobile drawer */}
          <button
            type="button"
            onClick={onClose}
            className="md:hidden p-2 hover:bg-slate-800 rounded-lg"
            aria-label="Close sidebar"
          >
            <FiX size={22} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 mt-6 px-1">
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={onClose}
              className={({ isActive }) => `
                flex items-center gap-4
                px-6 py-4 mx-3 mb-2
                rounded-xl
                transition-all duration-300
                ${
                  isActive
                    ? "bg-blue-600 text-white shadow-lg"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }
              `}
            >
              <span className="text-xl shrink-0">{item.icon}</span>
              <span className="font-medium">{item.name}</span>
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <div className="border-t border-slate-700 p-5">
          <button
            type="button"
            onClick={handleLogout}
            className="
              flex items-center gap-3
              w-full py-3 px-4
              rounded-xl
              text-slate-300
              hover:bg-red-600 hover:text-white
              transition
            "
          >
            <FaSignOutAlt />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
