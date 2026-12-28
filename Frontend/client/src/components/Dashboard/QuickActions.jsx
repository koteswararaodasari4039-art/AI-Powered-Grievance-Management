import {
  FaPlusCircle,
  FaHistory,
  FaMapMarkedAlt,
  FaRobot,
} from "react-icons/fa";

const actions = [
  {
    title: "Submit Complaint",
    description: "Report a new public issue",
    icon: <FaPlusCircle className="text-4xl text-blue-600" />,
    color: "bg-blue-50",
  },
  {
    title: "Complaint History",
    description: "View your previous complaints",
    icon: <FaHistory className="text-4xl text-green-600" />,
    color: "bg-green-50",
  },
  {
    title: "Track Complaint",
    description: "Check complaint status",
    icon: <FaMapMarkedAlt className="text-4xl text-orange-600" />,
    color: "bg-orange-50",
  },
  {
    title: "AI Assistant",
    description: "Get instant help from AI",
    icon: <FaRobot className="text-4xl text-purple-600" />,
    color: "bg-purple-50",
  },
];

const QuickActions = () => {
  return (
    <div className="mt-10">
      <h2 className="text-2xl font-bold text-slate-800 mb-6">
        🚀 Quick Actions
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {actions.map((action, index) => (
          <div
            key={index}
            className={`${action.color} rounded-2xl p-6 shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 cursor-pointer`}
          >
            <div>{action.icon}</div>

            <h3 className="mt-4 text-lg font-semibold text-slate-800">
              {action.title}
            </h3>

            <p className="mt-2 text-sm text-gray-600">
              {action.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;