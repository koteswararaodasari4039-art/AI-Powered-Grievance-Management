import {
  FaBell,
  FaSearch,
  FaUserCircle,
} from "react-icons/fa";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getNotifications } from "../../api/notificationApi";

const Topbar = () => {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const { data } = await getNotifications();

        const unread = data.notifications.filter(
          (notification) => !notification.isRead
        ).length;

        setUnreadCount(unread);
      } catch (error) {
        console.error(
          "Failed to fetch notifications:",
          error
        );
      }
    };

    if (user) {
      fetchNotifications();
    }
  }, []);

  // Open notifications page
  const handleNotificationClick = () => {
    navigate("/notifications");
  };

  return (
    <header className="bg-white shadow-sm px-8 py-4 flex justify-between items-center">

      {/* Search */}
      <div className="relative w-96">
        <FaSearch className="absolute left-4 top-4 text-gray-400" />

        <input
          type="text"
          placeholder="Search complaints..."
          className="w-full bg-slate-100 rounded-xl pl-12 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-6">

        {/* Notification Bell */}
        <button
          type="button"
          onClick={handleNotificationClick}
          className="relative p-2 rounded-full hover:bg-slate-100 transition cursor-pointer"
        >
          <FaBell className="text-2xl text-gray-600" />

          {/* Unread Notification Count */}
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-3">

          <FaUserCircle className="text-4xl text-blue-600" />

          <div>
            <h3 className="font-semibold">
              {user?.fullName || "User"}
            </h3>

            <p className="text-sm text-gray-500">
              {user?.role === "citizen"
                ? "Citizen"
                : user?.role || "User"}
            </p>
          </div>

        </div>
      </div>
    </header>
  );
};

export default Topbar;