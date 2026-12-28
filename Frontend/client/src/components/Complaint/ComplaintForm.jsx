import { useState, useRef } from "react";
import { FaMicrophone, FaStop, FaVolumeUp } from "react-icons/fa";

const ComplaintForm = ({ complaintData, setComplaintData }) => {
  const [listeningField, setListeningField] = useState(null); // 'title' | 'description' | null
  const [voiceNotice, setVoiceNotice] = useState("");
  const recognitionRef = useRef(null);

  const startVoiceInput = (field) => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setVoiceNotice(
        "Speech recognition is not supported in this browser. Please use Chrome, Edge, or Safari."
      );
      setTimeout(() => setVoiceNotice(""), 4000);
      return;
    }

    if (listeningField === field) {
      // Stop current recording
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setListeningField(null);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = "en-IN"; // Default to English (India) with fallback
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setListeningField(field);
        setVoiceNotice(`Listening for ${field}... Speak into your microphone.`);
      };

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          setComplaintData((prev) => {
            const currentVal = prev[field] || "";
            const newVal = currentVal ? `${currentVal} ${transcript}` : transcript;
            return {
              ...prev,
              [field]: newVal,
            };
          });
          setVoiceNotice(`Captured: "${transcript}"`);
          setTimeout(() => setVoiceNotice(""), 3000);
        }
      };

      recognition.onerror = (event) => {
        console.error("Speech Recognition Error:", event.error);
        setVoiceNotice(`Voice input error: ${event.error}. Please try again.`);
        setListeningField(null);
        setTimeout(() => setVoiceNotice(""), 4000);
      };

      recognition.onend = () => {
        setListeningField(null);
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (err) {
      console.error(err);
      setVoiceNotice("Could not start microphone. Please check permissions.");
      setListeningField(null);
    }
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">
            Complaint Information
          </h2>
          <p className="text-gray-500 mt-1">
            Provide the basic details or use the <strong>Voice Input</strong> microphone to speak your complaint.
          </p>
        </div>

        <span className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full border border-blue-200">
          <FaVolumeUp /> Voice-Enabled Form
        </span>
      </div>

      {voiceNotice && (
        <div className="mb-6 p-4 rounded-xl bg-blue-50 border border-blue-200 text-blue-800 text-sm flex items-center justify-between animate-fade-in">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-ping" />
            <span>{voiceNotice}</span>
          </div>
          {listeningField && (
            <button
              type="button"
              onClick={() => startVoiceInput(listeningField)}
              className="text-xs bg-red-600 text-white px-3 py-1 rounded-lg font-bold hover:bg-red-700 transition"
            >
              Stop
            </button>
          )}
        </div>
      )}

      {/* Complaint Title */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <label className="font-semibold text-slate-800">
            Complaint Title *
          </label>
          <button
            type="button"
            onClick={() => startVoiceInput("title")}
            className={`text-xs px-3 py-1 rounded-lg font-medium flex items-center gap-1.5 transition ${
              listeningField === "title"
                ? "bg-red-600 text-white animate-pulse"
                : "bg-slate-100 hover:bg-blue-100 text-slate-700 hover:text-blue-700"
            }`}
          >
            {listeningField === "title" ? <FaStop /> : <FaMicrophone />}
            <span>{listeningField === "title" ? "Stop Listening" : "Voice Title"}</span>
          </button>
        </div>

        <input
          type="text"
          placeholder="e.g. Broken live electric wire on Park Street"
          className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={complaintData.title}
          onChange={(e) =>
            setComplaintData({
              ...complaintData,
              title: e.target.value,
            })
          }
        />
      </div>

      {/* Category */}
      <div className="mb-6">
        <label className="block font-semibold mb-2">
          Complaint Category *
        </label>

        <select
          className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          value={complaintData.category}
          onChange={(e) =>
            setComplaintData({
              ...complaintData,
              category: e.target.value,
            })
          }
        >
          <option value="">Select Category (or let AI auto-detect)</option>
          <option value="Road Damage">Road Damage</option>
          <option value="Garbage">Garbage</option>
          <option value="Water Supply">Water Supply</option>
          <option value="Drainage">Drainage</option>
          <option value="Street Light">Street Light</option>
          <option value="Electricity">Electricity</option>
          <option value="Public Transport">Public Transport</option>
          <option value="Sanitation">Sanitation</option>
          <option value="Public Safety">Public Safety</option>
          <option value="Others">Others</option>
        </select>
      </div>

      {/* Description */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <label className="font-semibold text-slate-800">
            Complaint Description *
          </label>
          <button
            type="button"
            onClick={() => startVoiceInput("description")}
            className={`text-xs px-3 py-1.5 rounded-lg font-medium flex items-center gap-1.5 transition ${
              listeningField === "description"
                ? "bg-red-600 text-white animate-pulse"
                : "bg-slate-100 hover:bg-blue-100 text-slate-700 hover:text-blue-700"
            }`}
          >
            {listeningField === "description" ? <FaStop /> : <FaMicrophone />}
            <span>{listeningField === "description" ? "Stop Listening" : "Voice Dictate Description"}</span>
          </button>
        </div>

        <textarea
          rows="6"
          placeholder="Describe the issue in detail, or click 'Voice Dictate Description' to speak..."
          className="w-full border rounded-xl p-4 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={complaintData.description}
          onChange={(e) =>
            setComplaintData({
              ...complaintData,
              description: e.target.value,
            })
          }
        />
      </div>

      {/* Incident Date */}
      <div>
        <label className="block font-semibold mb-2">
          Date of Issue (Optional)
        </label>

        <input
          type="date"
          className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={complaintData.issueDate}
          onChange={(e) =>
            setComplaintData({
              ...complaintData,
              issueDate: e.target.value,
            })
          }
        />
      </div>
    </div>
  );
};

export default ComplaintForm;