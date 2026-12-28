import {
  FaRobot,
  FaExclamationTriangle,
  FaBuilding,
  FaClock,
  FaCopy,
} from "react-icons/fa";

const AISmartInsights = ({ complaints = [] }) => {
  if (complaints.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-6 h-full">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-purple-100 p-3 rounded-full">
            <FaRobot className="text-purple-600 text-xl" />
          </div>

          <div>
            <h2 className="text-2xl font-bold">
              AI Smart Insights
            </h2>

            <p className="text-gray-500 text-sm">
              No complaints available.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const latest = complaints[0];

  const pending = complaints.filter(
    (c) => c.status === "Pending"
  ).length;

  const resolved = complaints.filter(
    (c) => c.status === "Resolved"
  ).length;

  const recommendation =
    latest.priority === "High"
      ? "This complaint should be handled immediately because it is marked as High Priority."
      : latest.priority === "Medium"
      ? "This complaint should be processed within the standard service timeline."
      : "This complaint can be handled after higher-priority issues.";

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 h-full">

      <div className="flex items-center gap-3 mb-6">

        <div className="bg-purple-100 p-3 rounded-full">
          <FaRobot className="text-purple-600 text-xl" />
        </div>

        <div>
          <h2 className="text-2xl font-bold text-slate-800">
            AI Smart Insights
          </h2>

          <p className="text-gray-500 text-sm">
            AI analysis of your latest complaint
          </p>
        </div>

      </div>

      <div className="space-y-5">

        <div className="flex items-center gap-3">
          <FaExclamationTriangle className="text-red-500" />

          <div>
            <p className="text-gray-500 text-sm">
              Priority
            </p>

            <h3 className="font-semibold text-red-600">
              {latest.priority}
            </h3>
          </div>

        </div>

        <div className="flex items-center gap-3">

          <FaBuilding className="text-green-600" />

          <div>

            <p className="text-gray-500 text-sm">
              Department
            </p>

            <h3 className="font-semibold">
              {latest.department || "Not Assigned"}
            </h3>

          </div>

        </div>

        <div className="flex items-center gap-3">

          <FaClock className="text-blue-600" />

          <div>

            <p className="text-gray-500 text-sm">
              Pending Complaints
            </p>

            <h3 className="font-semibold">
              {pending}
            </h3>

          </div>

        </div>

        <div className="flex items-center gap-3">

          <FaCopy className="text-orange-500" />

          <div>

            <p className="text-gray-500 text-sm">
              Resolved Complaints
            </p>

            <h3 className="font-semibold">
              {resolved}
            </h3>

          </div>

        </div>

      </div>

      <div className="mt-6 rounded-xl bg-purple-50 border border-purple-200 p-4">

        <p className="text-sm text-purple-700">
          💡 AI Recommendation
        </p>

        <p className="mt-2 text-gray-700">
          {recommendation}
        </p>

      </div>

    </div>
  );
};

export default AISmartInsights;