import {
  FaUserTie,
  FaCommentDots,
  FaCalendarAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

const OfficerRemarks = ({ complaint }) => {
  if (!complaint) return null;

  const officer = complaint.assignedOfficer;

  return (
    <div className="bg-white rounded-2xl shadow-md p-8 mt-6">
      <h2 className="text-2xl font-bold text-slate-800 mb-6">
        Officer Assignment & Remarks
      </h2>

      {/* Officer Information */}
      <div className="bg-slate-50 rounded-xl p-6 border border-slate-100">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-sm">
            <FaUserTie className="text-2xl" />
          </div>

          <div>
            <h3 className="text-xl font-bold text-slate-800">
              {officer?.fullName || "Pending Officer Assignment"}
            </h3>

            <p className="text-slate-500 text-sm mt-0.5">
              {complaint.department || officer?.department || "Municipal Grievance Cell"}
            </p>

            {officer?.email && (
              <p className="text-slate-400 text-xs mt-1 flex items-center gap-2">
                <FaEnvelope /> {officer.email}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Latest Remark */}
      <div className="mt-6 border-l-4 border-blue-600 bg-blue-50 p-6 rounded-r-xl">
        <div className="flex items-center gap-3 mb-2">
          <FaCommentDots className="text-blue-600 text-lg" />
          <h3 className="font-bold text-slate-800">
            Latest Action / Remarks
          </h3>
        </div>

        <p className="text-slate-700 leading-relaxed text-sm">
          {complaint.officerRemarks || (
            <span className="italic text-slate-400">
              No officer remarks recorded yet. The complaint is currently under review by the department.
            </span>
          )}
        </p>
      </div>

      {/* Details */}
      <div className="grid md:grid-cols-2 gap-6 mt-6">
        <div className="bg-slate-50 rounded-xl p-5 border border-slate-100">
          <div className="flex items-center gap-2 mb-2 text-slate-500 text-sm">
            <FaCalendarAlt className="text-amber-500" />
            <span className="font-semibold text-slate-700">Last Status Update</span>
          </div>
          <p className="text-slate-800 font-medium text-sm">
            {complaint.updatedAt
              ? new Date(complaint.updatedAt).toLocaleString("en-IN")
              : "Pending Initial Review"}
          </p>
        </div>

        <div className="bg-slate-50 rounded-xl p-5 border border-slate-100">
          <div className="flex items-center gap-2 mb-2 text-slate-500 text-sm">
            <FaPhoneAlt className="text-emerald-600" />
            <span className="font-semibold text-slate-700">Municipal Helpdesk</span>
          </div>
          <p className="text-slate-800 font-medium text-sm">
            Toll-Free 1800-112-456 (9 AM - 6 PM)
          </p>
        </div>
      </div>
    </div>
  );
};

export default OfficerRemarks;