import { useEffect, useState } from "react";
import {
  FaBell,
  FaEnvelope,
  FaSms,
  FaLanguage,
  FaShieldAlt,
} from "react-icons/fa";

import {
  getPreferences,
  updatePreferences,
  updateProfile,
} from "../../services/profileService";

const Preferences = () => {
  const [preferences, setPreferences] = useState({
    complaintNotifications: true,
    emailAlerts: true,
    smsAlerts: false,
    language: "English",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadPreferences();
  }, []);

  const loadPreferences = async () => {
    try {
      const res = await getPreferences();

      if (res.data.preferences) {
        setPreferences(res.data.preferences);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      setSaving(true);

      const res = await updatePreferences(preferences);

      alert(res.data.message);
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Failed to save preferences."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-3xl shadow-md p-8 mt-6 text-center">
        Loading Preferences...
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl shadow-md p-8 mt-6">
      <h2 className="text-2xl font-bold text-slate-800 mb-8">
        Preferences
      </h2>

      <div className="space-y-6">

        {/* Complaint Notifications */}
        <div className="flex items-center justify-between border rounded-xl p-5">
          <div className="flex items-center gap-4">
            <div className="bg-blue-100 p-3 rounded-xl">
              <FaBell className="text-blue-600" />
            </div>

            <div>
              <h3 className="font-semibold">
                Complaint Notifications
              </h3>

              <p className="text-gray-500 text-sm">
                Receive updates about complaint status
              </p>
            </div>
          </div>

          <input
            type="checkbox"
            className="w-5 h-5"
            checked={preferences.complaintNotifications}
            onChange={(e) =>
              setPreferences({
                ...preferences,
                complaintNotifications: e.target.checked,
              })
            }
          />
        </div>

        {/* Email Alerts */}
        <div className="flex items-center justify-between border rounded-xl p-5">
          <div className="flex items-center gap-4">
            <div className="bg-green-100 p-3 rounded-xl">
              <FaEnvelope className="text-green-600" />
            </div>

            <div>
              <h3 className="font-semibold">
                Email Alerts
              </h3>

              <p className="text-gray-500 text-sm">
                Receive updates through email
              </p>
            </div>
          </div>

          <input
            type="checkbox"
            className="w-5 h-5"
            checked={preferences.emailAlerts}
            onChange={(e) =>
              setPreferences({
                ...preferences,
                emailAlerts: e.target.checked,
              })
            }
          />
        </div>

        {/* SMS Alerts */}
        <div className="flex items-center justify-between border rounded-xl p-5">
          <div className="flex items-center gap-4">
            <div className="bg-orange-100 p-3 rounded-xl">
              <FaSms className="text-orange-600" />
            </div>

            <div>
              <h3 className="font-semibold">
                SMS Alerts
              </h3>

              <p className="text-gray-500 text-sm">
                Receive mobile notifications
              </p>
            </div>
          </div>

          <input
            type="checkbox"
            className="w-5 h-5"
            checked={preferences.smsAlerts}
            onChange={(e) =>
              setPreferences({
                ...preferences,
                smsAlerts: e.target.checked,
              })
            }
          />
        </div>

        {/* Language */}
        <div className="border rounded-xl p-5">
          <div className="flex items-center gap-4 mb-4">
            <FaLanguage className="text-purple-600 text-xl" />

            <h3 className="font-semibold">
              Language
            </h3>
          </div>

          <select
            value={preferences.language}
            onChange={(e) =>
              setPreferences({
                ...preferences,
                language: e.target.value,
              })
            }
            className="w-full border rounded-xl p-3"
          >
            <option value="English">
              English
            </option>

            <option value="Telugu">
              Telugu
            </option>

            <option value="Hindi">
              Hindi
            </option>
          </select>
        </div>

        {/* Privacy */}
        <div className="flex items-center gap-4 border rounded-xl p-5">
          <FaShieldAlt className="text-blue-600 text-xl" />

          <div>
            <h3 className="font-semibold">
              Privacy
            </h3>

            <p className="text-gray-500 text-sm">
              Your personal data is protected securely.
            </p>
          </div>
        </div>

      </div>

      <div className="flex justify-end mt-8">
        <button
          onClick={handleSave}
          disabled={saving}
          className={`px-8 py-3 rounded-xl text-white transition ${
            saving
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {saving ? "Saving..." : "Save Preferences"}
        </button>
      </div>
    </div>
  );
};

export default Preferences;