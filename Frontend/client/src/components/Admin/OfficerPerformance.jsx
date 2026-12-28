import { FaUserShield, FaStar, FaCheckCircle, FaTasks } from "react-icons/fa";

const defaultOfficers = [
  {
    name: "Ramesh Sharma",
    department: "Public Works (PWD)",
    assigned: 18,
    resolved: 16,
    score: 4.8,
  },
  {
    name: "Ananya Iyer",
    department: "Water & Sewerage Board",
    assigned: 14,
    resolved: 13,
    score: 4.9,
  },
  {
    name: "Vikram Singh",
    department: "Electricity Board",
    assigned: 12,
    resolved: 10,
    score: 4.6,
  },
  {
    name: "Pooja Hegde",
    department: "Sanitation Division",
    assigned: 20,
    resolved: 18,
    score: 4.7,
  },
];

const OfficerPerformance = ({ officers = defaultOfficers }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-indigo-100 text-indigo-600 p-3 rounded-xl">
          <FaUserShield className="text-xl" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-800">
            Top Performing Officers
          </h2>
          <p className="text-xs text-slate-400">
            Field efficiency, workload handling, and citizen satisfaction
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {officers.map((officer, index) => {
          const rate = Math.round((officer.resolved / (officer.assigned || 1)) * 100);
          return (
            <div
              key={index}
              className="flex items-center justify-between p-3.5 rounded-xl border border-slate-100 hover:border-indigo-200 transition"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-100 font-bold text-slate-700 flex items-center justify-center text-sm">
                  {officer.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-800">
                    {officer.name}
                  </h4>
                  <p className="text-xs text-slate-500">
                    {officer.department}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-5 text-right">
                <div className="hidden sm:block">
                  <span className="text-xs text-slate-400 flex items-center justify-end gap-1">
                    <FaTasks className="text-blue-500" /> Workload
                  </span>
                  <p className="text-xs font-semibold text-slate-700 mt-0.5">
                    {officer.resolved}/{officer.assigned} ({rate}%)
                  </p>
                </div>

                <div>
                  <span className="text-xs text-slate-400 flex items-center justify-end gap-1">
                    <FaStar className="text-amber-400" /> Rating
                  </span>
                  <p className="text-sm font-bold text-slate-800 mt-0.5">
                    {officer.score} / 5.0
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OfficerPerformance;

