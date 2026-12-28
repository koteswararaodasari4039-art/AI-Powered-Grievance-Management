import {
  FaClipboardList,
  FaClock,
  FaSpinner,
  FaCheckCircle,
} from "react-icons/fa";

const stats = [
  {
    title: "Assigned",
    value: 56,
    icon: <FaClipboardList />,
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "Pending",
    value: 14,
    icon: <FaClock />,
    color: "bg-yellow-100 text-yellow-600",
  },
  {
    title: "In Progress",
    value: 22,
    icon: <FaSpinner />,
    color: "bg-orange-100 text-orange-600",
  },
  {
    title: "Resolved",
    value: 20,
    icon: <FaCheckCircle />,
    color: "bg-green-100 text-green-600",
  },
];

const OfficerStats = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      {stats.map((item, index) => (
        <div
          key={index}
          className="bg-white rounded-2xl shadow-md p-6"
        >
          <div
            className={`w-14 h-14 rounded-xl flex items-center justify-center text-2xl ${item.color}`}
          >
            {item.icon}
          </div>

          <h2 className="text-3xl font-bold mt-5">
            {item.value}
          </h2>

          <p className="text-gray-500 mt-1">
            {item.title}
          </p>
        </div>
      ))}
    </div>
  );
};

export default OfficerStats;