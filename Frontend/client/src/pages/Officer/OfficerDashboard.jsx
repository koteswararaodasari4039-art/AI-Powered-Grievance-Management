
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

    fetchDashboard();
  }, []);

  const statItems = [
    {
      title: "Total Assigned",
      value: stats?.total ?? complaints.length,
      icon: <FaClipboardList />,
      color: "text-blue-600",
      bg: "bg-blue-50 border-blue-100",
    },
    {
      title: "Pending Action",
      value: stats?.pending ?? 0,
      icon: <FaClock />,
      color: "text-amber-600",
      bg: "bg-amber-50 border-amber-100",
    },
    {
      title: "Work In Progress",
      value: stats?.inProgress ?? 0,
      icon: <FaSpinner className="animate-spin" />,
      color: "text-indigo-600",
      bg: "bg-indigo-50 border-indigo-100",
    },
    {
      title: "Successfully Resolved",
      value: stats?.resolved ?? 0,
      icon: <FaCheckCircle />,
      color: "text-emerald-600",
      bg: "bg-emerald-50 border-emerald-100",
    },
  ];

  if (loading) {
    return (
      <div className="flex min-h-[60vh] justify-center items-center text-base sm:text-xl font-semibold text-slate-600">
        <FaSpinner className="animate-spin text-3xl text-blue-600 mr-3 shrink-0" />
        <span>Loading Officer Workspace...</span>
      </div>
    );
  }

  return (
    <div className="w-full min-w-0">

      {/* Welcome Banner */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 mb-6 sm:mb-8">

        <div className="min-w-0">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-800">
            Officer Field Portal
          </h1>

          <p className="text-sm sm:text-base text-slate-500 mt-2 break-words">
            Welcome back, {officer?.fullName || "Officer"} •{" "}
            {officer?.department || "Municipal Division"}
          </p>
        </div>

        <Link
          to="/officer/assigned"
          className="w-full sm:w-fit justify-center bg-blue-600 hover:bg-blue-700 text-white font-medium px-5 py-3 rounded-xl flex items-center gap-2 transition shadow-md text-sm"
        >
          View All Assigned
          <FaArrowRight />
        </Link>

      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">

        {statItems.map((item) => (
          <div
            key={item.title}
            className="bg-white rounded-2xl shadow-sm p-4 sm:p-5 border border-slate-100 flex items-center justify-between gap-3 min-w-0"
          >
            <div className="min-w-0">
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-400">
                {item.title}
              </span>

              <p className={`text-2xl sm:text-3xl font-bold mt-2 ${item.color}`}>
                {item.value}
              </p>
            </div>

            <div className={`p-3 sm:p-4 rounded-2xl border shrink-0 ${item.bg} ${item.color}`}>
              <span className="text-xl sm:text-2xl">
                {item.icon}
              </span>
            </div>
          </div>
        ))}

      </div>

      {/* Main Work Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 sm:gap-6 mb-8">

        {/* Left Column */}
        <div className="xl:col-span-2 min-w-0 space-y-5 sm:space-y-6">

          <TodayTasks />

          {/* Recent Assigned Complaints */}
          <div className="bg-white rounded-2xl shadow-sm p-4 sm:p-6 border border-slate-100 min-w-0">

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">

              <h3 className="text-base sm:text-lg font-bold text-slate-800">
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

              <div className="overflow-x-auto w-full">

                <table className="w-full min-w-[650px] text-left text-sm">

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

                        <td className="p-3 font-bold text-slate-800">
                          {c.complaintId}
                        </td>

                        <td className="p-3 font-medium text-slate-700 max-w-xs truncate">
                          {c.title}
                        </td>

                        <td className="p-3 text-slate-500 text-xs">
                          {c.category}
                        </td>

                        <td className="p-3">
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-semibold ${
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
                          <span className="px-2 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
                            {c.status}
                          </span>
                        </td>

                        <td className="p-3">
                          <Link
                            to={`/officer/complaint/${c.complaintId}`}
                            className="text-blue-600 hover:text-blue-800 text-xs font-semibold flex items-center gap-1 whitespace-nowrap"
                          >
                            <FaEye />
                            Inspect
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

        {/* Right Column */}
        <div className="min-w-0 space-y-5 sm:space-y-6">
          <AIRecommendationCard />
          <RecentActivities />
        </div>

      </div>

    </div>
  );
};

export default OfficerDashboard;
