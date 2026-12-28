import {
  FaClipboardCheck,
  FaSearch,
  FaUserCheck,
  FaTools,
  FaCheckCircle,
} from "react-icons/fa";

const ComplaintTimeline = ({ complaints }) => {
  if (!complaints || complaints.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-2xl font-bold mb-6">
          📍 Complaint Progress
        </h2>

        <p className="text-gray-500">
          No complaint submitted yet.
        </p>
      </div>
    );
  }

  // Latest complaint
  const complaint = complaints[0];

  const status = complaint.status;

  const submittedDate = new Date(
    complaint.createdAt
  ).toLocaleDateString("en-IN");

  const steps = [
    {
      title: "Complaint Submitted",
      date: submittedDate,
      completed: true,
      icon: <FaClipboardCheck />,
    },
    {
      title: "Verified",
      date:
        status === "Pending"
          ? "Waiting"
          : submittedDate,
      completed: status !== "Pending",
      icon: <FaSearch />,
    },
    {
      title: "Assigned to Department",
      date:
        complaint.department
          ? complaint.department
          : "Not Assigned",
      completed: complaint.department !== "",
      icon: <FaUserCheck />,
    },
    {
      title: "Work In Progress",
      date:
        status === "In Progress"
          ? "Current"
          : "",
      completed: status === "Resolved",
      current: status === "In Progress",
      icon: <FaTools />,
    },
    {
      title: "Resolved",
      date:
        status === "Resolved"
          ? "Completed"
          : "Pending",
      completed: status === "Resolved",
      icon: <FaCheckCircle />,
    },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">

      <h2 className="text-2xl font-bold mb-8">
        📍 Complaint Progress
      </h2>

      <div className="space-y-6">

        {steps.map((step, index) => (

          <div
            key={index}
            className="flex gap-5"
          >

            <div
              className={`w-12 h-12 rounded-full flex items-center justify-center text-white
              ${
                step.completed
                  ? "bg-green-500"
                  : step.current
                  ? "bg-yellow-500"
                  : "bg-gray-300"
              }`}
            >
              {step.icon}
            </div>

            <div>

              <h3 className="font-semibold text-lg">
                {step.title}
              </h3>

              <p className="text-gray-500">
                {step.date}
              </p>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
};

export default ComplaintTimeline;