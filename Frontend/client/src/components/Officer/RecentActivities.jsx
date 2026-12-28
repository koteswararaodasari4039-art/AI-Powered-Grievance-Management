import { FaHistory, FaCheckCircle, FaUserCheck, FaCamera, FaComment } from "react-icons/fa";

const defaultActivities = [
  {
    icon: <FaCheckCircle className="text-emerald-500" />,
    title: "Complaint Resolved",
    description: "CMP-491028 marked as Resolved with inspection report.",
    time: "2 hours ago",
  },
  {
    icon: <FaCamera className="text-blue-500" />,
    title: "Resolution Photos Uploaded",
    description: "Site remediation proof added for CMP-382910.",
    time: "4 hours ago",
  },
  {
    icon: <FaComment className="text-indigo-500" />,
    title: "Remark Logged",
    description: "Inspection scheduled for pipeline repair on Sector 4.",
    time: "Yesterday",
  },
  {
    icon: <FaUserCheck className="text-amber-500" />,
    title: "New Assignment Received",
    description: "Road hazard complaint assigned by Admin Dispatcher.",
    time: "2 days ago",
  },
];

const RecentActivities = ({ activities = defaultActivities }) => {
  const list = activities && activities.length > 0 ? activities : defaultActivities;

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 border border-slate-100">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-indigo-100 text-indigo-600 p-3 rounded-xl">
          <FaHistory className="text-xl" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-800">
            Recent Activity Feed
          </h2>
          <p className="text-xs text-slate-400">
            Logged officer actions and complaint lifecycle events
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {list.map((item, index) => (
          <div
            key={index}
            className="flex items-start gap-4 p-3 rounded-xl hover:bg-slate-50 transition border-b last:border-none border-slate-100"
          >
            <div className="p-2 rounded-lg bg-slate-100 shrink-0 text-sm mt-0.5">
              {item.icon}
            </div>

            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-semibold text-slate-800">
                  {item.title}
                </h4>
                <span className="text-xs text-slate-400 font-medium">
                  {item.time}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentActivities;

