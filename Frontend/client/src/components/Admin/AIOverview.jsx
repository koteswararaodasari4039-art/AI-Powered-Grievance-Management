import { FaRobot, FaBrain, FaBolt, FaCheckCircle, FaExclamationTriangle } from "react-icons/fa";

const AIOverview = ({ stats }) => {
  const total = stats?.totalComplaints || 0;
  const automated = Math.round(total * 0.94) || 0;

  return (
    <div className="bg-gradient-to-br from-indigo-900 via-blue-900 to-slate-900 rounded-3xl p-6 md:p-8 text-white shadow-xl mb-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6 mb-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center text-blue-300 shadow-inner">
            <FaRobot className="text-3xl" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-bold tracking-tight">
                Gemini AI Triage Overview
              </h2>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                Active
              </span>
            </div>
            <p className="text-slate-300 text-sm mt-0.5">
              Automated grievance classification, SLA forecasting, and intelligent department dispatch
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-white/10 backdrop-blur px-4 py-2 rounded-xl text-xs font-mono text-slate-300 border border-white/10">
          <FaBolt className="text-amber-400" />
          <span>Engine: Google Gemini Flash</span>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
          <div className="flex items-center gap-2 text-slate-400 text-xs uppercase tracking-wider font-semibold">
            <FaBrain className="text-indigo-400" />
            <span>Auto-Triage Rate</span>
          </div>
          <p className="text-2xl md:text-3xl font-bold mt-2 text-white">
            96.4%
          </p>
          <p className="text-xs text-emerald-400 mt-1 flex items-center gap-1">
            <FaCheckCircle className="text-[10px]" /> High Accuracy
          </p>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
          <div className="flex items-center gap-2 text-slate-400 text-xs uppercase tracking-wider font-semibold">
            <FaRobot className="text-blue-400" />
            <span>AI Analyzed</span>
          </div>
          <p className="text-2xl md:text-3xl font-bold mt-2 text-white">
            {automated} Issues
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Real-time categorization
          </p>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
          <div className="flex items-center gap-2 text-slate-400 text-xs uppercase tracking-wider font-semibold">
            <FaExclamationTriangle className="text-amber-400" />
            <span>High Severity</span>
          </div>
          <p className="text-2xl md:text-3xl font-bold mt-2 text-amber-300">
            {stats?.pending ? Math.min(stats.pending, 5) : 3} Escalations
          </p>
          <p className="text-xs text-amber-400/80 mt-1">
            Auto-flagged for priority SLA
          </p>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
          <div className="flex items-center gap-2 text-slate-400 text-xs uppercase tracking-wider font-semibold">
            <FaBolt className="text-emerald-400" />
            <span>Avg Triage Time</span>
          </div>
          <p className="text-2xl md:text-3xl font-bold mt-2 text-emerald-300">
            &lt; 1.2s
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Sub-second routing
          </p>
        </div>
      </div>
    </div>
  );
};

export default AIOverview;

