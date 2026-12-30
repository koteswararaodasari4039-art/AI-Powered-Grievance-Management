import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  getAllComplaints,
  getAllOfficers,
  assignComplaint,
} from "../../api/adminApi";
import {
  FaArrowLeft,
  FaRobot,
  FaUserShield,
  FaBuilding,
  FaCheckCircle,
  FaMapMarkerAlt,
  FaClock,
  FaSpinner,
  FaImage,
} from "react-icons/fa";

const AdminComplaintDetails = () => {
  const { complaintId } = useParams();
  const navigate = useNavigate();

  const [complaint, setComplaint] = useState(null);
  const [officers, setOfficers] = useState([]);
  const [selectedOfficer, setSelectedOfficer] = useState("");
  const [loading, setLoading] = useState(true);
  const [assigning, setAssigning] = useState(false);

  useEffect(() => {
    loadData();
  }, [complaintId]);

  const loadData = async () => {
    try {
      const [complaintsRes, officersRes] = await Promise.all([
        getAllComplaints(),
        getAllOfficers(),
      ]);

      const list = complaintsRes.data?.complaints || [];
      const found = list.find(
        (c) => c.complaintId === complaintId || c._id === complaintId
      );

      setComplaint(found || null);
      const officerList = officersRes.data?.officers || [];
      setOfficers(officerList);

      if (found?.assignedOfficer) {
        setSelectedOfficer(found.assignedOfficer._id || found.assignedOfficer);
      }
    } catch (err) {
      console.error("Failed to load complaint details:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleAssign = async () => {
    if (!selectedOfficer) {
      alert("Please select an officer from the list.");
      return;
    }

    setAssigning(true);
    try {
      await assignComplaint(complaint.complaintId, selectedOfficer);
      alert("Complaint Assigned Successfully to Field Officer!");
      loadData();
    } catch (err) {
      console.error(err);
      alert("Assignment Failed. Please try again.");
    } finally {
      setAssigning(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-xl font-semibold text-slate-600">
        <FaSpinner className="animate-spin text-3xl text-blue-600 mr-3" />
        Loading Complaint Details...
      </div>
    );
  }

  if (!complaint) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-2xl font-bold text-slate-700">Complaint Not Found</h2>
        <p className="text-slate-500 mt-2">Could not locate complaint ID {complaintId}</p>
        <Link
          to="/admin/complaints"
          className="inline-flex items-center gap-2 mt-4 text-blue-600 font-semibold"
        >
          <FaArrowLeft /> Back to Complaints
        </Link>
      </div>
    );
  }

  const priorityColor = {
    High: "bg-red-100 text-red-700 border-red-200",
    Medium: "bg-amber-100 text-amber-700 border-amber-200",
    Low: "bg-emerald-100 text-emerald-700 border-emerald-200",
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-8">
      {/* Top Bar */}
      <div className="flex items-center justify-between mb-6">
        <Link
          to="/admin/complaints"
          className="flex items-center gap-2 text-slate-600 hover:text-blue-600 font-semibold transition"
        >
          <FaArrowLeft />
          <span>Back to Complaints</span>
        </Link>

        <span className="text-xs font-mono text-slate-400 bg-white px-3 py-1.5 rounded-lg border">
          ID: {complaint.complaintId}
        </span>
      </div>

      {/* Main Grid */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Column: Complaint Details & Gemini AI Triage */}
        <div className="lg:col-span-2 space-y-6">
          {/* Main Info Card */}
          <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8 border border-slate-100">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b pb-5 mb-5">
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  {complaint.category || "General Grievance"}
                </span>
                <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mt-1">
                  {complaint.title}
                </h1>
                <p className="text-xs text-slate-400 mt-1 flex items-center gap-1.5">
                  <FaClock /> Reported on {new Date(complaint.createdAt).toLocaleString("en-IN")}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-700">
                  {complaint.status}
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold border ${
                    priorityColor[complaint.priority] || "bg-slate-100"
                  }`}
                >
                  {complaint.priority} Priority
                </span>
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-sm font-bold text-slate-700 mb-2">Description</h3>
              <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-wrap bg-slate-50 p-4 rounded-xl border border-slate-100">
                {complaint.description}
              </p>
            </div>

            {/* Citizen Details */}
            <div className="grid sm:grid-cols-3 gap-4 mt-6 pt-6 border-t">
              <div>
                <span className="text-xs text-slate-400 font-bold uppercase">Complainant</span>
                <p className="text-sm font-semibold text-slate-800 mt-0.5">
                  {complaint.citizen?.fullName || "Citizen"}
                </p>
              </div>
              <div>
                <span className="text-xs text-slate-400 font-bold uppercase">Email</span>
                <p className="text-sm text-slate-600 mt-0.5">{complaint.citizen?.email || "N/A"}</p>
              </div>
              <div>
                <span className="text-xs text-slate-400 font-bold uppercase">Phone</span>
                <p className="text-sm text-slate-600 mt-0.5">{complaint.citizen?.phone || "N/A"}</p>
              </div>
            </div>

            {/* Location */}
            {complaint.location?.address && (
              <div className="mt-4 flex items-center gap-2 text-slate-600 text-sm bg-slate-50 p-3 rounded-xl">
                <FaMapMarkerAlt className="text-red-500 shrink-0" />
                <span>{complaint.location.address}</span>
              </div>
            )}
          </div>

          {/* Gemini AI Triage Card */}
          {complaint.aiPrediction && (
            <div className="bg-gradient-to-r from-blue-50 via-indigo-50 to-blue-100 rounded-2xl p-6 border border-blue-200 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center">
                  <FaRobot className="text-xl" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-800">
                    Gemini AI Triage Assessment
                  </h3>
                  <p className="text-xs text-slate-500">
                    Confidence: {complaint.aiPrediction.confidence || 90}% • Duplicate Risk: {complaint.aiPrediction.duplicateRisk || "Low"}
                  </p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 text-sm mb-4">
                <div className="bg-white p-3 rounded-xl border border-blue-100">
                  <span className="text-xs text-slate-400 font-semibold uppercase">Recommended Dept</span>
                  <p className="font-bold text-slate-800 mt-0.5">
                    {complaint.aiPrediction.department || "Municipal Corporation"}
                  </p>
                </div>
                <div className="bg-white p-3 rounded-xl border border-blue-100">
                  <span className="text-xs text-slate-400 font-semibold uppercase">Suggested Priority</span>
                  <p className="font-bold text-slate-800 mt-0.5">
                    {complaint.aiPrediction.priority || "Medium"} Priority
                  </p>
                </div>
              </div>

              {complaint.aiPrediction.summary && (
                <p className="text-xs text-slate-700 leading-relaxed bg-white/70 p-3 rounded-xl">
                  {complaint.aiPrediction.summary}
                </p>
              )}
            </div>
          )}

          {/* Evidence Photos */}
          {complaint.images && complaint.images.length > 0 && (
            <div className="bg-white rounded-2xl shadow-sm p-6 border border-slate-100">
              <h3 className="text-base font-bold text-slate-800 mb-4 flex items-center gap-2">
                <FaImage className="text-blue-600" />
                Citizen Evidence Photos ({complaint.images.length})
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {complaint.images.map((img, idx) => (
                  <a
                    key={idx}
                    href={`http://localhost:5000/${img}`}
                    target="_blank"
                    rel="noreferrer"
                    className="group block overflow-hidden rounded-xl border"
                  >
                    <img
                      src={`https://ai-powered-grievance-management.onrender.com/${img}`}
                      alt="Complaint Evidence"
                      className="h-36 w-full object-cover group-hover:scale-105 transition"
                    />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Officer Assignment */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-sm p-6 border border-slate-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-blue-100 text-blue-600">
                <FaUserShield className="text-lg" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-800">
                  Dispatch Field Officer
                </h3>
                <p className="text-xs text-slate-400">
                  Assign responsibility for inspection and resolution
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Select Field Officer
                </label>
                <select
                  value={selectedOfficer}
                  onChange={(e) => setSelectedOfficer(e.target.value)}
                  className="w-full p-3 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white text-slate-700"
                >
                  <option value="">-- Choose Officer --</option>
                  {officers.map((o) => (
                    <option key={o._id} value={o._id}>
                      {o.fullName} ({o.department || "General"})
                    </option>
                  ))}
                </select>
              </div>

              <button
                onClick={handleAssign}
                disabled={assigning || !selectedOfficer}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2 transition cursor-pointer shadow-md text-sm"
              >
                {assigning ? (
                  <>
                    <FaSpinner className="animate-spin" />
                    <span>Assigning Officer...</span>
                  </>
                ) : (
                  <>
                    <FaCheckCircle />
                    <span>Confirm Assignment</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Current Officer Status */}
          <div className="bg-white rounded-2xl shadow-sm p-6 border border-slate-100">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              Current Assignment Info
            </h4>
            <div className="p-4 rounded-xl bg-slate-50 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Assigned To:</span>
                <span className="font-semibold text-slate-800">
                  {complaint.assignedOfficer?.fullName || "Unassigned"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Department:</span>
                <span className="font-semibold text-slate-800">
                  {complaint.department || "Pending"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Remarks:</span>
                <span className="text-slate-700 text-right italic text-xs max-w-[160px] truncate">
                  {complaint.officerRemarks || "No remarks"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminComplaintDetails;