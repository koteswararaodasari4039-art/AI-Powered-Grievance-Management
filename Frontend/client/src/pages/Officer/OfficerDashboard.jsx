import { useEffect, useState } from "react";
import { getDashboard } from "../../api/officerApi";
import TodayTasks from "../../components/Officer/TodayTasks";
import AIRecommendationCard from "../../components/Officer/AIRecommendationCard";
import RecentActivities from "../../components/Officer/RecentActivities";
import { Link } from "react-router-dom";
import {
  FaClipboardList,
  FaClock,
  FaSpinner,
  FaCheckCircle,
  FaArrowRight,
  FaEye,
  FaShieldAlt,
} from "react-icons/fa";

const OfficerDashboard = () => {
  const [stats, setStats] = useState(null);
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  const officer = (() => {
    try {
      return JSON.parse(localStorage.getItem("user"));
    } catch {
      return null;
    }
  })();

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const { data } = await getDashboard();
      setStats(data.stats);
      setComplaints(data.complaints || []);
    } catch (err) {
      console.error("Failed to load officer dashboard:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-xl font-semibold text-slate-600">
        <FaSpinner className="animate-spin text-3xl text-blue-600 mr-3" />
        Loading Officer Workspace...
      </div>
    );
  }

  const statItems = [
    {
      title: "Total Assigned",
      value: stats?.total || complaints.length,
      icon: <FaClipboardList className="text-2xl text-blue-600" />,
      color: "text-blue-600",
      bg: "bg-blue-50 border-blue-100",
    },
    {
      title: "Pending Action",
      value: stats?.pending || 0,
      icon: <FaClock className="text-2xl text-amber-500" />,
      color: "text-amber-600",
      bg: "bg-amber-50 border-amber-100",
    },
    {
      title: "Work In Progress",
      value: stats?.inProgress || 0,
      icon: <FaSpinner className="text-2xl text-indigo-500 animate-spin" />,
      color: "text-indigo-600",
      bg: "bg-indigo-50 border-indigo-100",
    },
    {
      title: "Successfully Resolved",
      value: stats?.resolved || 0,
      icon: <FaCheckCircle className="text-2xl text-emerald-600" />,
      color: "text-emerald-600",
      bg: "bg-emerald-50 border-emerald-100",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-8">
      {/* Welcome Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-800">
            Officer Field Portal
          </h1>
          <p className="text-slate-500 mt-1">
            Welcome back, {officer?.fullName || "Officer"} • {officer?.department || "Municipal Division"}
          </p>
        </div>

        <Link
          to="/officer/assigned"
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-5 py-2.5 rounded-xl flex items-center gap-2 transition shadow-md text-sm"
        >
          <span>View All Assigned</span>
          <FaArrowRight />
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statItems.map((item, idx) => (
          <div
            key={idx}
            className="bg-white rounded-2xl shadow-sm p-5 border border-slate-100 flex items-center justify-between"
          >
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                {item.title}
              </span>
              <p className={`text-3xl font-bold mt-1 ${item.color}`}>
                {item.value}
              </p>
            </div>
            <div className={`p-3 rounded-2xl ${item.bg}`}>{item.icon}</div>
          </div>
        ))}
      </div>

      {/* Work Grid */}
      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Today Tasks */}
          <TodayTasks />

          {/* Quick Table of Recent Assigned Complaints */}
          <div className="bg-white rounded-2xl shadow-sm p-6 border border-slate-100">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-slate-800">
                Priority Assigned Complaints
              </h3>
              <Link
                to="/officer/assigned"
                className="text-xs font-semibold text-blue-600 hover:underline"
              >
                View Full Queue ({complaints.length})
              </Link>
            </div>

            {complaints.length === 0 ? (
              <p className="text-slate-400 text-center py-8 text-sm">
                No active complaints assigned to your jurisdiction.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-slate-500 uppercase text-xs">
                    <tr>
                      <th className="p-3">ID</th>
                      <th className="p-3">Title</th>
                      <th className="p-3">Category</th>
                      <th className="p-3">Priority</th>
                      <th className="p-3">Status</th>
                      <th className="p-3">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {complaints.slice(0, 5).map((c) => (
                      <tr key={c._id} className="hover:bg-slate-50 transition">
                        <td className="p-3 font-bold text-slate-800">{c.complaintId}</td>
                        <td className="p-3 font-medium text-slate-700 max-w-xs truncate">
                          {c.title}
                        </td>
                        <td className="p-3 text-slate-500 text-xs">{c.category}</td>
                        <td className="p-3">
                          <span
                            className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                              c.priority === "High"
                                ? "bg-red-100 text-red-700"
                                : c.priority === "Medium"
                                ? "bg-amber-100 text-amber-700"
                                : "bg-emerald-100 text-emerald-700"
                            }`}
                          >
                            {c.priority}
                          </span>
                        </td>
                        <td className="p-3">
                          <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
                            {c.status}
                          </span>
                        </td>
                        <td className="p-3">
                          <Link
                            to={`/officer/complaint/${c.complaintId}`}
                            className="text-blue-600 hover:text-blue-800 text-xs font-semibold flex items-center gap-1"
                          >
                            <FaEye /> Inspect
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: AI Recommendations & Recent Activities */}
        <div className="space-y-6">
          <AIRecommendationCard />
          <RecentActivities />
        </div>
      </div>
    </div>
  );
};

export default OfficerDashboard;