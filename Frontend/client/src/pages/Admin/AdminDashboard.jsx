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
      icon: <FaClipboardList className="text-2xl text-blue-600" />,
      bg: "bg-blue-50 border-blue-200",
      textColor: "text-blue-600",
    },
    {
      title: "Pending Triage",
      value: stats.pending,
      icon: <FaClock className="text-2xl text-red-500" />,
      bg: "bg-red-50 border-red-200",
      textColor: "text-red-500",
    },
    {
      title: "Assigned to Field",
      value: stats.assigned,
      icon: <FaUserCheck className="text-2xl text-amber-500" />,
      bg: "bg-amber-50 border-amber-200",
      textColor: "text-amber-600",
    },
    {
      title: "In Progress",
      value: stats.inProgress,
      icon: <FaSpinner className="text-2xl text-indigo-500 animate-spin" />,
      bg: "bg-indigo-50 border-indigo-200",
      textColor: "text-indigo-600",
    },
    {
      title: "Successfully Resolved",
      value: stats.resolved,
      icon: <FaCheckCircle className="text-2xl text-emerald-600" />,
      bg: "bg-emerald-50 border-emerald-200",
      textColor: "text-emerald-600",
    },
    {
      title: "Citizens Registered",
      value: stats.totalCitizens,
      icon: <FaUsers className="text-2xl text-purple-600" />,
      bg: "bg-purple-50 border-purple-200",
      textColor: "text-purple-600",
    },
    {
      title: "Municipal Officers",
      value: stats.totalOfficers,
      icon: <FaUserShield className="text-2xl text-cyan-600" />,
      bg: "bg-cyan-50 border-cyan-200",
      textColor: "text-cyan-600",
    },
  ];

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-xl font-semibold text-slate-600">
        <FaSpinner className="animate-spin text-3xl text-blue-600 mr-3" />
        Loading Admin Dashboard...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-800">
            Administrative Control Center
          </h1>
          <p className="text-slate-500 mt-1">
            Grievance Redressal Portal • Real-time AI Triage & Municipal Performance
          </p>
        </div>

        <div className="flex gap-3">
          <Link
            to="/admin/complaints"
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-5 py-2.5 rounded-xl flex items-center gap-2 transition shadow-md text-sm"
          >
            <span>Manage Complaints</span>
            <FaArrowRight />
          </Link>
        </div>
      </div>

      {/* Gemini AI Overview Banner */}
      <AIOverview stats={stats} />

      {/* Key Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4 mb-8">
        {statCards.map((card, idx) => (
          <div
            key={idx}
            className="bg-white rounded-2xl shadow-sm p-4 border border-slate-100 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                {card.title}
              </span>
              <div className="p-2 rounded-xl bg-slate-50">{card.icon}</div>
            </div>
            <p className={`text-2xl md:text-3xl font-bold ${card.textColor}`}>
              {card.value}
            </p>
          </div>
        ))}
      </div>

      {/* Charts & Analytics */}
      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          <ComplaintChart stats={stats} />
        </div>
        <div>
          <OfficerPerformance />
        </div>
      </div>

      {/* Department SLA Performance */}
      <DepartmentPerformance />
    </div>
  );
};

export default AdminDashboard;