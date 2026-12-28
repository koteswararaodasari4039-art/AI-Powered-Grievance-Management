import { useEffect, useState } from "react";

import {
  getNotifications,
  markAsRead,
  markAllAsRead,
  deleteNotification,
} from "../../api/notificationApi";

const AdminNotifications = () => {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    try {
      const { data } = await getNotifications();
      setNotifications(data.notifications);
    } catch (err) {
      console.log(err);
    }
  };

  const handleRead = async (id) => {
    await markAsRead(id);
    loadNotifications();
  };

  const handleDelete = async (id) => {
    await deleteNotification(id);
    loadNotifications();
  };

  const handleReadAll = async () => {
    await markAllAsRead();
    loadNotifications();
  };

  return (
    <div className="p-8 min-h-screen bg-slate-100">
      <div className="flex justify-between items-center mb-8">

        <h1 className="text-3xl font-bold">
          Notifications
        </h1>

        <button
          onClick={handleReadAll}
          className="bg-blue-600 text-white px-5 py-2 rounded-lg"
        >
          Mark All Read
        </button>

      </div>

      <div className="space-y-5">

        {notifications.map((item) => (

          <div
            key={item._id}
            className={`bg-white rounded-xl shadow p-5 border-l-4 ${
              item.isRead
                ? "border-gray-300"
                : "border-blue-600"
            }`}
          >

            <h2 className="font-bold text-lg">
              {item.title}
            </h2>

            <p className="text-gray-600 mt-2">
              {item.message}
            </p>

            <p className="text-sm text-gray-400 mt-3">
              {new Date(item.createdAt).toLocaleString()}
            </p>

            <div className="flex gap-3 mt-5">

              {!item.isRead && (
                <button
                  onClick={() => handleRead(item._id)}
                  className="bg-green-600 text-white px-4 py-2 rounded"
                >
                  Mark Read
                </button>
              )}

              <button
                onClick={() => handleDelete(item._id)}
                className="bg-red-600 text-white px-4 py-2 rounded"
              >
                Delete
              </button>

            </div>

          </div>

        ))}

        {notifications.length === 0 && (
          <div className="bg-white p-8 rounded-xl shadow text-center">
            No notifications available.
          </div>
        )}

      </div>
    </div>
  );
};

export default AdminNotifications;