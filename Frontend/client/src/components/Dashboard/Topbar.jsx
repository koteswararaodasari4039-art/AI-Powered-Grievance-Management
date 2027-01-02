
import {
  FaBell,
  FaSearch,
  FaUserCircle,
} from "react-icons/fa";

import { FiMenu } from "react-icons/fi";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getNotifications } from "../../api/notificationApi";

const Topbar = ({ onMenuClick }) => {
  const navigate = useNavigate();

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "null");
    } catch {
      return null;
    }
  });

  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const { data } = await getNotifications();
        const notifications = data.notifications || [];

        const unread = notifications.filter(
          (notification) => !notification.isRead
        ).length;

        setUnreadCount(unread);
      } catch (error) {
        console.error("Failed to fetch notifications:", error);
      }
    };

    if (user) {
      fetchNotifications();
    }
  }, [user]);

  return (
    <header className="w-full min-w-0 bg-white shadow-sm px-3 sm:px-5 lg:px-8 py-3 sm:py-4">
      <div className="flex items-center justify-between gap-3">

        {/* Left side: menu + search */}
        <div className="flex items-center gap-3 flex-1 min-w-0">

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={onMenuClick}
            aria-label="Open sidebar"
            className="
              md:hidden shrink-0
              p-2 rounded-lg
              text-slate-700
              hover:bg-slate-100
              transition
            "
          >
            <FiMenu size={24} />
          </button>

          {/* Search */}
          <div className="relative flex-1 min-w-0 max-w-md">
            <FaSearch className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type="text"
              placeholder="Search complaints..."
              className="
                w-full min-w-0
                bg-slate-100
                rounded-xl
                pl-9 sm:pl-12
                pr-2 sm:pr-4
                py-2.5 sm:py-3
                text-sm sm:text-base
                outline-none
                focus:ring-2 focus:ring-blue-500
              "
            />
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2 sm:gap-4 lg:gap-6 shrink-0">

          {/* Notifications */}
          <button
            type="button"
            onClick={() => navigate("/notifications")}
            aria-label={`Notifications, ${unreadCount} unread`}
            className="
              relative p-2
              rounded-full
              hover:bg-slate-100
              transition
            "
          >
            <FaBell className="text-xl sm:text-2xl text-gray-600" />

            {unreadCount > 0 && (
              <span className="
                absolute -top-1 -right-1
                bg-red-500 text-white
                text-[10px] font-bold
                rounded-full
                min-w-5 h-5 px-1
                flex items-center justify-center
              ">
                {unreadCount > 99 ? "99+" : unreadCount}
              </span>
            )}
          </button>

          {/* User profile */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <FaUserCircle className="text-3xl sm:text-4xl text-blue-600 shrink-0" />

            <div className="hidden sm:block min-w-0">
              <h3 className="font-semibold text-sm lg:text-base truncate max-w-32 lg:max-w-48">
                {user?.fullName || "User"}
              </h3>

              <p className="text-xs sm:text-sm text-gray-500 capitalize">
                {user?.role || "User"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
