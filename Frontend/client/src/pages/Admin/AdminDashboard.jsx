
import { useEffect, useState } from "react";
import { getDashboardStats } from "../../api/adminApi";
import AIOverview from "../../components/Admin/AIOverview";
import ComplaintChart from "../../components/Admin/ComplaintChart";
import DepartmentPerformance from "../../components/Admin/DepartmentPerformance";
import OfficerPerformance from "../../components/Admin/OfficerPerformance";
import { Link } from "react-router-dom";

import {
  FaClipboardList,
  FaClock,
  FaUserCheck,
  FaSpinner,
  FaCheckCircle,
  FaUsers,
  FaUserShield,
  FaArrowRight,
} from "react-icons/fa";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalComplaints: 0,
    pending: 0,
    assigned: 0,
    inProgress: 0,
    resolved: 0,
    totalCitizens: 0,
    totalOfficers: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const { data } = await getDashboardStats();

      if (data?.stats) {
        setStats(data.stats);
      }
    } catch (error) {
      console.error("Dashboard error:", error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: "Total Grievances",
      value: stats.totalComplaints,
      icon: <FaClipboardList className="text-xl sm:text-2xl text-blue-600" />,
      textColor: "text-blue-600",
    },
    {
      title: "Pending Triage",
      value: stats.pending,
      icon: <FaClock className="text-xl sm:text-2xl text-red-500" />,
      textColor: "text-red-500",
    },
    {
      title: "Assigned to Field",
      value: stats.assigned,
      icon: <FaUserCheck className="text-xl sm:text-2xl text-amber-500" />,
      textColor: "text-amber-600",
    },
    {
      title: "In Progress",
      value: stats.inProgress,
      icon: <FaSpinner className="text-xl sm:text-2xl text-indigo-500" />,
      textColor: "text-indigo-600",
    },
    {
      title: "Successfully Resolved",
      value: stats.resolved,
      icon: <FaCheckCircle className="text-xl sm:text-2xl text-emerald-600" />,
      textColor: "text-emerald-600",
    },
    {
      title: "Citizens Registered",
      value: stats.totalCitizens,
      icon: <FaUsers className="text-xl sm:text-2xl text-purple-600" />,
      textColor: "text-purple-600",
    },
    {
      title: "Municipal Officers",
      value: stats.totalOfficers,
      icon: <FaUserShield className="text-xl sm:text-2xl text-cyan-600" />,
      textColor: "text-cyan-600",
    },
  ];

  if (loading) {
    return (
      <div className="flex min-h-[60vh] justify-center items-center text-base sm:text-xl font-semibold text-slate-600 px-4">
        <FaSpinner className="animate-spin text-2xl sm:text-3xl text-blue-600 mr-3 shrink-0" />
        <span>Loading Admin Dashboard...</span>
      </div>
    );
  }

  return (
    <div className="w-full min-w-0 bg-slate-100 p-3 sm:p-5 lg:p-8">

      {/* Header */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 mb-6 sm:mb-8">

        <div className="min-w-0">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-800 leading-tight">
            Administrative Control Center
          </h1>

          <p className="text-xs sm:text-sm text-slate-500 mt-2 leading-relaxed">
            Grievance Redressal Portal • Real-time AI Triage & Municipal Performance
          </p>
        </div>

        <Link
          to="/admin/complaints"
          className="w-full sm:w-fit justify-center bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 sm:px-5 py-3 rounded-xl flex items-center gap-2 transition shadow-md text-sm shrink-0"
        >
          <span>Manage Complaints</span>
          <FaArrowRight />
        </Link>
      </div>

      {/* Gemini AI Overview */}
      <div className="w-full min-w-0 mb-6 sm:mb-8">
        <AIOverview stats={stats} />
      </div>

      {/* Key Metric Cards */}
      <div className="grid grid-cols-1 min-[380px]:grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-7 gap-3 sm:gap-4 mb-6 sm:mb-8">

        {statCards.map((card, idx) => (
          <div
            key={idx}
            className="min-w-0 bg-white rounded-xl sm:rounded-2xl shadow-sm p-3 sm:p-4 border border-slate-100 flex flex-col justify-between gap-3"
          >
            <div className="flex items-start justify-between gap-2">

              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wide text-slate-400 leading-relaxed">
                {card.title}
              </span>

              <div className="p-2 rounded-xl bg-slate-50 shrink-0">
                {card.icon}
              </div>
            </div>

            <p className={`text-2xl sm:text-3xl font-bold ${card.textColor}`}>
              {card.value}
            </p>
          </div>
        ))}
      </div>

      {/* Charts & Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">

        <div className="min-w-0 lg:col-span-2">
          <ComplaintChart stats={stats} />
        </div>

        <div className="min-w-0">
          <OfficerPerformance />
        </div>

      </div>

      {/* Department SLA Performance */}
      <div className="w-full min-w-0">
        <DepartmentPerformance />
      </div>

    </div>
  );
};

export default AdminDashboard;
