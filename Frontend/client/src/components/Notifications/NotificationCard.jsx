import {
  FaCheckCircle,
  FaUserTie,
  FaRobot,
  FaBell,
} from "react-icons/fa";

const NotificationCard = ({
  type,
  title,
  message,
  createdAt,
  isRead,
  onClick,
}) => {
  const icons = {
    complaint: <FaCheckCircle />,
    assignment: <FaUserTie />,
    status: <FaBell />,
    announcement: <FaBell />,
    ai: <FaRobot />,
    default: <FaBell />,
  };

  const formattedTime = new Date(
    createdAt
  ).toLocaleString();

  return (
    <div
      onClick={!isRead ? onClick : undefined}
      className={`bg-white rounded-2xl shadow-md p-6 flex gap-5 ${
        !isRead
          ? "border-l-4 border-blue-600 cursor-pointer"
          : ""
      }`}
    >
      <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xl">
        {icons[type] || icons.default}
      </div>

      <div className="flex-1">
        <div className="flex justify-between items-start">
          <h3 className="font-bold text-lg">
            {title}
          </h3>

          {!isRead && (
            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
              New
            </span>
          )}
        </div>

        <p className="text-gray-600 mt-2">
          {message}
        </p>

        <p className="text-sm text-gray-400 mt-3">
          {formattedTime}
        </p>
      </div>
    </div>
  );
};

export default NotificationCard;