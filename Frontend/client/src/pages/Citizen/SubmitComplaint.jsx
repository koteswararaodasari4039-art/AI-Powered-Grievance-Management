import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import StepIndicator from "../../components/Complaint/StepIndicator";
import ComplaintForm from "../../components/Complaint/ComplaintForm";
import UploadImages from "../../components/Complaint/UploadImage";
import UploadVideo from "../../components/Complaint/UploadVideo";
import LocationPicker from "../../components/Complaint/LocationPicker";
import AIAnalysisCard from "../../components/Complaint/AIAnalysisCard";
import SubmitButton from "../../components/Complaint/SubmitButton";
import { submitComplaint } from "../../services/complaintService";

const SubmitComplaint = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [complaintData, setComplaintData] = useState({
    title: "",
    category: searchParams.get("category") || "",
    description: "",
    issueDate: "",
    address: "",
    latitude: "",
    longitude: "",
    images: [],
    video: null,
    aiPrediction: null,
  });

  useEffect(() => {
    const cat = searchParams.get("category");
    if (cat) {
      setComplaintData((prev) => ({ ...prev, category: cat }));
    }
  }, [searchParams]);

  const handleSubmit = async () => {
      try {
        const res = await submitComplaint(complaintData);

        alert("Complaint Submitted Successfully");

        navigate("/complaint-history");

      } catch (error) {
        console.log(error);

        alert(
          error.response?.data?.message ||
          "Failed to submit complaint"
        );
      }
    };

  return (
    <div className="max-w-7xl mx-auto">

      {/* Page Header */}
      <div className="mb-8">

        <h1 className="text-4xl font-bold text-slate-800">
          Submit New Complaint
        </h1>

        <p className="text-gray-500 mt-2">
          Report public issues quickly with AI-powered assistance.
        </p>

      </div>

      {/* Main Card */}
      <div className="bg-white rounded-3xl shadow-lg p-8 md:p-10">

        {/* Progress Steps */}
        <StepIndicator currentStep={currentStep} />
  
        {/* Step Content */}
        <div className="mt-10 min-h-[500px]">

          {currentStep === 1 && <ComplaintForm
            complaintData={complaintData}
            setComplaintData={setComplaintData}
          />}

          {currentStep === 2 && (
            <>
              <UploadImages
                complaintData={complaintData}
                setComplaintData={setComplaintData}
              />
              <UploadVideo
                complaintData={complaintData}
                setComplaintData={setComplaintData}
              />
            </>
          )}

          {currentStep === 3 && <LocationPicker 
            complaintData={complaintData}
            setComplaintData={setComplaintData}
          />}

          {currentStep === 4 && <AIAnalysisCard 
            complaintData={complaintData}
            setComplaintData={setComplaintData}
          />}

          {currentStep === 5 && <SubmitButton 
          complaintData={complaintData}
          />}

        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-12">

          <button
            onClick={() => setCurrentStep(currentStep - 1)}
            disabled={currentStep === 1}
            className={`px-6 py-3 rounded-xl font-medium transition
              ${
                currentStep === 1
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-gray-700 text-white hover:bg-gray-800"
              }`}
          >
            Previous
          </button>

          {currentStep < 5 && (
            <button
              onClick={() => setCurrentStep(currentStep + 1)}
              className="px-6 py-3 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700 transition cursor-pointer"
            >
              Next Step
            </button>
          )}

        </div>

      </div>

    </div>
  );
};

export default SubmitComplaint;