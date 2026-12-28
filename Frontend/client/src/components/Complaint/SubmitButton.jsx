import { useState } from "react";
import { FaCheckCircle, FaPaperPlane, FaSpinner, FaRobot } from "react-icons/fa";
import { submitComplaint } from "../../services/complaintService";
import { useNavigate } from "react-router-dom";

const SubmitButton = ({ complaintData }) => {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (submitting) return;

    if (!complaintData.title || !complaintData.description) {
      alert("Please ensure complaint title and description are filled.");
      return;
    }

    setSubmitting(true);

    try {
      const formData = new FormData();

      formData.append("title", complaintData.title || "");
      formData.append("category", complaintData.category || "General");
      formData.append("description", complaintData.description || "");
      formData.append("address", complaintData.address || "");
      formData.append("latitude", complaintData.latitude || "");
      formData.append("longitude", complaintData.longitude || "");

      if (complaintData.priority) {
        formData.append("priority", complaintData.priority);
      }
      if (complaintData.department) {
        formData.append("department", complaintData.department);
      }
      if (complaintData.isEmergency) {
        formData.append("isEmergency", complaintData.isEmergency);
      }
      if (complaintData.emergencyReason) {
        formData.append("emergencyReason", complaintData.emergencyReason);
      }
      if (complaintData.aiPrediction) {
        formData.append("aiPrediction", JSON.stringify(complaintData.aiPrediction));
      }

      if (complaintData.images && Array.isArray(complaintData.images)) {
        complaintData.images.forEach((image) => {
          formData.append("images", image);
        });
      }

      if (complaintData.video) {
        formData.append("video", complaintData.video);
      }

      const res = await submitComplaint(formData);

      alert(res.data?.message || "Complaint Submitted Successfully!");
      navigate("/complaint-history");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Complaint submission failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <div className="text-center">
        <FaCheckCircle className="text-6xl text-green-600 mx-auto" />
        <h2 className="text-3xl font-bold mt-4 text-slate-800">
          Review & Confirm Submission
        </h2>
        <p className="text-gray-500 mt-2">
          Verify all complaint details and AI predictions before submitting.
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-lg border border-slate-100 mt-8 p-8">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-xs uppercase tracking-wider text-slate-400 font-bold">
              Complaint Title
            </h3>
            <p className="text-lg font-semibold text-slate-800 mt-1">
              {complaintData.title || "Not provided"}
            </p>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-wider text-slate-400 font-bold">
              Category
            </h3>
            <p className="text-lg font-semibold text-slate-800 mt-1">
              {complaintData.category || "General"}
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs uppercase tracking-wider text-slate-400 font-bold">
              Description
            </h3>
            <p className="text-slate-700 mt-1 leading-relaxed whitespace-pre-wrap">
              {complaintData.description || "No description"}
            </p>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-wider text-slate-400 font-bold">
              Location / Address
            </h3>
            <p className="text-slate-700 mt-1">
              {complaintData.address || "Location not provided"}
            </p>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-wider text-slate-400 font-bold">
              Evidence Attached
            </h3>
            <p className="text-slate-700 mt-1">
              {complaintData.images?.length || 0} Images
              {complaintData.video ? ", 1 Video" : ""}
            </p>
          </div>

          {complaintData.aiPrediction && (
            <div className="md:col-span-2 bg-blue-50 border border-blue-200 rounded-xl p-4">
              <div className="flex items-center gap-2 text-blue-700 font-semibold mb-1">
                <FaRobot />
                <span>AI Triage Preview</span>
              </div>
              <p className="text-sm text-slate-700">
                Department: <strong>{complaintData.aiPrediction.department || "Municipal Corporation"}</strong> | Priority: <strong>{complaintData.aiPrediction.priority || "Medium"}</strong> ({complaintData.aiPrediction.confidence || 85}% confidence)
              </p>
            </div>
          )}

          {(complaintData.isEmergency || complaintData.aiPrediction?.isEmergency) && (
            <div className="md:col-span-2 bg-gradient-to-r from-red-600 to-rose-600 text-white rounded-xl p-4 flex items-center gap-3 shadow-md animate-pulse">
              <span className="text-2xl">🚨</span>
              <div>
                <p className="text-xs uppercase font-extrabold tracking-wider bg-white/20 px-2 py-0.5 rounded-full inline-block">
                  Automatic Emergency Escalation
                </p>
                <p className="text-sm font-medium mt-1">
                  This complaint is identified as an immediate emergency hazard. It will be prioritized to <strong>HIGH</strong> and immediately placed at the <strong>TOP</strong> of the response queue.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-8 flex justify-center">
        <button
          onClick={handleSubmit}
          disabled={submitting}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-10 py-4 rounded-xl flex items-center gap-3 text-lg font-semibold transition cursor-pointer shadow-lg"
        >
          {submitting ? (
            <>
              <FaSpinner className="animate-spin" />
              <span>Submitting Complaint...</span>
            </>
          ) : (
            <>
              <FaPaperPlane />
              <span>Submit Complaint</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default SubmitButton;