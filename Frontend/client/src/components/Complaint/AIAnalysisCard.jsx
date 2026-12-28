import { useState } from "react";
import { FaRobot, FaSpinner, FaCheckCircle, FaExclamationTriangle, FaBuilding, FaTag } from "react-icons/fa";
import { analyzeComplaintAI } from "../../api/aiApi";

const AIAnalysisCard = ({ complaintData, setComplaintData }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const analysis = complaintData?.aiPrediction;

  const handleAnalyze = async () => {
    if (!complaintData.title && !complaintData.description) {
      setError("Please ensure you entered a title or description in Step 1 first.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await analyzeComplaintAI({
        title: complaintData.title,
        description: complaintData.description,
        category: complaintData.category,
        address: complaintData.address,
        latitude: complaintData.latitude,
        longitude: complaintData.longitude,
      });

      const result = res.data?.analysis;
      if (result) {
        setComplaintData((prev) => ({
          ...prev,
          aiPrediction: result,
          category: result.category || prev.category,
          priority: result.priority || "Medium",
          isEmergency: Boolean(result.isEmergency),
          emergencyReason: result.urgencyReason || "",
          department: result.department || "",
        }));
      }
    } catch (err) {
      console.error("AI Analysis Failed:", err);
      setError(
        err.response?.data?.message ||
        "Could not complete AI analysis. You can proceed with manual categorization."
      );
    } finally {
      setLoading(false);
    }
  };

  const priorityBadgeColor = {
    High: "bg-red-100 text-red-700 border-red-200",
    Medium: "bg-amber-100 text-amber-700 border-amber-200",
    Low: "bg-emerald-100 text-emerald-700 border-emerald-200",
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-800">
        AI Complaint Triage & Analysis
      </h2>

      <p className="text-gray-500 mt-2 mb-6">
        Our Gemini AI examines your complaint details to recommend the responsible municipal department, prioritize urgency, and assess resolution timelines.
      </p>

      <div className="bg-gradient-to-r from-blue-50 via-indigo-50 to-blue-100 rounded-3xl p-6 md:p-8 border border-blue-200 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-md">
              <FaRobot className="text-3xl" />
            </div>

            <div>
              <h3 className="text-2xl font-bold text-slate-800">
                Gemini AI Triage
              </h3>
              <p className="text-slate-600 text-sm">
                {analysis
                  ? "Analysis completed successfully. Review suggestions below."
                  : "Ready to inspect title, description, and location."}
              </p>
            </div>
          </div>

          <button
            onClick={handleAnalyze}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-xl flex items-center justify-center gap-2 transition cursor-pointer shadow-md disabled:bg-blue-400"
          >
            {loading ? (
              <>
                <FaSpinner className="animate-spin" />
                <span>Analyzing with Gemini...</span>
              </>
            ) : (
              <>
                <FaRobot />
                <span>{analysis ? "Re-Analyze with AI" : "Analyze Complaint"}</span>
              </>
            )}
          </button>
        </div>

        {error && (
          <div className="mt-4 p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-sm flex items-center gap-2">
            <FaExclamationTriangle />
            <span>{error}</span>
          </div>
        )}

        {analysis?.isEmergency && (
          <div className="mt-5 p-5 rounded-2xl bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-lg flex items-start gap-4 animate-pulse">
            <span className="text-3xl">🚨</span>
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-white/20 text-white px-2.5 py-0.5 rounded-full text-xs font-black uppercase tracking-wider">
                  Critical Emergency Hazard
                </span>
                <span className="text-xs bg-black/20 px-2 py-0.5 rounded-full font-bold">
                  Top Priority Dispatch
                </span>
              </div>
              <h4 className="font-bold text-lg mt-1">Automatic Top-of-Queue Escalation</h4>
              <p className="text-red-100 text-sm mt-1 leading-relaxed">
                {analysis.urgencyReason || "This issue involves severe life or public safety hazards (such as broken electrical wire, explosion, or open deep hazard). It will automatically be moved to the TOP of the queue for immediate attention."}
              </p>
            </div>
          </div>
        )}

        {/* Results Grid */}
        <div className="grid md:grid-cols-2 gap-5 mt-8">
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <div className="flex items-center gap-2 text-slate-500 text-sm font-medium">
              <FaTag className="text-blue-500" />
              <h4>Predicted Category</h4>
            </div>
            <p className="text-lg font-bold text-slate-800 mt-2">
              {analysis?.category || (
                <span className="text-slate-400 font-normal">Click Analyze to detect</span>
              )}
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <div className="flex items-center gap-2 text-slate-500 text-sm font-medium">
              <FaBuilding className="text-indigo-500" />
              <h4>Suggested Department</h4>
            </div>
            <p className="text-lg font-bold text-slate-800 mt-2">
              {analysis?.department || (
                <span className="text-slate-400 font-normal">Pending analysis...</span>
              )}
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <div className="flex items-center gap-2 text-slate-500 text-sm font-medium">
              <FaExclamationTriangle className="text-amber-500" />
              <h4>Recommended Priority</h4>
            </div>
            <div className="mt-2">
              {analysis?.priority ? (
                <span
                  className={`inline-block px-3 py-1 rounded-full text-xs font-semibold border ${
                    priorityBadgeColor[analysis.priority] || "bg-slate-100 text-slate-700"
                  }`}
                >
                  {analysis.priority} Priority ({analysis.confidence || 85}% confidence)
                </span>
              ) : (
                <span className="text-slate-400 text-sm">Pending analysis...</span>
              )}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <div className="flex items-center gap-2 text-slate-500 text-sm font-medium">
              <FaCheckCircle className={analysis?.duplicateDetails?.isDuplicatePossible ? "text-amber-500" : "text-emerald-500"} />
              <h4>Duplicate Risk Assessment</h4>
            </div>
            <div className="mt-2">
              {analysis ? (
                analysis.duplicateDetails?.isDuplicatePossible ? (
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-200">
                      ⚠️ {analysis.duplicateDetails.nearbyCount} Active Complaint(s) Nearby
                    </span>
                    <p className="text-xs text-slate-500 mt-1">
                      Similar civic issues already recorded in this vicinity.
                    </p>
                  </div>
                ) : (
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                      ✅ Unique Complaint (No Duplicates)
                    </span>
                    <p className="text-xs text-slate-500 mt-1">
                      No matching unresolved complaints found at this location.
                    </p>
                  </div>
                )
              ) : (
                <span className="text-slate-400 font-normal text-sm">Pending analysis...</span>
              )}
            </div>
          </div>
        </div>

        {/* AI Summary and Action Advice */}
        {analysis?.summary && (
          <div className="mt-6 bg-white rounded-2xl p-6 border-l-4 border-blue-600 shadow-sm">
            <h4 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
              <FaRobot className="text-blue-600" />
              AI Grievance Assessment
            </h4>
            <p className="text-slate-700 text-sm leading-relaxed mb-3">
              {analysis.summary}
            </p>
            {analysis.recommendedAction && (
              <p className="text-xs font-medium text-slate-500 bg-slate-50 p-3 rounded-xl">
                📌 <strong className="text-slate-700">Recommended Action:</strong>{" "}
                {analysis.recommendedAction}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AIAnalysisCard;