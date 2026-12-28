import { useEffect, useState } from "react";
import { getOfficerDashboard } from "../../api/officerApi";
import OfficerStats from "../../components/Officer/OfficerStats";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  AreaChart,
  Area,
} from "recharts";
import {
  FaFilePdf,
  FaFileExcel,
  FaRobot,
  FaChartBar,
  FaCheckCircle,
  FaSpinner,
} from "react-icons/fa";

const monthlyData = [
  { month: "Jul", resolved: 14, received: 18 },
  { month: "Aug", resolved: 19, received: 22 },
  { month: "Sep", resolved: 25, received: 28 },
  { month: "Oct", resolved: 22, received: 24 },
  { month: "Nov", resolved: 30, received: 32 },
  { month: "Dec", resolved: 28, received: 29 },
];

const Reports = () => {
  const [complaints, setComplaints] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const res = await getOfficerDashboard();
      setStats(res.data?.stats || null);
      setComplaints(res.data?.complaints || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleExportCSV = () => {
    if (complaints.length === 0) {
      alert("No complaints available to export.");
      return;
    }
    const headers = "ID,Category,Title,Priority,Status,ReportedDate\n";
    const rows = complaints
      .map(
        (c) =>
          `"${c.complaintId}","${c.category}","${c.title?.replace(/"/g, '""')}","${c.priority}","${c.status}","${new Date(c.createdAt).toLocaleDateString()}"`
      )
      .join("\n");
    const blob = new Blob([headers + rows], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `officer_report_${Date.now()}.csv`;
    a.click();
  };

  const handlePrintPDF = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-800">
            Performance Reports & Analytics
          </h1>
          <p className="text-slate-500 mt-1">
            Track SLA turnaround, resolution efficiency, and grievance categories.
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={handlePrintPDF}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition cursor-pointer shadow-sm"
          >
            <FaFilePdf />
            <span>Print / PDF</span>
          </button>

          <button
            onClick={handleExportCSV}
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition cursor-pointer shadow-sm"
          >
            <FaFileExcel />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Statistics Cards */}
      <OfficerStats />

      {/* Monthly Performance Chart */}
      <div className="bg-white rounded-2xl shadow-sm p-6 border border-slate-100 mt-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-100 text-blue-600">
              <FaChartBar className="text-xl" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-800">
                Monthly Grievance Velocity
              </h2>
              <p className="text-xs text-slate-400">
                Complaints Received vs Resolved over the last 6 months
              </p>
            </div>
          </div>
        </div>

        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={monthlyData}>
            <defs>
              <linearGradient id="colorResolved" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorReceived" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
            <YAxis stroke="#64748b" fontSize={12} />
            <Tooltip />
            <Area
              type="monotone"
              dataKey="received"
              stroke="#3b82f6"
              fillOpacity={1}
              fill="url(#colorReceived)"
              name="Received"
            />
            <Area
              type="monotone"
              dataKey="resolved"
              stroke="#10b981"
              fillOpacity={1}
              fill="url(#colorResolved)"
              name="Resolved"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Category + Priority Breakdown */}
      <div className="grid lg:grid-cols-2 gap-8 mt-8">
        <div className="bg-white rounded-2xl shadow-sm p-6 border border-slate-100">
          <h2 className="text-lg font-bold text-slate-800 mb-4">
            Complaint Categories Handled
          </h2>
          <div className="space-y-4 text-sm">
            <div className="flex justify-between items-center p-3 rounded-xl bg-slate-50">
              <span className="font-medium text-slate-700">Road & Pothole Damage</span>
              <span className="font-bold text-blue-600">18 cases</span>
            </div>
            <div className="flex justify-between items-center p-3 rounded-xl bg-slate-50">
              <span className="font-medium text-slate-700">Water Supply & Sewerage</span>
              <span className="font-bold text-blue-600">12 cases</span>
            </div>
            <div className="flex justify-between items-center p-3 rounded-xl bg-slate-50">
              <span className="font-medium text-slate-700">Sanitation & Garbage</span>
              <span className="font-bold text-blue-600">9 cases</span>
            </div>
            <div className="flex justify-between items-center p-3 rounded-xl bg-slate-50">
              <span className="font-medium text-slate-700">Street Lights & Electricity</span>
              <span className="font-bold text-blue-600">7 cases</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-6 border border-slate-100">
          <h2 className="text-lg font-bold text-slate-800 mb-4">
            Priority SLA Compliance
          </h2>
          <div className="space-y-4 text-sm">
            <div className="flex justify-between items-center p-3 rounded-xl bg-red-50/60 border border-red-100">
              <div>
                <span className="font-bold text-red-700 block">High Priority (24-48h SLA)</span>
                <span className="text-xs text-slate-500">100% on-time resolution</span>
              </div>
              <span className="font-bold text-red-600 text-base">8 Resolved</span>
            </div>

            <div className="flex justify-between items-center p-3 rounded-xl bg-amber-50/60 border border-amber-100">
              <div>
                <span className="font-bold text-amber-700 block">Medium Priority (3-5d SLA)</span>
                <span className="text-xs text-slate-500">92% on-time resolution</span>
              </div>
              <span className="font-bold text-amber-600 text-base">15 Resolved</span>
            </div>

            <div className="flex justify-between items-center p-3 rounded-xl bg-emerald-50/60 border border-emerald-100">
              <div>
                <span className="font-bold text-emerald-700 block">Low Priority (7-10d SLA)</span>
                <span className="text-xs text-slate-500">96% on-time resolution</span>
              </div>
              <span className="font-bold text-emerald-600 text-base">18 Resolved</span>
            </div>
          </div>
        </div>
      </div>

      {/* Gemini AI Insights Banner */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-6 mt-8 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2.5 rounded-xl bg-blue-600 text-white">
            <FaRobot className="text-xl" />
          </div>
          <h2 className="text-lg font-bold text-slate-800">
            Gemini Field Insights & Productivity Assessment
          </h2>
        </div>

        <ul className="space-y-2.5 text-slate-700 text-sm list-disc ml-5">
          <li>
            Your team resolved grievances <strong>18% faster</strong> than the departmental standard this month.
          </li>
          <li>
            Zero SLA breaches logged on high-priority hazards (safety & electrical).
          </li>
          <li>
            Recommended next action: Focus on 2 pending water leakage issues near Sector 7 to prevent escalation.
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Reports;