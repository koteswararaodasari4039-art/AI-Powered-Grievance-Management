import { useState } from "react";
import {
  FaCog,
  FaBuilding,
  FaClock,
  FaRobot,
  FaBell,
  FaSave,
  FaCheckCircle,
} from "react-icons/fa";

const Settings = () => {
  const [saved, setSaved] = useState(false);

  const [settings, setSettings] = useState({
    portalName: "Smart Public Grievance Redressal Portal",
    helplinePhone: "1800-112-456",
    supportEmail: "support@grievance.gov.in",
    highSlaHours: 24,
    mediumSlaDays: 3,
    lowSlaDays: 7,
    enableGeminiAI: true,
    autoAssignHighConfidence: true,
    duplicateThreshold: 85,
    emailAlerts: true,
    smsAlerts: false,
  });

  const [departments, setDepartments] = useState([
    "Public Works Department (PWD)",
    "Water Supply & Sewerage Board",
    "Health & Sanitation Department",
    "Electricity Board",
    "Town Planning & Encroachment",
    "Traffic & Public Transport",
  ]);

  const [newDept, setNewDept] = useState("");

  const handleAddDept = (e) => {
    e.preventDefault();
    if (newDept.trim() && !departments.includes(newDept.trim())) {
      setDepartments([...departments, newDept.trim()]);
      setNewDept("");
    }
  };

  const handleRemoveDept = (deptToRemove) => {
    setDepartments(departments.filter((d) => d !== deptToRemove));
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-800">
            System Administration Settings
          </h1>
          <p className="text-slate-500 mt-1">
            Configure portal rules, SLA thresholds, municipal departments, and Gemini AI auto-triage.
          </p>
        </div>

        <button
          onClick={handleSave}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl flex items-center gap-2 transition cursor-pointer shadow-md"
        >
          {saved ? <FaCheckCircle /> : <FaSave />}
          {saved ? "Settings Saved!" : "Save Configuration"}
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* General Portal Info */}
        <div className="bg-white rounded-2xl shadow-sm p-6 border border-slate-100">
          <div className="flex items-center gap-3 mb-5">
            <div className="bg-blue-100 text-blue-600 p-3 rounded-xl">
              <FaCog className="text-lg" />
            </div>
            <h2 className="text-lg font-bold text-slate-800">General Portal Info</h2>
          </div>

          <div className="space-y-4 text-sm">
            <div>
              <label className="block text-slate-600 font-semibold mb-1">
                Portal Name
              </label>
              <input
                type="text"
                value={settings.portalName}
                onChange={(e) =>
                  setSettings({ ...settings, portalName: e.target.value })
                }
                className="w-full p-3 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-slate-600 font-semibold mb-1">
                Public Support Helpline
              </label>
              <input
                type="text"
                value={settings.helplinePhone}
                onChange={(e) =>
                  setSettings({ ...settings, helplinePhone: e.target.value })
                }
                className="w-full p-3 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-slate-600 font-semibold mb-1">
                Support Inquiries Email
              </label>
              <input
                type="email"
                value={settings.supportEmail}
                onChange={(e) =>
                  setSettings({ ...settings, supportEmail: e.target.value })
                }
                className="w-full p-3 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Gemini AI Settings */}
        <div className="bg-white rounded-2xl shadow-sm p-6 border border-slate-100">
          <div className="flex items-center gap-3 mb-5">
            <div className="bg-indigo-100 text-indigo-600 p-3 rounded-xl">
              <FaRobot className="text-lg" />
            </div>
            <h2 className="text-lg font-bold text-slate-800">Gemini AI Auto-Triage</h2>
          </div>

          <div className="space-y-4 text-sm">
            <label className="flex items-center justify-between p-3 rounded-xl border border-slate-100 hover:bg-slate-50 cursor-pointer">
              <div>
                <p className="font-semibold text-slate-800">Gemini Conversational Assistant</p>
                <p className="text-xs text-slate-400">Enable AI chatbot for citizen guidance</p>
              </div>
              <input
                type="checkbox"
                checked={settings.enableGeminiAI}
                onChange={(e) =>
                  setSettings({ ...settings, enableGeminiAI: e.target.checked })
                }
                className="w-5 h-5 text-blue-600 rounded"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-xl border border-slate-100 hover:bg-slate-50 cursor-pointer">
              <div>
                <p className="font-semibold text-slate-800">Automated Triage Routing</p>
                <p className="text-xs text-slate-400">Auto-suggest department and priority</p>
              </div>
              <input
                type="checkbox"
                checked={settings.autoAssignHighConfidence}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    autoAssignHighConfidence: e.target.checked,
                  })
                }
                className="w-5 h-5 text-blue-600 rounded"
              />
            </label>

            <div>
              <label className="block text-slate-600 font-semibold mb-1">
                Duplicate Detection Confidence Threshold (%)
              </label>
              <input
                type="number"
                min="50"
                max="100"
                value={settings.duplicateThreshold}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    duplicateThreshold: Number(e.target.value),
                  })
                }
                className="w-full p-3 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {/* SLA Timelines */}
        <div className="bg-white rounded-2xl shadow-sm p-6 border border-slate-100">
          <div className="flex items-center gap-3 mb-5">
            <div className="bg-amber-100 text-amber-600 p-3 rounded-xl">
              <FaClock className="text-lg" />
            </div>
            <h2 className="text-lg font-bold text-slate-800">SLA Resolution Thresholds</h2>
          </div>

          <div className="space-y-4 text-sm">
            <div>
              <label className="block text-slate-600 font-semibold mb-1">
                High Priority Max Turnaround (Hours)
              </label>
              <input
                type="number"
                value={settings.highSlaHours}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    highSlaHours: Number(e.target.value),
                  })
                }
                className="w-full p-3 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-slate-600 font-semibold mb-1">
                Medium Priority Max Turnaround (Days)
              </label>
              <input
                type="number"
                value={settings.mediumSlaDays}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    mediumSlaDays: Number(e.target.value),
                  })
                }
                className="w-full p-3 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-slate-600 font-semibold mb-1">
                Low Priority Max Turnaround (Days)
              </label>
              <input
                type="number"
                value={settings.lowSlaDays}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    lowSlaDays: Number(e.target.value),
                  })
                }
                className="w-full p-3 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Municipal Departments */}
        <div className="bg-white rounded-2xl shadow-sm p-6 border border-slate-100">
          <div className="flex items-center gap-3 mb-5">
            <div className="bg-emerald-100 text-emerald-600 p-3 rounded-xl">
              <FaBuilding className="text-lg" />
            </div>
            <h2 className="text-lg font-bold text-slate-800">Managed Municipal Departments</h2>
          </div>

          <form onSubmit={handleAddDept} className="flex gap-2 mb-4">
            <input
              type="text"
              placeholder="Add department name..."
              value={newDept}
              onChange={(e) => setNewDept(e.target.value)}
              className="flex-1 p-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            />
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 rounded-xl text-sm transition"
            >
              Add
            </button>
          </form>

          <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
            {departments.map((dept, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 text-sm text-slate-700 border border-slate-100"
              >
                <span>{dept}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveDept(dept)}
                  className="text-red-500 hover:text-red-700 text-xs font-semibold px-2 py-1"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;