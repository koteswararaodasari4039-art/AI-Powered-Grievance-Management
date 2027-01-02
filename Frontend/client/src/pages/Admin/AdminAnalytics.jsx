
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

import { FaChartPie, FaSpinner } from "react-icons/fa";

const COLORS = [
  "#3b82f6",
  "#ef4444",
  "#f59e0b",
  "#10b981",
  "#8b5cf6",
  "#06b6d4",
];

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
      <div className="flex min-h-[60vh] justify-center items-center text-base sm:text-xl font-semibold text-slate-600 px-4">
        <FaSpinner className="animate-spin text-2xl sm:text-3xl text-blue-600 mr-3 shrink-0" />
        <span>Compiling Grievance Analytics...</span>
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
    <div className="w-full min-w-0 min-h-screen bg-slate-100 p-3 sm:p-5 lg:p-8">

      {/* Header */}
      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-800 leading-tight">
          Grievance Analytics & Trends
        </h1>

        <p className="text-xs sm:text-sm text-slate-500 mt-2 leading-relaxed max-w-3xl">
          Comprehensive breakdown of categories, status pipeline, priority
          distribution, and resolution velocity.
        </p>
      </div>

      {/* Visual Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">

        {/* Status Distribution */}
        <div className="min-w-0 bg-white rounded-xl sm:rounded-2xl shadow-sm p-3 sm:p-5 lg:p-6 border border-slate-100">

          <h2 className="text-base sm:text-lg font-bold text-slate-800 mb-3 sm:mb-4 flex items-center gap-2">
            <FaChartPie className="text-blue-600 shrink-0" />
            Status Distribution
          </h2>

          {statusData.length === 0 ? (
            <p className="text-slate-400 text-center py-16 text-sm">
              No data available
            </p>
          ) : (
            <div className="w-full min-w-0">
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={statusData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius="65%"
                    paddingAngle={2}
                  >
                    {statusData.map((_, index) => (
                      <Cell
                        key={index}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>

                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>

              {/* Custom legend */}
              <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 mt-2">
                {statusData.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 text-xs text-slate-600"
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{
                        backgroundColor: COLORS[index % COLORS.length],
                      }}
                    />
                    <span>{item.name}</span>
                    <span className="font-semibold">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Category Breakdown */}
        <div className="min-w-0 bg-white rounded-xl sm:rounded-2xl shadow-sm p-3 sm:p-5 lg:p-6 border border-slate-100 lg:col-span-2">

          <h2 className="text-base sm:text-lg font-bold text-slate-800 mb-3 sm:mb-4">
            Complaints by Category
          </h2>

          {categoryData.length === 0 ? (
            <p className="text-slate-400 text-center py-16 text-sm">
              No data available
            </p>
          ) : (
            <div className="w-full min-w-0">
              <ResponsiveContainer width="100%" height={280}>
                <BarChart
                  data={categoryData}
                  margin={{
                    top: 10,
                    right: 8,
                    left: -15,
                    bottom: 10,
                  }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#f1f5f9"
                  />

                  <XAxis
                    dataKey="name"
                    stroke="#64748b"
                    fontSize={10}
                    interval={0}
                    angle={categoryData.length > 4 ? -25 : 0}
                    textAnchor={categoryData.length > 4 ? "end" : "middle"}
                    height={categoryData.length > 4 ? 65 : 35}
                  />

                  <YAxis
                    stroke="#64748b"
                    fontSize={10}
                    allowDecimals={false}
                  />

                  <Tooltip />

                  <Bar
                    dataKey="count"
                    fill="#4f46e5"
                    radius={[6, 6, 0, 0]}
                    maxBarSize={55}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      {/* Priority Summary */}
      <div className="bg-white rounded-xl sm:rounded-2xl shadow-sm p-4 sm:p-5 lg:p-6 border border-slate-100 mb-6 sm:mb-8">

        <h2 className="text-base sm:text-lg font-bold text-slate-800 mb-4">
          Priority Level Breakdown
        </h2>

        {priorityData.length === 0 ? (
          <p className="text-slate-400 text-center py-8 text-sm">
            No priority data available
          </p>
        ) : (
          <div className="grid grid-cols-1 min-[380px]:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">

            {priorityData.map((item, idx) => (
              <div
                key={idx}
                className={`min-w-0 p-4 sm:p-5 rounded-xl sm:rounded-2xl border ${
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

                <p className="text-2xl sm:text-3xl font-bold text-slate-800 mt-2">
                  {item.count}
                </p>

                <p className="text-xs text-slate-500 mt-1">
                  Grievances logged
                </p>
              </div>
            ))}

          </div>
        )}
      </div>

      {/* Performance Split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">

        <div className="min-w-0">
          <DepartmentPerformance />
        </div>

        <div className="min-w-0">
          <OfficerPerformance />
        </div>

      </div>

    </div>
  );
};

export default AdminAnalytics;
