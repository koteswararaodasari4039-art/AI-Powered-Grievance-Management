
import { useEffect, useState } from "react";

import {
  FaTachometerAlt,
  FaClipboardList,
  FaChartBar,
  FaUser,
  FaSignOutAlt,
} from "react-icons/fa";

import { FiMenu, FiX } from "react-icons/fi";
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
    localStorage.removeItem("token");
    localStorage.removeItem("user");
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

        <div>
          <h1 className="text-lg font-bold text-blue-400">
            AI Grievance
          </h1>
          <p className="text-[10px] text-slate-400">
            Officer Portal
          </p>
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
          <div>
            <h1 className="text-2xl font-bold text-blue-400">
              AI Grievance
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Officer Portal
            </p>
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
        <nav className="flex-1 mt-6 px-1">
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={closeSidebar}
              className={({ isActive }) =>
                `flex items-center gap-4 px-6 py-4 mx-3 mb-2 rounded-xl transition-all duration-300 ${
                  isActive
                    ? "bg-blue-600 text-white shadow-lg"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`
              }
            >
              <span className="text-xl shrink-0">
                {item.icon}
              </span>
              <span className="font-medium">
                {item.name}
              </span>
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <div className="border-t border-slate-700 p-5">
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center gap-3 w-full py-3 px-4 rounded-xl text-slate-300 hover:bg-red-600 hover:text-white transition"
          >
            <FaSignOutAlt />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
};

export default OfficerSidebar;
