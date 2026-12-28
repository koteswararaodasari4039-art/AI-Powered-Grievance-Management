import {
  FaTachometerAlt,
  FaPlusCircle,
  FaHistory,
  FaRobot,
  FaUser,
  FaCog,
  FaSignOutAlt,
  FaBell,
  FaSearchLocation,
} from "react-icons/fa";

import { NavLink, useNavigate } from "react-router-dom";
import { logout } from "../../utils/auth";

const menuItems = [
  {
    name: "Dashboard",
    icon: <FaTachometerAlt />,
    path: "/citizen/dashboard",
  },

  {
    name: "Submit Complaint",
    icon: <FaPlusCircle />,
    path: "/submit-complaint",
  },

  {
    name: "My Complaints",
    icon: <FaHistory />,
    path: "/complaint-history",
  },

  {
    name: "Track Complaint",
    icon: <FaSearchLocation />,
    path: "/track-complaint",
  },

  {
    name: "Notifications",
    icon: <FaBell />,
    path: "/notifications",
  },

  {
    name: "AI Assistant",
    icon: <FaRobot />,
    path: "/assistant",
  },

  {
    name: "Profile",
    icon: <FaUser />,
    path: "/profile",
  },
];

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();

    alert("Logged out successfully");

    navigate("/login");
  };

  return (
    <aside
      className="
      w-72
      min-h-screen
      bg-slate-900
      text-white
      flex
      flex-col
      shadow-xl
    "
    >
      {/* Logo */}
      <div
        className="
        p-6
        border-b
        border-slate-700
      "
      >
        <h1
          className="
          text-2xl
          font-bold
          text-blue-400
        "
        >
          AI Grievance
        </h1>

        <p
          className="
          text-sm
          text-slate-400
          mt-1
        "
        >
          Citizen Portal
        </p>
      </div>

      {/* Navigation */}
      <nav
        className="
        flex-1
        mt-6
      "
      >
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `
              flex
              items-center
              gap-4
              px-6
              py-4
              mx-3
              mb-2
              rounded-xl
              transition-all
              duration-300

              ${
                isActive
                  ? "bg-blue-600 text-white shadow-lg"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }
            `
            }
          >
            <span className="text-xl">{item.icon}</span>

            <span className="font-medium">{item.name}</span>
          </NavLink>
        ))}
      </nav>

      {/* Bottom */}
      <div
        className="
        border-t
        border-slate-700
        p-5
      "
      >
        {/* Settings */}

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="
          flex
          items-center
          gap-3
          w-full
          py-3
          px-4
          rounded-xl
          mt-2
          text-slate-300
          hover:bg-red-600
          transition
          "
        >
          <FaSignOutAlt />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;