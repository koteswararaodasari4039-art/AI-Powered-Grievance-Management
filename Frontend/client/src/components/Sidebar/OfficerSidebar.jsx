import {
  FaTachometerAlt,
  FaClipboardList,
  FaChartBar,
  FaUser,
  FaSignOutAlt,
} from "react-icons/fa";
import { NavLink, useNavigate } from "react-router-dom";

const menuItems = [
  {
    name: "Dashboard",
    path: "/officer/dashboard",
    icon: <FaTachometerAlt />,
  },
  {
    name: "Assigned Complaints",
    path: "/officer/assigned",
    icon: <FaClipboardList />,
  },
  {
    name: "Reports",
    path: "/officer/reports",
    icon: <FaChartBar />,
  },
  {
    name: "Profile",
    path: "/officer/profile",
    icon: <FaUser />,
  },
];

const OfficerSidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <aside className="w-72 min-h-screen bg-slate-900 text-white flex flex-col shadow-xl">
      {/* Logo */}
      <div className="p-6 border-b border-slate-700">
        <h1 className="text-2xl font-bold text-blue-400">
          AI Grievance
        </h1>

        <p className="text-sm text-slate-400 mt-1">
          Officer Portal
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 mt-6">
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-4 px-6 py-4 mx-3 mb-2 rounded-xl transition-all duration-300 ${
                isActive
                  ? "bg-blue-600 text-white shadow-lg"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`
            }
          >
            <span className="text-xl">{item.icon}</span>
            <span className="font-medium">{item.name}</span>
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <div className="border-t border-slate-700 p-5">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full py-3 px-4 rounded-xl text-slate-300 hover:bg-red-600 transition"
        >
          <FaSignOutAlt />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default OfficerSidebar;