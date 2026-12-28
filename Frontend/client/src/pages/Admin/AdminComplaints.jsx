import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  getAllComplaints,
  getAllOfficers,
  assignComplaint,
} from "../../api/adminApi";
import {
  FaSearch,
  FaEye,
  FaUserCheck,
  FaSpinner,
  FaRobot,
} from "react-icons/fa";

const AdminComplaints = () => {
  const [complaints, setComplaints] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [officers, setOfficers] = useState([]);
  const [selectedOfficer, setSelectedOfficer] = useState({});
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [categoryFilter, setCategoryFilter] = useState("All Categories");
  const [loading, setLoading] = useState(true);
  const [assigningId, setAssigningId] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [complaintRes, officerRes] = await Promise.all([
        getAllComplaints(),
        getAllOfficers(),
      ]);

      const list = complaintRes.data?.complaints || [];
      setComplaints(list);
      setFiltered(list);

      const offList = officerRes.data?.officers || [];
      setOfficers(offList);

      // Pre-populate assigned officer selections
      const initialMap = {};
      list.forEach((c) => {
        if (c.assignedOfficer?._id || c.assignedOfficer) {
          initialMap[c.complaintId] = c.assignedOfficer?._id || c.assignedOfficer;
        }
      });
      setSelectedOfficer(initialMap);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let temp = [...complaints];

    if (search.trim() !== "") {
      const q = search.toLowerCase();
      temp = temp.filter(
        (c) =>
          c.title?.toLowerCase().includes(q) ||
          c.complaintId?.toLowerCase().includes(q) ||
          c.citizen?.fullName?.toLowerCase().includes(q)
      );
    }

    if (statusFilter !== "All Status") {
      temp = temp.filter((c) => c.status === statusFilter);
    }

    if (categoryFilter !== "All Categories") {
      temp = temp.filter((c) => c.category === categoryFilter);
    }

    setFiltered(temp);
  }, [search, statusFilter, categoryFilter, complaints]);

  const handleAssign = async (complaintId) => {
    const officerId = selectedOfficer[complaintId];

    if (!officerId) {
      alert("Please choose an officer first.");
      return;
    }

    setAssigningId(complaintId);
    try {
      await assignComplaint(complaintId, officerId);
      alert("Complaint assigned successfully!");
      loadData();
    } catch (err) {
      console.error(err);
      alert("Assignment failed. Please try again.");
    } finally {
      setAssigningId(null);
    }
  };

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

  const categories = [
    "All Categories",
    ...new Set(complaints.map((c) => c.category).filter(Boolean)),
  ];

  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-800">
            Grievance Queue & Officer Dispatch
          </h1>
          <p className="text-slate-500 mt-1">
            Review incoming citizen reports, verify Gemini AI auto-triage, and dispatch field personnel.
          </p>
        </div>

        <div className="bg-white px-4 py-2 rounded-xl shadow-sm border border-slate-200">
          <span className="text-xs text-slate-400 font-bold uppercase">Total Grievances</span>
          <p className="text-xl font-bold text-blue-600">{complaints.length}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl shadow-sm p-4 md:p-6 mb-6 border border-slate-100 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="relative">
          <FaSearch className="absolute left-4 top-3.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search by ID, title, citizen..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          />
        </div>

        <div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full p-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-sm text-slate-700 bg-white"
          >
            <option>All Status</option>
            <option>Pending</option>
            <option>Assigned</option>
            <option>In Progress</option>
            <option>Resolved</option>
            <option>Rejected</option>
          </select>
        </div>

        <div>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-full p-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-sm text-slate-700 bg-white"
          >
            {categories.map((cat, idx) => (
              <option key={idx} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Complaints Table */}
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <FaSpinner className="animate-spin text-3xl text-blue-600" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center shadow-sm text-slate-400">
          <p className="text-lg font-semibold text-slate-600">No complaints matching filter</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-slate-100">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 border-b border-slate-100 text-slate-500 uppercase text-xs tracking-wider">
                <tr>
                  <th className="p-4 pl-6">ID & Date</th>
                  <th className="p-4">Title & Citizen</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Priority</th>
                  <th className="p-4">Assigned Officer</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filtered.map((c) => (
                  <tr key={c._id} className="hover:bg-slate-50/80 transition">
                    <td className="p-4 pl-6">
                      <p className="font-bold text-slate-800">{c.complaintId}</p>
                      <p className="text-xs text-slate-400">
                        {new Date(c.createdAt).toLocaleDateString("en-IN", {
                          day: "2-digit",
                          month: "short",
                        })}
                      </p>
                    </td>

                    <td className="p-4">
                      <p className="font-semibold text-slate-800 max-w-xs truncate">
                        {c.title}
                      </p>
                      <p className="text-xs text-slate-500">
                        {c.citizen?.fullName || "Citizen"}
                      </p>
                    </td>

                    <td className="p-4 text-slate-600 font-medium text-xs">
                      {c.category}
                      {c.aiPrediction && (
                        <span className="block text-[10px] text-blue-600 flex items-center gap-1 mt-0.5">
                          <FaRobot /> AI Verified
                        </span>
                      )}
                    </td>

                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          statusColor[c.status] || "bg-slate-100"
                        }`}
                      >
                        {c.status}
                      </span>
                    </td>

                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          priorityColor[c.priority] || "bg-slate-100"
                        }`}
                      >
                        {c.priority}
                      </span>
                    </td>

                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <select
                          className="border border-slate-200 rounded-lg p-2 text-xs text-slate-700 bg-white max-w-[180px] outline-none"
                          value={selectedOfficer[c.complaintId] || ""}
                          onChange={(e) =>
                            setSelectedOfficer({
                              ...selectedOfficer,
                              [c.complaintId]: e.target.value,
                            })
                          }
                        >
                          <option value="">Choose Officer...</option>
                          {officers.map((officer) => (
                            <option key={officer._id} value={officer._id}>
                              {officer.fullName} ({officer.department || "General"})
                            </option>
                          ))}
                        </select>

                        <button
                          onClick={() => handleAssign(c.complaintId)}
                          disabled={assigningId === c.complaintId}
                          title="Assign Officer"
                          className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-1 transition cursor-pointer"
                        >
                          {assigningId === c.complaintId ? (
                            <FaSpinner className="animate-spin" />
                          ) : (
                            <FaUserCheck />
                          )}
                          <span>Assign</span>
                        </button>
                      </div>
                    </td>

                    <td className="p-4">
                      <Link
                        to={`/admin/complaints/${c.complaintId}`}
                        className="inline-flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-2 rounded-lg text-xs font-semibold transition"
                      >
                        <FaEye />
                        <span>View</span>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminComplaints;