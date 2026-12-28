import { useEffect, useState } from "react";
import { getAnalytics } from "../../api/adminApi";
import DepartmentPerformance from "../../components/Admin/DepartmentPerformance";
import OfficerPerformance from "../../components/Admin/OfficerPerformance";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
} from "recharts";
import { FaChartPie, FaSpinner, FaFilter } from "react-icons/fa";

const COLORS = ["#3b82f6", "#ef4444", "#f59e0b", "#10b981", "#8b5cf6", "#06b6d4"];

const AdminAnalytics = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    try {
      const { data } = await getAnalytics();
      setAnalytics(data.analytics);
    } catch (err) {
      console.error("Analytics fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-xl font-semibold text-slate-600">
        <FaSpinner className="animate-spin text-3xl text-blue-600 mr-3" />
        Compiling Grievance Analytics...
      </div>
    );
  }

  const statusData = (analytics?.statusAnalytics || []).map((item) => ({
    name: item._id || "Unknown",
    value: item.count,
  }));

  const categoryData = (analytics?.categoryAnalytics || []).map((item) => ({
    name: item._id || "General",
    count: item.count,
  }));

  const priorityData = (analytics?.priorityAnalytics || []).map((item) => ({
    name: item._id || "Medium",
    count: item.count,
  }));

  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-800">
            Grievance Analytics & Trends
          </h1>
          <p className="text-slate-500 mt-1">
            Comprehensive breakdown of categories, status pipeline, priority distribution, and resolution velocity.
          </p>
        </div>
      </div>

      {/* Visual Analytics Row */}
      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        {/* Status Distribution Pie Chart */}
        <div className="bg-white rounded-2xl shadow-sm p-6 border border-slate-100">
          <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
            <FaChartPie className="text-blue-600" />
            Status Distribution
          </h2>
          {statusData.length === 0 ? (
            <p className="text-slate-400 text-center py-16 text-sm">No data available</p>
          ) : (
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie
                  data={statusData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {statusData.map((_, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Category Breakdown Bar Chart */}
        <div className="bg-white rounded-2xl shadow-sm p-6 border border-slate-100 lg:col-span-2">
          <h2 className="text-lg font-bold text-slate-800 mb-4">
            Complaints by Category
          </h2>
          {categoryData.length === 0 ? (
            <p className="text-slate-400 text-center py-16 text-sm">No data available</p>
          ) : (
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={categoryData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" fill="#4f46e5" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Priority Summary Cards */}
      <div className="bg-white rounded-2xl shadow-sm p-6 border border-slate-100 mb-8">
        <h2 className="text-lg font-bold text-slate-800 mb-4">
          Priority Level Breakdown
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {priorityData.map((item, idx) => (
            <div
              key={idx}
              className={`p-5 rounded-2xl border ${
                item.name === "High"
                  ? "bg-red-50/70 border-red-200"
                  : item.name === "Medium"
                  ? "bg-amber-50/70 border-amber-200"
                  : "bg-emerald-50/70 border-emerald-200"
              }`}
            >
              <span className="text-xs uppercase font-bold text-slate-500 tracking-wider">
                {item.name} Urgency
              </span>
              <p className="text-3xl font-bold text-slate-800 mt-2">
                {item.count}
              </p>
              <p className="text-xs text-slate-500 mt-1">Grievances logged</p>
            </div>
          ))}
        </div>
      </div>

      {/* Performance Split */}
      <div className="grid lg:grid-cols-2 gap-8">
        <DepartmentPerformance />
        <OfficerPerformance />
      </div>
    </div>
  );
};

export default AdminAnalytics;