
import { useEffect, useState } from "react";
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

import { FiMenu, FiX } from "react-icons/fi";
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
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeSidebar = () => setMobileOpen(false);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleLogout = () => {
    closeSidebar();
    logout();
    navigate("/login");
  };

  return (
    <>
      {/* Mobile Header - Toggle on Left */}
      <header className="md:hidden fixed top-0 left-0 right-0 z-40 h-16 bg-slate-900 text-white flex items-center justify-start gap-3 px-4 shadow-lg">

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close sidebar" : "Open sidebar"}
          aria-expanded={mobileOpen}
          className="p-2 rounded-lg hover:bg-slate-800 transition"
        >
          {mobileOpen ? <FiX size={25} /> : <FiMenu size={25} />}
        </button>

        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center text-white">
            <FaRobot />
          </div>

          <div>
            <h1 className="text-lg font-bold text-blue-400">
              AI Grievance
            </h1>
            <p className="text-[10px] text-slate-400">
              Admin Dispatch Panel
            </p>
          </div>
        </div>
      </header>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="md:hidden fixed inset-0 z-40 bg-black/50"
          onClick={closeSidebar}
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
          bg-slate-900 text-white
          flex flex-col shadow-xl
          overflow-y-auto
          transition-transform duration-300 ease-in-out
          ${
            mobileOpen
              ? "translate-x-0"
              : "-translate-x-full md:translate-x-0"
          }
        `}
      >
        {/* Logo */}
        <div className="p-6 border-b border-slate-700 flex items-center justify-between">

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white text-xl shadow-md">
              <FaRobot />
            </div>

            <div>
              <h1 className="text-xl font-bold">
                AI Grievance
              </h1>
              <p className="text-slate-400 text-xs mt-0.5">
                Admin Dispatch Panel
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeSidebar}
            aria-label="Close sidebar"
            className="md:hidden p-2 rounded-lg hover:bg-slate-800"
          >
            <FiX size={22} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 mt-6 px-4">

          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={closeSidebar}
              className={({ isActive }) =>
                `flex items-center gap-4 p-3.5 rounded-xl mb-2 transition text-sm font-medium ${
                  isActive
                    ? "bg-blue-600 text-white shadow-lg"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`
              }
            >
              <span className="text-base shrink-0">
                {item.icon}
              </span>

              <span>{item.name}</span>
            </NavLink>
          ))}

        </nav>

        {/* Logout */}
        <div className="p-5 border-t border-slate-700">
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-3 bg-red-600 hover:bg-red-700 p-3 rounded-xl transition cursor-pointer text-sm font-semibold shadow-md"
          >
            <FaSignOutAlt />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
};

export default AdminSidebar;
