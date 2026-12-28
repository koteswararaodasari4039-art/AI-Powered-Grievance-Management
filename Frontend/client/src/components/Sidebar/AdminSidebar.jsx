import { NavLink, useNavigate } from "react-router-dom";
import {
  FaTachometerAlt,
  FaClipboardList,
  FaUsers,
  FaUserShield,
  FaChartPie,
  FaCog,
  FaSignOutAlt,
  FaBell,
  FaRobot,
} from "react-icons/fa";
import { logout } from "../../utils/auth";

const menuItems = [
  {
    name: "Dashboard",
    path: "/admin/dashboard",
    icon: <FaTachometerAlt />,
  },
  {
    name: "Complaints",
    path: "/admin/complaints",
    icon: <FaClipboardList />,
  },
  {
    name: "Officers",
    path: "/admin/officers",
    icon: <FaUserShield />,
  },
  {
    name: "Citizens",
    path: "/admin/citizens",
    icon: <FaUsers />,
  },
  {
    name: "Analytics",
    path: "/admin/analytics",
    icon: <FaChartPie />,
  },
  {
    name: "Notifications",
    path: "/admin/notifications",
    icon: <FaBell />,
  },
  {
    name: "Settings",
    path: "/admin/settings",
    icon: <FaCog />,
  },
];

const AdminSidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="w-72 min-h-screen bg-slate-900 text-white flex flex-col">
      <div className="p-6 border-b border-slate-700">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white text-xl shadow-md">
            <FaRobot />
          </div>
          <div>
            <h1 className="text-xl font-bold">AI Grievance</h1>
            <p className="text-slate-400 text-xs mt-0.5">Admin Dispatch Panel</p>
          </div>
        </div>
      </div>

      <div className="flex-1 mt-6 px-4">
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-4 p-3.5 rounded-xl mb-2 transition text-sm font-medium ${
                isActive
                  ? "bg-blue-600 text-white shadow-lg"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`
            }
          >
            <span className="text-base">{item.icon}</span>
            <span>{item.name}</span>
          </NavLink>
        ))}
      </div>

      <div className="p-5 border-t border-slate-700">
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-3 bg-red-600 hover:bg-red-700 p-3 rounded-xl transition cursor-pointer text-sm font-semibold shadow-md"
        >
          <FaSignOutAlt />
          Logout
        </button>
      </div>
    </div>
  );
};

export default AdminSidebar;