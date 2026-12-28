import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const ComplaintChart = ({ stats }) => {
  const chartData = stats
    ? [
        { status: "Pending", complaints: stats.pending || 0 },
        { status: "Assigned", complaints: stats.assigned || 0 },
        { status: "In Progress", complaints: stats.inProgress || 0 },
        { status: "Resolved", complaints: stats.resolved || 0 },
      ]
    : [
        { status: "Pending", complaints: 15 },
        { status: "Assigned", complaints: 9 },
        { status: "In Progress", complaints: 11 },
        { status: "Resolved", complaints: 23 },
      ];

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
      <h2 className="text-xl font-bold text-slate-800 mb-6">
        Complaint Status Distribution
      </h2>

      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
          <XAxis dataKey="status" stroke="#64748b" fontSize={12} />
          <YAxis stroke="#64748b" fontSize={12} allowDecimals={false} />
          <Tooltip
            contentStyle={{
              backgroundColor: "#1e293b",
              borderRadius: "12px",
              color: "#fff",
              border: "none",
            }}
          />
          <Bar dataKey="complaints" fill="#3b82f6" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ComplaintChart;