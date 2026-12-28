import { Link } from "react-router-dom";
import { FaEye, FaRobot } from "react-icons/fa";

const ComplaintTable = ({ complaints = [] }) => {
  const statusColor = {
    Pending: "bg-amber-100 text-amber-800",
    Assigned: "bg-blue-100 text-blue-800",
    "In Progress": "bg-indigo-100 text-indigo-800",
    Resolved: "bg-emerald-100 text-emerald-800",
    Rejected: "bg-rose-100 text-rose-800",
  };

  const priorityColor = {
    High: "bg-red-100 text-red-700",
    Medium: "bg-amber-100 text-amber-700",
    Low: "bg-emerald-100 text-emerald-700",
  };

  if (!complaints || complaints.length === 0) {
    return (
      <div className="p-8 text-center text-slate-400 bg-white rounded-2xl shadow-sm border border-slate-100">
        No complaints to display.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-slate-100">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-100 text-slate-500 uppercase text-xs tracking-wider">
            <tr>
              <th className="p-4 pl-6">ID & Date</th>
              <th className="p-4">Title & Citizen</th>
              <th className="p-4">Category</th>
              <th className="p-4">Priority</th>
              <th className="p-4">Status</th>
              <th className="p-4">Assigned To</th>
              <th className="p-4">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {complaints.map((c) => (
              <tr
                key={c._id}
                className={`transition ${
                  c.isEmergency
                    ? "bg-red-50/50 hover:bg-red-50 border-l-4 border-l-red-600"
                    : "hover:bg-slate-50/80"
                }`}
              >
                <td className="p-4 pl-6">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-800 block">{c.complaintId}</span>
                    {c.isEmergency && (
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-red-600 text-white animate-pulse">
                        EMERGENCY
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-slate-400">
                    {new Date(c.createdAt).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                    })}
                  </span>
                </td>

                <td className="p-4">
                  <p className="font-semibold text-slate-800 max-w-xs truncate">{c.title}</p>
                  <p className="text-xs text-slate-500">{c.citizen?.fullName || "Citizen"}</p>
                </td>

                <td className="p-4 text-xs font-medium text-slate-600">
                  {c.category}
                  {c.aiPrediction && (
                    <span className="text-[10px] text-blue-600 flex items-center gap-1 mt-0.5">
                      <FaRobot /> AI Triage
                    </span>
                  )}
                </td>

                <td className="p-4">
                  {c.isEmergency ? (
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-red-600 text-white shadow-sm inline-flex items-center gap-1 animate-pulse">
                      🚨 High (Emergency)
                    </span>
                  ) : (
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                        priorityColor[c.priority] || "bg-slate-100"
                      }`}
                    >
                      {c.priority}
                    </span>
                  )}
                </td>

                <td className="p-4">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                      statusColor[c.status] || "bg-slate-100"
                    }`}
                  >
                    {c.status}
                  </span>
                </td>

                <td className="p-4 text-xs font-medium text-slate-700">
                  {c.assignedOfficer?.fullName || (
                    <span className="text-slate-400 italic">Unassigned</span>
                  )}
                </td>

                <td className="p-4">
                  <Link
                    to={`/admin/complaints/${c.complaintId}`}
                    className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800 font-semibold text-xs"
                  >
                    <FaEye /> View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ComplaintTable;

