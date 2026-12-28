import { FaBuilding, FaCheckCircle, FaClock } from "react-icons/fa";

const defaultDepartments = [
  {
    name: "Public Works Department (PWD)",
    category: "Roads & Bridges",
    total: 38,
    resolved: 31,
    rate: 82,
    avgTime: "2.4 Days",
  },
  {
    name: "Water Supply & Sewerage Board",
    category: "Water & Drainage",
    total: 29,
    resolved: 24,
    rate: 83,
    avgTime: "1.8 Days",
  },
  {
    name: "Sanitation & Waste Division",
    category: "Solid Waste",
    total: 45,
    resolved: 41,
    rate: 91,
    avgTime: "1.2 Days",
  },
  {
    name: "Electricity Board",
    category: "Street Lights & Power",
    total: 22,
    resolved: 19,
    rate: 86,
    avgTime: "1.5 Days",
  },
  {
    name: "Public Health Department",
    category: "Sanitation & Health",
    total: 16,
    resolved: 13,
    rate: 81,
    avgTime: "2.1 Days",
  },
];

const DepartmentPerformance = ({ departments = defaultDepartments }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-blue-100 text-blue-600 p-3 rounded-xl">
          <FaBuilding className="text-xl" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-800">
            Department SLA Performance
          </h2>
          <p className="text-xs text-slate-400">
            Resolution rate and turnaround time by municipal division
          </p>
        </div>
      </div>

      <div className="space-y-5">
        {departments.map((dept, index) => (
          <div key={index} className="p-4 rounded-xl border border-slate-100 hover:border-blue-200 transition">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
              <div>
                <h3 className="font-semibold text-slate-800 text-sm">
                  {dept.name}
                </h3>
                <span className="text-xs text-slate-400">{dept.category}</span>
              </div>
              <div className="flex items-center gap-4 text-xs font-medium">
                <span className="text-slate-600 flex items-center gap-1">
                  <FaClock className="text-amber-500" /> Avg: {dept.avgTime}
                </span>
                <span className="text-emerald-600 font-bold flex items-center gap-1">
                  <FaCheckCircle /> {dept.rate}% Solved
                </span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
              <div
                className="bg-blue-600 h-full rounded-full transition-all duration-500"
                style={{ width: `${dept.rate}%` }}
              />
            </div>
            <div className="flex justify-between text-[11px] text-slate-400 mt-1">
              <span>{dept.resolved} Resolved</span>
              <span>{dept.total} Total Grievances</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DepartmentPerformance;

