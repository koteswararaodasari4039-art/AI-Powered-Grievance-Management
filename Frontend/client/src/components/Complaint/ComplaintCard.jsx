import {
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaArrowRight,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const ComplaintCard = ({
  id,
  complaintId,
  title,
  category,
  status,
  priority,
  location,
  date,
  isEmergency,
  emergencyReason,
}) => {
  const statusColor = {
    Pending: "bg-yellow-100 text-yellow-700",
    "In Progress": "bg-blue-100 text-blue-700",
    Resolved: "bg-green-100 text-green-700",
    Rejected: "bg-red-100 text-red-700",
  };

  const priorityColor = {
    Low: "bg-green-100 text-green-700",
    Medium: "bg-orange-100 text-orange-700",
    High: "bg-red-100 text-red-700",
  };

  const navigate = useNavigate();
  return (
    <div
      className={`bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition relative overflow-hidden ${
        isEmergency
          ? "border-2 border-red-500 shadow-red-100 ring-1 ring-red-400"
          : "border border-slate-100"
      }`}
    >
      {isEmergency && (
        <div className="mb-4 inline-flex items-center gap-2 bg-gradient-to-r from-red-600 to-rose-600 text-white text-xs font-black uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-sm animate-pulse">
          <span>🚨 TOP PRIORITY EMERGENCY</span>
        </div>
      )}

      <div className="flex justify-between">

        <div>

          <h2 className="text-xl font-bold">
            {title}
          </h2>

          <p className="text-gray-500 mt-1">
            Complaint ID : {complaintId}
          </p>

        </div>

        <span
          className={`px-4 py-2 rounded-full text-sm font-semibold ${statusColor[status]}`}
        >
          {status}
        </span>

      </div>

      <div className="grid md:grid-cols-2 gap-4 mt-6">

        <div>

          <p className="text-gray-500">Category</p>

          <h3 className="font-semibold">
            {category}
          </h3>

        </div>

        <div>

          <p className="text-gray-500">Priority</p>

          <span
            className={`px-3 py-1 rounded-full text-sm font-medium ${priorityColor[priority]}`}
          >
            {priority}
          </span>

        </div>

      </div>

      <div className="flex justify-between items-center mt-6">

        <div className="flex items-center gap-2 text-gray-500">

          <FaMapMarkerAlt />

          {location || "Location not available"}

        </div>

        <div className="flex items-center gap-2 text-gray-500">

          <FaCalendarAlt />

          {date}

        </div>

      </div>

      <button
        onClick={() => navigate(`/complaint/${id}`)}
        className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl flex items-center gap-3"
      >
        View Details
        <FaArrowRight />
      </button>

    </div>
  );
};

export default ComplaintCard;