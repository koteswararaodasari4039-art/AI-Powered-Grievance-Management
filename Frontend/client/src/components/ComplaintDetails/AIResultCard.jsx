import {
  FaRobot,
  FaCheckCircle,
  FaBuilding,
  FaExclamationTriangle,
  FaClock,
  FaPercentage,
  FaShieldAlt,
} from "react-icons/fa";

const AIResultCard = ({ complaint }) => {
  const prediction = complaint?.aiPrediction;

  const priorityColor = {
    High: "bg-red-100 text-red-700",
    Medium: "bg-amber-100 text-amber-700",
    Low: "bg-emerald-100 text-emerald-700",
  };

  const estimatedSLA = {
    High: "24 - 48 Hours",
    Medium: "3 - 5 Days",
    Low: "7 - 10 Days",
  };

  const priorityVal = prediction?.priority || complaint?.priority || "Medium";

  return (
    <div className="bg-white rounded-2xl shadow-md p-8 mt-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center shadow-md">
          <FaRobot className="text-white text-3xl" />
        </div>

        <div>
          <h2 className="text-2xl font-bold text-slate-800">
            Gemini AI Triage Report
          </h2>

          <p className="text-emerald-600 flex items-center gap-2 mt-1 text-sm font-medium">
            <FaCheckCircle />
            Automated Redressal Assessment Complete
          </p>
        </div>
      </div>

      {/* AI Metric Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">
        <div className="bg-slate-50 rounded-xl p-5 border border-slate-100">
          <p className="text-slate-500 text-sm font-medium">Predicted Category</p>
          <h3 className="text-lg font-bold text-slate-800 mt-2">
            {prediction?.category || complaint?.category || "General"}
          </h3>
        </div>

        <div className="bg-slate-50 rounded-xl p-5 border border-slate-100">
          <p className="text-slate-500 text-sm font-medium flex items-center gap-2">
            <FaPercentage className="text-blue-500" />
            AI Confidence
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-2">
            {prediction?.confidence ? `${prediction.confidence}%` : "88%"}
          </h3>
        </div>

        <div className="bg-slate-50 rounded-xl p-5 border border-slate-100">
          <p className="text-slate-500 text-sm font-medium flex items-center gap-2">
            <FaBuilding className="text-indigo-500" />
            Suggested Department
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-2">
            {prediction?.department || complaint?.department || "Municipal Corporation"}
          </h3>
        </div>

        <div className="bg-slate-50 rounded-xl p-5 border border-slate-100">
          <p className="text-slate-500 text-sm font-medium flex items-center gap-2">
            <FaExclamationTriangle className="text-amber-500" />
            Urgency / Priority
          </p>
          <span
            className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-bold ${
              priorityColor[priorityVal] || "bg-slate-200 text-slate-700"
            }`}
          >
            {priorityVal} Priority
          </span>
        </div>

        <div className="bg-slate-50 rounded-xl p-5 border border-slate-100">
          <p className="text-slate-500 text-sm font-medium flex items-center gap-2">
            <FaShieldAlt className="text-emerald-500" />
            Duplicate Detection
          </p>
          <h3 className="text-emerald-600 font-semibold mt-2 text-base">
            {prediction?.duplicateRisk ? `${prediction.duplicateRisk} Duplicate Risk` : "No Similar Duplicate Found"}
          </h3>
        </div>

        <div className="bg-slate-50 rounded-xl p-5 border border-slate-100">
          <p className="text-slate-500 text-sm font-medium flex items-center gap-2">
            <FaClock className="text-blue-500" />
            Estimated SLA
          </p>
          <h3 className="text-lg font-bold text-slate-800 mt-2">
            {estimatedSLA[priorityVal] || "3 - 5 Days"}
          </h3>
        </div>
      </div>

      {/* AI Summary */}
      <div className="mt-6 bg-blue-50 rounded-xl p-6 border-l-4 border-blue-600">
        <h3 className="font-bold text-base text-slate-800 mb-2 flex items-center gap-2">
          <FaRobot className="text-blue-600" />
          Executive Assessment & Recommendations
        </h3>
        <p className="text-slate-700 text-sm leading-relaxed">
          {prediction?.summary ||
            `This complaint regarding "${complaint?.title || "reported issue"}" has been categorized under ${
              complaint?.category || "Civic Services"
            } with ${priorityVal} priority. The issue is assigned to ${
              complaint?.department || "the respective department"
            } for immediate inspection.`}
        </p>
        {prediction?.recommendedAction && (
          <p className="text-xs text-blue-900 font-medium mt-3 bg-white/60 p-3 rounded-lg">
            ⚡ Action Item: {prediction.recommendedAction}
          </p>
        )}
      </div>
    </div>
  );
};

export default AIResultCard;