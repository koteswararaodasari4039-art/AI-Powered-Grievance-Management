import {
  FaFileAlt,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaBuilding,
  FaEye,
} from "react-icons/fa";

const LatestComplaint = ({ complaint }) => {
  if (!complaint) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-slate-800 mb-4">
          📌 Latest Complaint
        </h2>

        <p className="text-gray-500">
          No complaints submitted yet.
        </p>
      </div>
    );
  }

  return (
    <div
      className={`bg-white rounded-2xl shadow-lg p-6 h-full ${
        complaint.isEmergency ? "border-2 border-red-500 ring-2 ring-red-100" : ""
      }`}
    >
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">
            {complaint.isEmergency ? "🚨 Top Emergency Complaint" : "📌 Latest Complaint"}
          </h2>
          {complaint.isEmergency && (
            <span className="text-xs font-bold text-red-600 uppercase tracking-wide">
              Critical Hazard • Escalated to Top
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {complaint.isEmergency && (
            <span className="bg-red-600 text-white px-3 py-1 rounded-full text-xs font-extrabold uppercase animate-pulse">
              Emergency
            </span>
          )}
          <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-semibold">
            {complaint.status}
          </span>
        </div>
      </div>

      <div className="space-y-5">

        <div className="flex items-center gap-3">
          <FaFileAlt className="text-blue-600" />

          <div>
            <p className="text-gray-500 text-sm">
              Complaint ID
            </p>

            <h3 className="font-semibold">
              {complaint.complaintId}
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <FaMapMarkerAlt className="text-red-500" />

          <div>
            <p className="text-gray-500 text-sm">
              Category
            </p>

            <h3 className="font-semibold">
              {complaint.category}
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
              {complaint.department || "Not Assigned"}
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <FaCalendarAlt className="text-orange-500" />

          <div>
            <p className="text-gray-500 text-sm">
              Submitted On
            </p>

            <h3 className="font-semibold">
              {new Date(
                complaint.createdAt
              ).toLocaleDateString()}
            </h3>
          </div>
        </div>

      </div>

      <button className="mt-8 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl flex justify-center items-center gap-2 transition">
        <FaEye />
        View Complaint Details
      </button>

    </div>
  );
};

export default LatestComplaint;