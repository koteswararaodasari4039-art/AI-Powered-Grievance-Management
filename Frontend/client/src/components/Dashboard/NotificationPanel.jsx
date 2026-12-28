import {
  FaCheckCircle,
  FaSyncAlt,
  FaCommentDots,
  FaBullhorn,
} from "react-icons/fa";

const NotificationPanel = ({ complaints = [] }) => {
  const notifications = [];

  complaints.forEach((complaint) => {
    // Complaint Submitted
    notifications.push({
      id: complaint._id + "-submitted",
      title: "Complaint Submitted",
      message: `Your complaint "${complaint.title}" has been submitted successfully.`,
      icon: <FaCheckCircle className="text-green-600" />,
      time: new Date(complaint.createdAt).toLocaleDateString(),
    });

    // Assigned
    if (complaint.department) {
      notifications.push({
        id: complaint._id + "-assigned",
        title: "Complaint Assigned",
        message: `Assigned to ${complaint.department}.`,
        icon: <FaSyncAlt className="text-blue-600" />,
        time: new Date(complaint.updatedAt).toLocaleDateString(),
      });
    }

    // In Progress
    if (complaint.status === "In Progress") {
      notifications.push({
        id: complaint._id + "-progress",
        title: "Work Started",
        message: "Your complaint is currently being processed.",
        icon: <FaCommentDots className="text-orange-500" />,
        time: new Date(complaint.updatedAt).toLocaleDateString(),
      });
    }

    // Resolved
    if (complaint.status === "Resolved") {
      notifications.push({
        id: complaint._id + "-resolved",
        title: "Complaint Resolved",
        message: "Your complaint has been resolved successfully.",
        icon: <FaBullhorn className="text-purple-600" />,
        time: new Date(complaint.updatedAt).toLocaleDateString(),
      });
    }
  });

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 h-full">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">
          🔔 Notifications
        </h2>

        <button className="text-blue-600 text-sm hover:underline">
          View All
        </button>
      </div>

      {notifications.length === 0 ? (
        <div className="text-center py-10 text-gray-500">
          No notifications available.
        </div>
      ) : (
        <div className="space-y-4">
          {notifications
            .slice()
            .reverse()
            .map((item) => (
              <div
                key={item.id}
                className="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition"
              >
                <div className="mt-1">{item.icon}</div>

                <div>
                  <h3 className="font-semibold">
                    {item.title}
                  </h3>

                  <p className="text-sm text-gray-600 mt-1">
                    {item.message}
                  </p>

                  <span className="text-xs text-gray-400">
                    {item.time}
                  </span>
                </div>
              </div>
            ))}
        </div>
      )}
    </div>
  );
};

export default NotificationPanel;