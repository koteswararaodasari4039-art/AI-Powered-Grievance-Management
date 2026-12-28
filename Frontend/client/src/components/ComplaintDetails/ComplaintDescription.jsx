import { FaClipboardList, FaBuilding, FaCalendarAlt } from "react-icons/fa";

const ComplaintDescription = ({ complaint }) => {
  if (!complaint) return null;

  return (
    <div className="bg-white rounded-2xl shadow-md p-8 mt-6">
      <h2 className="text-2xl font-bold text-slate-800 mb-6">
        Complaint Information
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Category */}
        <div className="bg-slate-50 rounded-xl p-5">
          <div className="flex items-center gap-3 mb-2">
            <FaClipboardList className="text-blue-600" />
            <h3 className="font-semibold text-slate-700">Category</h3>
          </div>
          <p className="text-slate-800 font-medium">
            {complaint.category || "General"}
          </p>
        </div>

        {/* Department */}
        <div className="bg-slate-50 rounded-xl p-5">
          <div className="flex items-center gap-3 mb-2">
            <FaBuilding className="text-indigo-600" />
            <h3 className="font-semibold text-slate-700">Assigned Department</h3>
          </div>
          <p className="text-slate-800 font-medium">
            {complaint.department || "Municipal Corporation"}
          </p>
        </div>

        {/* Date */}
        <div className="bg-slate-50 rounded-xl p-5">
          <div className="flex items-center gap-3 mb-2">
            <FaCalendarAlt className="text-amber-500" />
            <h3 className="font-semibold text-slate-700">Date Reported</h3>
          </div>
          <p className="text-slate-800 font-medium">
            {complaint.createdAt
              ? new Date(complaint.createdAt).toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })
              : "N/A"}
          </p>
        </div>
      </div>

      {/* Description */}
      <div className="mt-6">
        <h3 className="text-lg font-semibold text-slate-800 mb-2">
          Detailed Description
        </h3>
        <div className="bg-slate-50 rounded-xl p-6 leading-relaxed text-slate-700 whitespace-pre-wrap border border-slate-100">
          {complaint.description || "No description provided."}
        </div>
      </div>
    </div>
  );
};

export default ComplaintDescription;