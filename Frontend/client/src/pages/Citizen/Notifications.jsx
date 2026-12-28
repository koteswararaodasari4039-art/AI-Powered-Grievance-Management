import { useEffect, useState } from "react";
import NotificationCard from "../../components/Notifications/NotificationCard";
import {
  getNotifications,
  markAsRead,
} from "../../api/notificationApi";

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const { data } = await getNotifications();

      setNotifications(data.notifications);
    } catch (error) {
      console.error("Failed to fetch notifications:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAsRead = async (id) => {
    try {
      await markAsRead(id);

      setNotifications((prev) =>
        prev.map((notification) =>
          notification._id === id
            ? {
                ...notification,
                isRead: true,
              }
            : notification
        )
      );
    } catch (error) {
      console.error(
        "Failed to mark notification as read:",
        error
      );
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <h1 className="text-4xl font-bold text-blue-700">
        Notifications
      </h1>

      <p className="text-gray-500 mt-2 mb-8">
        Stay updated with your complaint activities.
      </p>

      {loading ? (
        <p className="text-gray-500">
          Loading notifications...
        </p>
      ) : notifications.length === 0 ? (
        <div className="bg-white rounded-2xl p-8 text-center shadow-sm">
          <p className="text-gray-500">
            No notifications yet.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {notifications.map((item) => (
            <NotificationCard
              key={item._id}
              {...item}
              onClick={() =>
                handleMarkAsRead(item._id)
              }
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Notifications;