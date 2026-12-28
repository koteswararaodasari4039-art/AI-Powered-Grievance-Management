import {
  FaClipboardCheck,
  FaExclamationTriangle,
  FaCalendarCheck,
  FaClock,
} from "react-icons/fa";

const tasks = [
  {
    title: "New Complaints Assigned",
    value: 5,
    icon: <FaClipboardCheck />,
    color: "text-blue-600 bg-blue-100",
  },
  {
    title: "Pending Inspection",
    value: 3,
    icon: <FaExclamationTriangle />,
    color: "text-yellow-600 bg-yellow-100",
  },
  {
    title: "Due Today",
    value: 2,
    icon: <FaCalendarCheck />,
    color: "text-red-600 bg-red-100",
  },
  {
    title: "Average Response Time",
    value: "4 hrs",
    icon: <FaClock />,
    color: "text-green-600 bg-green-100",
  },
];

const TodayTasks = () => {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6">

      <h2 className="text-2xl font-bold text-slate-800 mb-6">
        Today's Work
      </h2>

      <div className="space-y-5">

        {tasks.map((task, index) => (

          <div
            key={index}
            className="flex items-center justify-between border-b pb-4 last:border-none"
          >

            <div className="flex items-center gap-4">

              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${task.color}`}
              >
                {task.icon}
              </div>

              <div>

                <h3 className="font-semibold">
                  {task.title}
                </h3>

              </div>

            </div>

            <span className="text-xl font-bold text-slate-800">
              {task.value}
            </span>

          </div>

        ))}

      </div>

    </div>
  );
};

export default TodayTasks;