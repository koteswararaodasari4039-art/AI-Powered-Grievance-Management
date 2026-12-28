import { FaCheckCircle, FaClock, FaSpinner, FaBoxOpen, FaRobot, FaUserTie, FaTools } from "react-icons/fa";

const ComplaintTimeline = ({ complaint }) => {
  if (!complaint) return null;

  const formatDate = (dateStr) => {
    if (!dateStr) return null;
    return new Date(dateStr).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getStepIndex = (status) => {
    switch (status) {
      case "Pending":
        return 1;
      case "Assigned":
        return 2;
      case "In Progress":
        return 3;
      case "Resolved":
        return 4;
      case "Rejected":
        return -1;
      default:
        return 0;
    }
  };

  const currentStep = getStepIndex(complaint.status);
  const isRejected = complaint.status === "Rejected";

  const steps = [
    {
      title: "Complaint Lodged",
      date: formatDate(complaint.createdAt) || "Submitted",
      icon: <FaBoxOpen />,
      description: `Reference ID: ${complaint.complaintId || ""}`,
    },
    {
      title: "AI Triaged & Categorized",
      date: formatDate(complaint.createdAt) || "Immediate",
      icon: <FaRobot />,
      description: complaint.aiPrediction
        ? `Categorized as '${complaint.aiPrediction.category || complaint.category}' with ${complaint.aiPrediction.priority || complaint.priority} Priority`
        : "Automated classification completed",
    },
    {
      title: "Assigned to Department",
      date: complaint.assignedOfficer
        ? `Officer: ${complaint.assignedOfficer?.fullName || "Officer"}`
        : "Awaiting Dispatch",
      icon: <FaUserTie />,
      description: complaint.department
        ? `Routed to ${complaint.department}`
        : "Assigned for administrative dispatch",
    },
    {
      title: "Field Action In Progress",
      date: complaint.status === "In Progress" || complaint.status === "Resolved" ? "Active Work" : "Pending",
      icon: <FaTools />,
      description: complaint.officerRemarks || "Ground team inspecting issue on site",
    },
    {
      title: isRejected ? "Complaint Rejected" : "Grievance Resolved",
      date: complaint.resolvedAt ? formatDate(complaint.resolvedAt) : "Resolution Pending",
      icon: <FaCheckCircle />,
      description: complaint.status === "Resolved"
        ? "Issue redressed and photo proof verified."
        : isRejected
        ? "Case closed after administrative review."
        : "Final verification pending.",
    },
  ];

  return (
    <div className="bg-white rounded-3xl shadow-md p-6 md:p-8 mt-6 border border-slate-200/80">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-4 mb-6 gap-2">
        <div>
          <h2 className="text-xl md:text-2xl font-black text-slate-900">
            Grievance Redressal Stepper
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time status progression tracking for complaint #{complaint.complaintId}
          </p>
        </div>

        <span className={`self-start sm:self-auto px-3 py-1.5 rounded-xl font-bold text-xs border ${
          complaint.status === "Resolved"
            ? "bg-emerald-100 border-emerald-300 text-emerald-800"
            : complaint.status === "Rejected"
            ? "bg-rose-100 border-rose-300 text-rose-800"
            : "bg-blue-100 border-blue-300 text-blue-800"
        }`}>
          ● Status: {complaint.status}
        </span>
      </div>

      {/* Horizontal Stepper Bar (Tablet & Desktop) */}
      {!isRejected && (
        <div className="hidden md:block relative my-8 px-6">
          {/* Background track line anchored at node centers */}
          <div className="absolute top-6 left-6 right-6 h-2 bg-slate-100 rounded-full z-0 border border-slate-200/60" />
          
          {/* Active filled line stopping EXACTLY at center of current step */}
          <div
            className="absolute top-6 left-6 h-2 bg-gradient-to-r from-blue-500 via-indigo-500 to-emerald-500 rounded-full transition-all duration-700 z-0"
            style={{
              width: `calc((100% - 48px) * ${Math.max(0, currentStep) / (steps.length - 1)})`,
            }}
          />

          <div className="relative z-10 flex items-center justify-between">
            {steps.map((item, index) => {
              const isDone = index < currentStep || (index === 4 && complaint.status === "Resolved");
              const isCurr = index === currentStep && complaint.status !== "Resolved";

              return (
                <div key={index} className="flex flex-col items-center max-w-[130px] text-center">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center text-lg font-bold shadow-md transition-all duration-300 ${
                      isDone
                        ? "bg-emerald-500 text-white ring-4 ring-emerald-100 scale-105"
                        : isCurr
                        ? "bg-blue-600 text-white ring-4 ring-blue-100 animate-pulse scale-110"
                        : "bg-white text-slate-300 border-2 border-slate-200"
                    }`}
                  >
                    {isDone ? <FaCheckCircle className="text-xl" /> : isCurr ? <FaSpinner className="animate-spin" /> : item.icon}
                  </div>

                  <h3 className={`mt-3 text-xs font-bold leading-snug ${isDone || isCurr ? "text-slate-900" : "text-slate-400"}`}>
                    {item.title}
                  </h3>
                  <span className="text-[10px] text-slate-400 mt-1 block">
                    {item.date}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Vertical Steps Detail List */}
      <div className="space-y-6 pt-4">
        {steps.map((item, index) => {
          const isDone = index < currentStep || (index === 4 && complaint.status === "Resolved");
          const isCurr = index === currentStep && complaint.status !== "Resolved";

          return (
            <div key={index} className="flex gap-4 items-start">
              <div className="flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm transition-all ${
                    isDone
                      ? "bg-emerald-500 text-white shadow-sm"
                      : isCurr
                      ? "bg-blue-600 text-white animate-pulse ring-4 ring-blue-100"
                      : "bg-slate-100 text-slate-400 border border-slate-200"
                  }`}
                >
                  {isDone ? <FaCheckCircle /> : isCurr ? <FaSpinner className="animate-spin" /> : <FaClock />}
                </div>

                {index !== steps.length - 1 && (
                  <div className={`w-0.5 h-12 mt-2 ${isDone ? "bg-emerald-400" : "bg-slate-200"}`} />
                )}
              </div>

              <div className="flex-1 pb-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h3 className={`font-bold text-sm ${isDone || isCurr ? "text-slate-900" : "text-slate-400"}`}>
                    {item.title}
                  </h3>
                  <span className="text-xs text-slate-500 font-mono font-medium">
                    {item.date}
                  </span>
                </div>
                <p className="text-slate-600 text-xs mt-1 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ComplaintTimeline;