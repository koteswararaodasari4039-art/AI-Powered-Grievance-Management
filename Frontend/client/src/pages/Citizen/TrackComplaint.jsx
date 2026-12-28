import { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { trackComplaintById } from "../../api/complaintApi";
import {
  FaSearch,
  FaRobot,
  FaCheckCircle,
  FaClock,
  FaMapMarkerAlt,
  FaUserTie,
  FaExclamationTriangle,
  FaSpinner,
  FaCopy,
  FaCheck,
  FaSync,
  FaPrint,
  FaBoxOpen,
  FaTools,
  FaShieldAlt,
  FaChevronDown,
  FaChevronUp,
  FaExclamationCircle,
} from "react-icons/fa";

const TrackComplaint = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialId = searchParams.get("id") || "";

  const [complaintId, setComplaintId] = useState(initialId);
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);
  const [showHistory, setShowHistory] = useState(true);
  const [recentSearches, setRecentSearches] = useState([]);

  useEffect(() => {
    // Load recent searches from localStorage
    const saved = localStorage.getItem("recent_complaint_tracks");
    if (saved) {
      try {
        setRecentSearches(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse recent searches", e);
      }
    }
  }, []);

  useEffect(() => {
    if (initialId) {
      handleSearch(initialId);
    }
  }, [initialId]);

  const saveRecentSearch = (idToSave) => {
    if (!idToSave) return;
    const updated = [idToSave, ...recentSearches.filter((item) => item !== idToSave)].slice(0, 5);
    setRecentSearches(updated);
    localStorage.setItem("recent_complaint_tracks", JSON.stringify(updated));
  };

  const handleSearch = async (idToSearch) => {
    const query = (idToSearch || complaintId).trim();
    if (!query) {
      setError("Please enter a valid Complaint ID.");
      return;
    }

    setLoading(true);
    setError(null);
    setComplaint(null);

    try {
      const res = await trackComplaintById(query);
      if (res.data?.success && res.data?.complaint) {
        setComplaint(res.data.complaint);
        saveRecentSearch(res.data.complaint.complaintId || query);
        // Sync URL query string without reloading page
        setSearchParams({ id: res.data.complaint.complaintId || query });
      } else {
        setError("No complaint found with this ID. Please check the ID and try again.");
      }
    } catch (err) {
      console.error("Tracking Error:", err);
      setError(
        err.response?.data?.message ||
          "Unable to locate complaint. Please ensure the Complaint ID is correct (e.g., CMP-123456)."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCopyId = () => {
    if (!complaint?.complaintId) return;
    navigator.clipboard.writeText(complaint.complaintId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  // Status progression logic (0 to 4 steps)
  const getStepIndex = (status) => {
    switch (status) {
      case "Pending":
        return 1; // Registered & AI Triaged
      case "Assigned":
        return 2; // Assigned to Officer
      case "In Progress":
        return 3; // Field Inspection & Work
      case "Resolved":
        return 4; // Resolved & Closed
      case "Rejected":
        return -1; // Special rejected state
      default:
        return 0;
    }
  };

  const currentStepIndex = complaint ? getStepIndex(complaint.status) : 0;
  const isRejected = complaint?.status === "Rejected";

  // Calculate SLA Estimated Resolution Date
  const getEstimatedResolutionDate = (complaint) => {
    if (!complaint) return null;
    if (complaint.status === "Resolved") {
      return {
        label: "Resolved on",
        date: new Date(complaint.resolvedAt || complaint.updatedAt).toLocaleDateString("en-IN", {
          weekday: "long",
          day: "numeric",
          month: "short",
          year: "numeric",
        }),
        isComplete: true,
      };
    }
    if (complaint.status === "Rejected") {
      return {
        label: "Status",
        date: "Complaint Rejected / Closed",
        isRejected: true,
      };
    }

    const created = new Date(complaint.createdAt);
    let daysToAdd = 3;
    if (complaint.priority === "High" || complaint.isEmergency) daysToAdd = 1;
    else if (complaint.priority === "Medium") daysToAdd = 3;
    else daysToAdd = 5;

    const estDate = new Date(created.setDate(created.getDate() + daysToAdd));
    return {
      label: "Estimated Resolution Date:",
      date: estDate.toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
      isComplete: false,
    };
  };

  const estInfo = complaint ? getEstimatedResolutionDate(complaint) : null;

  // Stepper Milestones definition
  const milestones = complaint
    ? [
        {
          id: 0,
          title: "Complaint Lodged",
          subtitle: complaint.createdAt
            ? new Date(complaint.createdAt).toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "short",
                hour: "2-digit",
                minute: "2-digit",
              })
            : "Submitted",
          icon: <FaBoxOpen />,
          description: `Registered with reference code: ${complaint.complaintId}`,
        },
        {
          id: 1,
          title: "AI Triaged & Verified",
          subtitle: complaint.aiPrediction ? "Categorized & Scaled" : "Verified",
          icon: <FaRobot />,
          description: complaint.aiPrediction
            ? `AI assigned category '${complaint.aiPrediction.category || complaint.category}' with ${complaint.aiPrediction.priority || complaint.priority} Priority`
            : "Smart automated verification completed",
        },
        {
          id: 2,
          title: "Assigned to Department",
          subtitle: complaint.assignedOfficer?.fullName
            ? `Officer: ${complaint.assignedOfficer.fullName}`
            : "Dispatched",
          icon: <FaUserTie />,
          description: complaint.assignedOfficer
            ? `Assigned to Field Officer ${complaint.assignedOfficer.fullName} (${complaint.assignedOfficer.department || complaint.department || "Municipal Corp"})`
            : "Awaiting administrative officer dispatch",
        },
        {
          id: 3,
          title: "Field Action In Progress",
          subtitle: complaint.status === "In Progress" ? "Ground Inspection" : "Pending Action",
          icon: <FaTools />,
          description: complaint.officerRemarks
            ? `Officer Note: ${complaint.officerRemarks}`
            : "Field inspection and site remediation underway",
        },
        {
          id: 4,
          title: "Grievance Resolved",
          subtitle: complaint.resolvedAt
            ? new Date(complaint.resolvedAt).toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "short",
              })
            : "Final Redressal",
          icon: <FaCheckCircle />,
          description: "Resolution confirmed and evidence verified by department officials",
        },
      ]
    : [];

  // Synthesize Detailed Activity Timeline events
  const getActivityLogs = () => {
    if (!complaint) return [];
    const logs = [];

    // Step 1: Created
    logs.push({
      title: "Complaint Registered",
      time: new Date(complaint.createdAt).toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
      detail: `Citizen filed grievance under category: ${complaint.category}. Tracking ID generated: ${complaint.complaintId}.`,
      badge: "SYSTEM",
      active: true,
    });

    // Step 2: AI Triage
    if (complaint.aiPrediction) {
      logs.push({
        title: "Gemini AI Smart Triage Analysis Completed",
        time: new Date(complaint.createdAt).toLocaleString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }),
        detail: `Automated assessment: Priority set to [${complaint.priority}], Emergency Flag: ${complaint.isEmergency ? "YES 🚨" : "NO"}. Recommended Dept: ${complaint.department || "Municipal Services"}.`,
        badge: "AI ENGINE",
        active: true,
      });
    }

    // Step 3: Assignment
    if (complaint.assignedOfficer || currentStepIndex >= 2) {
      logs.push({
        title: complaint.assignedOfficer
          ? `Assigned to Officer ${complaint.assignedOfficer.fullName}`
          : "Dispatched to Regional Department Desk",
        time: complaint.updatedAt
          ? new Date(complaint.updatedAt).toLocaleString("en-IN", {
              day: "2-digit",
              month: "short",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })
          : "In Progress",
        detail: complaint.assignedOfficer
          ? `Officer Contact/Dept: ${complaint.assignedOfficer.department || complaint.department || "Municipal Services"}`
          : "Work order created for field investigation",
        badge: "DISPATCH",
        active: currentStepIndex >= 2,
      });
    }

    // Step 4: Ground inspection / In progress remarks
    if (complaint.officerRemarks || currentStepIndex >= 3) {
      logs.push({
        title: "Field Inspection & Remediation",
        time: complaint.updatedAt
          ? new Date(complaint.updatedAt).toLocaleString("en-IN", {
              day: "2-digit",
              month: "short",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })
          : "Active",
        detail: complaint.officerRemarks
          ? `Field Remarks: "${complaint.officerRemarks}"`
          : "Field team is currently resolving the reported issue on site.",
        badge: "FIELD ACTION",
        active: currentStepIndex >= 3,
      });
    }

    // Step 5: Resolution or Rejection
    if (complaint.status === "Resolved") {
      logs.push({
        title: "Grievance Redressed & Case Closed",
        time: new Date(complaint.resolvedAt || complaint.updatedAt).toLocaleString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }),
        detail: "Complaint successfully resolved with photo verification proof uploaded.",
        badge: "RESOLVED",
        active: true,
      });
    } else if (complaint.status === "Rejected") {
      logs.push({
        title: "Complaint Rejected",
        time: new Date(complaint.updatedAt).toLocaleString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }),
        detail: complaint.officerRemarks
          ? `Rejection Reason: ${complaint.officerRemarks}`
          : "Complaint closed after administrative review.",
        badge: "REJECTED",
        active: true,
      });
    }

    return logs.reverse(); // Show latest at top
  };

  const statusBadges = {
    Pending: { bg: "bg-amber-100 border-amber-300 text-amber-900", dot: "bg-amber-500", text: "Pending Triage" },
    Assigned: { bg: "bg-blue-100 border-blue-300 text-blue-900", dot: "bg-blue-500", text: "Assigned to Officer" },
    "In Progress": { bg: "bg-indigo-100 border-indigo-300 text-indigo-900", dot: "bg-indigo-600 animate-pulse", text: "Out for Ground Action" },
    Resolved: { bg: "bg-emerald-100 border-emerald-300 text-emerald-900", dot: "bg-emerald-600", text: "Resolved & Closed" },
    Rejected: { bg: "bg-rose-100 border-rose-300 text-rose-900", dot: "bg-rose-600", text: "Rejected" },
  };

  return (
    <div className="min-h-screen bg-slate-50/50 py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-5xl mx-auto space-y-6">
        
        {/* Search Header */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-blue-950 text-white rounded-3xl p-6 md:p-8 shadow-xl border border-slate-700/50 relative overflow-hidden">
          <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/20 text-blue-300 border border-blue-400/30 uppercase tracking-wider mb-2">
                  <FaShieldAlt className="text-blue-400" /> Real-Time Grievance Tracker
                </span>
                <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight">
                  Track Your Grievance Status
                </h1>
                <p className="text-slate-300 text-sm mt-1 max-w-xl">
                  Enter your Complaint Tracking ID below to inspect live step-by-step progress, officer updates, and AI triage assessments.
                </p>
              </div>

              {complaint && (
                <button
                  onClick={() => handleSearch(complaint.complaintId)}
                  disabled={loading}
                  className="self-start md:self-auto flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-semibold backdrop-blur-md transition cursor-pointer"
                >
                  <FaSync className={loading ? "animate-spin text-blue-400" : "text-blue-400"} />
                  <span>Refresh Status</span>
                </button>
              )}
            </div>

            {/* Search Input Box */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSearch();
              }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <div className="relative flex-1">
                <FaSearch className="absolute left-4 top-4 text-slate-400 text-base" />
                <input
                  type="text"
                  placeholder="Enter Complaint ID (e.g., CMP-123456)..."
                  value={complaintId}
                  onChange={(e) => setComplaintId(e.target.value)}
                  className="w-full pl-11 pr-4 py-3.5 bg-slate-900/80 border border-slate-700 focus:border-blue-500 rounded-xl outline-none text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500/40 text-sm transition"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 text-white font-bold px-8 py-3.5 rounded-xl flex items-center justify-center gap-2 transition cursor-pointer shadow-lg shadow-blue-600/30 text-sm shrink-0"
              >
                {loading ? (
                  <>
                    <FaSpinner className="animate-spin text-base" />
                    <span>Locating...</span>
                  </>
                ) : (
                  <>
                    <FaSearch className="text-sm" />
                    <span>Track Complaint</span>
                  </>
                )}
              </button>
            </form>

            {/* Quick Demo Search Pills */}
            {recentSearches.length > 0 && !complaint && (
              <div className="mt-4 flex items-center gap-2 flex-wrap text-xs text-slate-400">
                <span className="font-semibold text-slate-300">Recent Searches:</span>
                {recentSearches.map((idItem) => (
                  <button
                    key={idItem}
                    onClick={() => {
                      setComplaintId(idItem);
                      handleSearch(idItem);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-blue-300 border border-slate-700 transition cursor-pointer"
                  >
                    {idItem}
                  </button>
                ))}
              </div>
            )}

            {error && (
              <div className="mt-4 p-4 rounded-xl bg-rose-950/80 border border-rose-800/80 text-rose-200 text-xs sm:text-sm flex items-start gap-3">
                <FaExclamationTriangle className="text-rose-400 shrink-0 mt-0.5 text-base" />
                <div>
                  <span className="font-semibold block">Tracking Notice:</span>
                  {error}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* TRACKING BOARD */}
        {complaint && (
          <div className="space-y-6">
            
            {/* Top Delivery/Status Banner */}
            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-md border border-slate-200/80 relative overflow-hidden">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-slate-100 pb-6">
                <div>
                  {/* Estimated Resolution Header */}
                  {estInfo && (
                    <div className="mb-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                        {estInfo.label}
                      </span>
                      <h2 className={`text-2xl sm:text-3xl font-black ${
                        estInfo.isComplete
                          ? "text-emerald-600"
                          : estInfo.isRejected
                          ? "text-rose-600"
                          : "text-slate-900"
                      }`}>
                        {estInfo.date}
                      </h2>
                    </div>
                  )}

                  <div className="flex items-center gap-3 flex-wrap mt-3">
                    {/* Complaint ID Badge with Copy */}
                    <div className="flex items-center bg-slate-100 border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-mono font-bold text-slate-800">
                      <span>{complaint.complaintId}</span>
                      <button
                        onClick={handleCopyId}
                        title="Copy Complaint ID"
                        className="ml-2 text-slate-500 hover:text-blue-600 transition cursor-pointer"
                      >
                        {copied ? <FaCheck className="text-emerald-600" /> : <FaCopy />}
                      </button>
                      {copied && <span className="ml-1 text-[10px] text-emerald-600 font-semibold">Copied!</span>}
                    </div>

                    {/* Status Pill */}
                    {statusBadges[complaint.status] && (
                      <span className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-bold ${statusBadges[complaint.status].bg}`}>
                        <span className={`w-2 h-2 rounded-full ${statusBadges[complaint.status].dot}`} />
                        {statusBadges[complaint.status].text}
                      </span>
                    )}

                    {/* Priority Badge */}
                    <span className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                      complaint.priority === "High" || complaint.isEmergency
                        ? "bg-red-100 text-red-800 border border-red-200"
                        : complaint.priority === "Medium"
                        ? "bg-amber-100 text-amber-800 border border-amber-200"
                        : "bg-emerald-100 text-emerald-800 border border-emerald-200"
                    }`}>
                      {complaint.isEmergency ? "🚨 Emergency High" : `${complaint.priority} Priority`}
                    </span>
                  </div>
                </div>

                {/* Quick Print & Share Actions */}
                <div className="flex items-center gap-3 self-start lg:self-auto">
                  <button
                    onClick={() => window.print()}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold transition cursor-pointer"
                  >
                    <FaPrint className="text-slate-400" />
                    <span>Print Slip</span>
                  </button>
                  
                  <Link
                    to={`/complaint/${complaint._id}`}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition cursor-pointer shadow-md shadow-blue-500/20"
                  >
                    <span>Full Case Details</span>
                  </Link>
                </div>
              </div>

              {/* STEPPER PROGRESS BAR */}
              {!isRejected ? (
                <div className="pt-8 pb-4">
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Progress Stepper Tracker
                    </h3>
                    <span className="text-xs font-extrabold text-blue-600">
                      Step {Math.min(currentStepIndex + 1, 5)} of 5 Completed
                    </span>
                  </div>

                  {/* Horizontal Stepper (Desktop & Tablet) */}
                  <div className="hidden sm:block relative my-6 px-6">
                    {/* Background track line anchored at center of first (left-6) and last (right-6) nodes */}
                    <div className="absolute top-6 left-6 right-6 h-2 bg-slate-100 rounded-full z-0 border border-slate-200/60" />
                    
                    {/* Active filled line stopping EXACTLY at center of arrived stage */}
                    <div
                      className="absolute top-6 left-6 h-2 bg-gradient-to-r from-blue-500 via-indigo-500 to-emerald-500 rounded-full transition-all duration-700 z-0"
                      style={{
                        width: `calc((100% - 48px) * ${Math.max(0, currentStepIndex) / (milestones.length - 1)})`,
                      }}
                    />

                    {/* Stepper Dots */}
                    <div className="relative z-10 flex items-center justify-between">
                      {milestones.map((m) => {
                        const isDone = m.id < currentStepIndex || (m.id === 4 && complaint.status === "Resolved");
                        const isCurr = m.id === currentStepIndex && complaint.status !== "Resolved";

                        return (
                          <div key={m.id} className="flex flex-col items-center group max-w-[120px]">
                            {/* Icon Node */}
                            <div
                              className={`w-12 h-12 rounded-2xl flex items-center justify-center text-lg font-bold shadow-md transition-all duration-300 ${
                                isDone
                                  ? "bg-emerald-500 text-white ring-4 ring-emerald-100 scale-105"
                                  : isCurr
                                  ? "bg-blue-600 text-white ring-4 ring-blue-100 animate-pulse scale-110"
                                  : "bg-white text-slate-300 border-2 border-slate-200"
                              }`}
                            >
                              {isDone ? <FaCheckCircle className="text-xl" /> : m.icon}
                            </div>

                            {/* Label */}
                            <div className="mt-3 text-center">
                              <p
                                className={`text-xs font-bold leading-tight ${
                                  isDone || isCurr ? "text-slate-900" : "text-slate-400"
                                }`}
                              >
                                {m.title}
                              </p>
                              <p className="text-[10px] text-slate-400 mt-1 font-medium">
                                {m.subtitle}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Vertical Stepper (Mobile) */}
                  <div className="block sm:hidden space-y-4 pt-4">
                    {milestones.map((m) => {
                      const isDone = m.id < currentStepIndex || (m.id === 4 && complaint.status === "Resolved");
                      const isCurr = m.id === currentStepIndex && complaint.status !== "Resolved";

                      return (
                        <div key={m.id} className="flex gap-4 items-start">
                          <div
                            className={`w-10 h-10 rounded-xl flex items-center justify-center text-base shrink-0 transition ${
                              isDone
                                ? "bg-emerald-500 text-white"
                                : isCurr
                                ? "bg-blue-600 text-white animate-pulse ring-4 ring-blue-100"
                                : "bg-slate-100 text-slate-400 border"
                            }`}
                          >
                            {isDone ? <FaCheckCircle /> : m.icon}
                          </div>
                          <div>
                            <h4 className={`text-sm font-bold ${isDone || isCurr ? "text-slate-900" : "text-slate-400"}`}>
                              {m.title}
                            </h4>
                            <p className="text-xs text-slate-500">{m.description}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                /* Rejected Banner */
                <div className="mt-6 p-4 bg-rose-50 border border-rose-200 rounded-2xl flex items-start gap-3">
                  <FaExclamationCircle className="text-rose-600 text-xl shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-rose-900 text-sm">Complaint Status: Rejected</h4>
                    <p className="text-rose-700 text-xs mt-1">
                      {complaint.officerRemarks || "This grievance could not be processed after review. Please refer to officer remarks below or submit a fresh request."}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* DETAILED ACTIVITY TIMELINE LOGS */}
            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-md border border-slate-200/80">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                    <FaClock className="text-lg" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      Tracking Activity Log
                    </h3>
                    <p className="text-xs text-slate-500">
                      Chronological history of status updates and department actions
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setShowHistory(!showHistory)}
                  className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1 cursor-pointer"
                >
                  {showHistory ? (
                    <>
                      <span>Hide Updates</span> <FaChevronUp />
                    </>
                  ) : (
                    <>
                      <span>Show All Updates</span> <FaChevronDown />
                    </>
                  )}
                </button>
              </div>

              {showHistory && (
                <div className="relative pl-6 sm:pl-8 space-y-6 before:absolute before:left-3 sm:before:left-4 before:top-3 before:bottom-3 before:w-0.5 before:bg-slate-200">
                  {getActivityLogs().map((log, idx) => (
                    <div key={idx} className="relative flex flex-col sm:flex-row sm:items-start justify-between gap-2 group">
                      {/* Node Bullet */}
                      <div className={`absolute -left-6 sm:-left-8 top-1 w-4 h-4 rounded-full border-2 border-white shadow-sm ${
                        idx === 0 ? "bg-blue-600 ring-4 ring-blue-100" : "bg-emerald-500"
                      }`} />

                      <div className="space-y-1 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="font-bold text-slate-800 text-sm">
                            {log.title}
                          </h4>
                          <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px] font-mono font-semibold">
                            {log.badge}
                          </span>
                        </div>
                        <p className="text-slate-600 text-xs leading-relaxed">
                          {log.detail}
                        </p>
                      </div>

                      <span className="text-xs font-medium text-slate-400 shrink-0 sm:text-right font-mono">
                        {log.time}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* DETAILS CARDS GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Card 1: Assigned Field Officer & Department Card */}
              <div className="bg-white rounded-3xl p-6 shadow-md border border-slate-200/80 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                      <FaUserTie className="text-lg" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900">
                        Dispatch & Officer Information
                      </h3>
                      <p className="text-xs text-slate-500">
                        Assigned team responsible for site resolution
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-100 text-xs">
                    <div className="flex justify-between border-b border-slate-200/60 pb-2">
                      <span className="text-slate-500 font-medium">Assigned Officer:</span>
                      <span className="font-bold text-slate-800">
                        {complaint.assignedOfficer?.fullName || "Awaiting Officer Allocation"}
                      </span>
                    </div>

                    <div className="flex justify-between border-b border-slate-200/60 pb-2">
                      <span className="text-slate-500 font-medium">Department:</span>
                      <span className="font-semibold text-slate-800">
                        {complaint.department || complaint.assignedOfficer?.department || "Municipal Corporation"}
                      </span>
                    </div>

                    {complaint.assignedOfficer?.phone && (
                      <div className="flex justify-between border-b border-slate-200/60 pb-2">
                        <span className="text-slate-500 font-medium">Officer Contact:</span>
                        <span className="font-semibold text-blue-600">
                          {complaint.assignedOfficer.phone}
                        </span>
                      </div>
                    )}

                    <div className="pt-1">
                      <span className="text-slate-500 font-medium block mb-1">Latest Officer Remarks:</span>
                      <p className="text-slate-700 italic bg-white p-2.5 rounded-xl border border-slate-200">
                        "{complaint.officerRemarks || "No custom remarks posted yet. Ground inspection team is deployed."}"
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 2: Gemini AI Smart Audit Insight */}
              <div className="bg-gradient-to-br from-blue-50/60 via-indigo-50/40 to-slate-50 rounded-3xl p-6 shadow-md border border-blue-200/60 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-md shadow-blue-500/30">
                      <FaRobot className="text-xl" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900">
                        Gemini AI Triage Assessment
                      </h3>
                      <p className="text-xs text-slate-500">
                        Automated AI classification & priority engine
                      </p>
                    </div>
                  </div>

                  {complaint.aiPrediction ? (
                    <div className="space-y-3 text-xs">
                      <div className="grid grid-cols-3 gap-2">
                        <div className="bg-white p-3 rounded-xl border border-blue-100 shadow-sm text-center">
                          <span className="text-[10px] text-slate-400 font-bold uppercase block">Category</span>
                          <span className="font-extrabold text-slate-800 block mt-1 truncate">
                            {complaint.aiPrediction.category || complaint.category}
                          </span>
                        </div>
                        <div className="bg-white p-3 rounded-xl border border-blue-100 shadow-sm text-center">
                          <span className="text-[10px] text-slate-400 font-bold uppercase block">Priority</span>
                          <span className="font-extrabold text-blue-600 block mt-1">
                            {complaint.aiPrediction.priority || complaint.priority}
                          </span>
                        </div>
                        <div className="bg-white p-3 rounded-xl border border-blue-100 shadow-sm text-center">
                          <span className="text-[10px] text-slate-400 font-bold uppercase block">Confidence</span>
                          <span className="font-extrabold text-emerald-600 block mt-1">
                            {complaint.aiPrediction.confidence ? `${complaint.aiPrediction.confidence}%` : "92%"}
                          </span>
                        </div>
                      </div>

                      {complaint.aiPrediction.summary && (
                        <div className="bg-white/80 p-3 rounded-xl border border-blue-100">
                          <span className="font-bold text-slate-700 block mb-1">AI Assessment Summary:</span>
                          <p className="text-slate-600 leading-relaxed">
                            {complaint.aiPrediction.summary}
                          </p>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="p-4 bg-white/70 rounded-2xl text-xs text-slate-500 text-center">
                      AI Triage metadata processed during initial filing.
                    </div>
                  )}
                </div>
              </div>

            </div>

            {/* Card 3: Complaint Location & Media Summary */}
            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-md border border-slate-200/80">
              <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
                <FaMapMarkerAlt className="text-red-500" />
                Grievance Description & Reported Location
              </h3>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-3">
                <h4 className="font-bold text-slate-800 text-sm">{complaint.title}</h4>
                <p className="text-slate-600 text-xs leading-relaxed whitespace-pre-wrap">
                  {complaint.description}
                </p>

                {complaint.location?.address && (
                  <div className="flex items-center gap-2 text-slate-600 text-xs bg-white p-3 rounded-xl border border-slate-200">
                    <FaMapMarkerAlt className="text-red-500 shrink-0" />
                    <span className="font-medium">{complaint.location.address}</span>
                  </div>
                )}
              </div>

              {/* Submitted Images Gallery */}
              {complaint.images && complaint.images.length > 0 && (
                <div className="mt-4">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-2">
                    Submitted Media Attachments:
                  </span>
                  <div className="flex items-center gap-3 overflow-x-auto pb-2">
                    {complaint.images.map((img, i) => (
                      <img
                        key={i}
                        src={img.startsWith("http") ? img : `http://localhost:5000/${img}`}
                        alt="Submitted evidence"
                        className="h-24 w-32 object-cover rounded-xl border border-slate-200 shrink-0 hover:opacity-90 transition"
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Resolution Images Gallery */}
              {complaint.resolutionImages && complaint.resolutionImages.length > 0 && (
                <div className="mt-6 border-t border-slate-100 pt-4">
                  <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider block mb-2">
                    Resolution Evidence (Uploaded by Field Officer):
                  </span>
                  <div className="flex items-center gap-3 overflow-x-auto pb-2">
                    {complaint.resolutionImages.map((img, i) => (
                      <img
                        key={i}
                        src={img.startsWith("http") ? img : `http://localhost:5000/${img}`}
                        alt="Resolution proof"
                        className="h-28 w-36 object-cover rounded-xl border-2 border-emerald-300 shrink-0 hover:scale-105 transition"
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

          </div>
        )}
      </div>
    </div>
  );
};

export default TrackComplaint;
