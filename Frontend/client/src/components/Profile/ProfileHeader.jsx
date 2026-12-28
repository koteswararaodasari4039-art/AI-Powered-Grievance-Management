import {
  FaUser,
  FaCamera,
  FaCheckCircle,
} from "react-icons/fa";

import { uploadProfileImage } from "../../services/profileService";

const ProfileHeader = ({ user, setUser }) => {

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);

    try {
      const res = await uploadProfileImage(formData);

      setUser({
        ...user,
        profileImage: res.data.profileImage,
      });

      alert("Profile image updated successfully.");
    } catch (err) {
      console.error(err);
      alert("Failed to upload profile image.");
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-md p-8">

      <div className="flex flex-col md:flex-row items-center gap-8">

        {/* Profile Image */}
        <div className="relative">

          {user?.profileImage ? (
            <img
              src={user.profileImage}
              alt="Profile"
              className="w-32 h-32 rounded-full object-cover border-4 border-blue-100"
            />
          ) : (
            <div className="w-32 h-32 rounded-full bg-blue-100 flex items-center justify-center">
              <FaUser className="text-6xl text-blue-600" />
            </div>
          )}

          {/* Hidden File Input */}
          <input
            type="file"
            id="profileImage"
            accept="image/*"
            className="hidden"
            onChange={handleImageUpload}
          />

          {/* Camera Button */}
          <label
            htmlFor="profileImage"
            className="absolute bottom-2 right-2 bg-blue-600 text-white p-3 rounded-full cursor-pointer hover:bg-blue-700 transition"
          >
            <FaCamera />
          </label>

        </div>

        {/* User Details */}
        <div className="text-center md:text-left">

          <div className="flex items-center gap-3 justify-center md:justify-start">

            <h1 className="text-3xl font-bold text-slate-800">
              {user?.fullName || "Loading..."}
            </h1>

            {user?.isVerified && (
              <FaCheckCircle className="text-blue-600 text-xl" />
            )}

          </div>

          <p className="text-gray-500 mt-2">
            {user?.email}
          </p>

          <p className="text-gray-500">
            {user?.phone}
          </p>

          <p
            className={`mt-2 font-semibold ${
              user?.isVerified
                ? "text-green-600"
                : "text-red-500"
            }`}
          >
            {user?.isVerified
              ? "✓ Verified Citizen"
              : "Not Verified"}
          </p>

        </div>

      </div>

    </div>
  );
};

export default ProfileHeader;