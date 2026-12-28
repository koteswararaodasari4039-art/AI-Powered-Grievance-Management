import { useState } from "react";
import {
  FaUserCircle,
  FaEnvelope,
  FaPhone,
  FaBuilding,
  FaIdBadge,
  FaCalendarAlt,
  FaLock,
  FaSave,
  FaStar,
} from "react-icons/fa";

const Profile = () => {
const [profile, setProfile] = useState(null);

useEffect(() => {
    loadProfile();
}, []);

const loadProfile = async () => {
    const { data } = await getOfficerProfile();
    setProfile(data.user);
};

const handleSave = async () => {
    await updateOfficerProfile(profile);
    alert("Profile Updated");
};

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-slate-100 p-8">

      {/* Header */}
      <div className="bg-white rounded-2xl shadow-md p-8">

        <div className="flex items-center gap-6">

          <FaUserCircle className="text-8xl text-blue-600" />

          <div>

            <h1 className="text-3xl font-bold">
              {profile?.name}
            </h1>

            <p className="text-gray-500 mt-2">
              {profile?.designation}
            </p>

            <span className="inline-block mt-3 px-4 py-2 bg-blue-100 text-blue-700 rounded-full">
              {profile?.department}
            </span>

          </div>

        </div>

      </div>

      {/* Personal Information */}

      <div className="bg-white rounded-2xl shadow-md p-8 mt-8">

        <h2 className="text-2xl font-bold mb-6">
          Personal Information
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

          <div>
            <label>Name</label>

            <input
              name="name"
              value={profile?.name}
              onChange={handleChange}
              className="w-full border rounded-xl p-3 mt-2"
            />
          </div>

          <div>
            <label>Employee ID</label>

            <div className="relative mt-2">
              <FaIdBadge className="absolute left-4 top-4 text-gray-400" />

              <input
                value={profile?.employeeId}
                disabled
                className="w-full border rounded-xl p-3 pl-12 bg-gray-100"
              />
            </div>
          </div>

          <div>
            <label>Email</label>

            <div className="relative mt-2">
              <FaEnvelope className="absolute left-4 top-4 text-gray-400" />

              <input
                name="email"
                value={profile?.email}
                onChange={handleChange}
                className="w-full border rounded-xl p-3 pl-12"
              />
            </div>
          </div>

          <div>
            <label>Phone</label>

            <div className="relative mt-2">
              <FaPhone className="absolute left-4 top-4 text-gray-400" />

              <input
                name="phone"
                value={profile?.phone}
                onChange={handleChange}
                className="w-full border rounded-xl p-3 pl-12"
              />
            </div>
          </div>

        </div>

      </div>

      {/* Department Information */}

      <div className="bg-white rounded-2xl shadow-md p-8 mt-8">

        <h2 className="text-2xl font-bold mb-6">
          Department Information
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

          <div>
            <label>Department</label>

            <div className="relative mt-2">
              <FaBuilding className="absolute left-4 top-4 text-gray-400" />

              <input
                value={profile?.department}
                disabled
                className="w-full border rounded-xl p-3 pl-12 bg-gray-100"
              />
            </div>
          </div>

          <div>
            <label>Joining Date</label>

            <div className="relative mt-2">
              <FaCalendarAlt className="absolute left-4 top-4 text-gray-400" />

              <input
                value={profile?.joiningDate}
                disabled
                className="w-full border rounded-xl p-3 pl-12 bg-gray-100"
              />
            </div>
          </div>

          <div>
            <label>Office</label>

            <input
              name="office"
              value={profile?.office}
              onChange={handleChange}
              className="w-full border rounded-xl p-3 mt-2"
            />
          </div>

          <div>
            <label>Designation</label>

            <input
              value={profile?.designation}
              disabled
              className="w-full border rounded-xl p-3 mt-2 bg-gray-100"
            />
          </div>

        </div>

      </div>

      {/* Performance */}

      <div className="grid md:grid-cols-4 gap-6 mt-8">

        <div className="bg-white rounded-2xl shadow-md p-6 text-center">
          <h3 className="text-3xl font-bold text-blue-600">56</h3>
          <p className="text-gray-500 mt-2">Assigned</p>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6 text-center">
          <h3 className="text-3xl font-bold text-green-600">42</h3>
          <p className="text-gray-500 mt-2">Resolved</p>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6 text-center">
          <h3 className="text-3xl font-bold text-orange-600">3.5 hrs</h3>
          <p className="text-gray-500 mt-2">Avg Time</p>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6 text-center">
          <FaStar className="text-yellow-500 text-2xl mx-auto" />
          <h3 className="text-3xl font-bold mt-2">4.8</h3>
          <p className="text-gray-500 mt-2">Citizen Rating</p>
        </div>

      </div>

      {/* Security */}

      <div className="bg-white rounded-2xl shadow-md p-8 mt-8">

        <h2 className="text-2xl font-bold mb-6">
          Security
        </h2>

        <button className="flex items-center gap-3 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700">
          <FaLock />
          Change Password
        </button>

      </div>

      {/* Save */}

      <div className="mt-8">

        <button onClick={handleSave} className="flex items-center gap-3 bg-green-600 text-white px-8 py-4 rounded-xl hover:bg-green-700">
          <FaSave />
          Save Changes
        </button>

      </div>

    </div>
  );
};

export default Profile;