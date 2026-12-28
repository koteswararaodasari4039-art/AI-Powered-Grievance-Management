import {
  FaRobot,
  FaExclamationTriangle,
  FaMapMarkedAlt,
  FaClock,
  FaArrowRight,
} from "react-icons/fa";

const recommendations = [
  {
    icon: <FaExclamationTriangle />,
    title: "High Priority Alert",
    description:
      "3 road damage complaints require immediate inspection.",
    color: "bg-red-100 text-red-600",
  },
  {
    icon: <FaMapMarkedAlt />,
    title: "Location Cluster",
    description:
      "5 complaints are reported within a 2 km radius. Consider handling them together.",
    color: "bg-blue-100 text-blue-600",
  },
  {
    icon: <FaClock />,
    title: "Resolution Reminder",
    description:
      "2 complaints are nearing the SLA deadline today.",
    color: "bg-yellow-100 text-yellow-700",
  },
];

const AIRecommendationCard = () => {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6">

      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-blue-600 text-white p-3 rounded-xl">
          <FaRobot className="text-2xl" />
        </div>

        <div>
          <h2 className="text-2xl font-bold text-slate-800">
            AI Recommendations
          </h2>

          <p className="text-gray-500 text-sm">
            Smart suggestions based on complaint data
          </p>
        </div>
      </div>

      {/* Recommendation List */}
      <div className="space-y-5">
        {recommendations.map((item, index) => (
          <div
            key={index}
            className="flex items-start gap-4 border rounded-xl p-4 hover:bg-slate-50 transition"
          >
            <div
              className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${item.color}`}
            >
              {item.icon}
            </div>

            <div className="flex-1">
              <h3 className="font-semibold text-slate-800">
                {item.title}
              </h3>

              <p className="text-gray-500 mt-1 text-sm">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Button */}
      <button
        className="mt-6 w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 flex items-center justify-center gap-2"
      >
        View AI Analysis

        <FaArrowRight />
      </button>
    </div>
  );
};

export default AIRecommendationCard;