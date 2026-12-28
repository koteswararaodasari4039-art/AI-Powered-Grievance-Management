import { useEffect, useState } from "react";
import { getMyProfile } from "../../services/profileService";

import ProfileHeader from "../../components/Profile/ProfileHeader";
import PersonalInfo from "../../components/Profile/PersonalInfo";
import ComplaintStats from "../../components/Profile/ComplaintStats";
import SecuritySettings from "../../components/Profile/SecuritySettings";
import Preferences from "../../components/Profile/Preferences";

const Profile = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const res = await getMyProfile();
      setUser(res.data.user);
    } catch (err) {
      console.log(err);
    }
  };

  if (!user) {
    return (
      <div className="text-center mt-20 text-xl">
        Loading Profile...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 p-8">

      <div className="mb-8">
        <h1 className="text-4xl font-bold text-blue-700">
          My Profile
        </h1>

        <p className="text-gray-500 mt-2">
          Manage your personal information
        </p>
      </div>

      <ProfileHeader
        user={user}
        setUser={setUser}
      />

      <PersonalInfo
        user={user}
        setUser={setUser}
        loadProfile={loadProfile}
      />

      <ComplaintStats />

      <SecuritySettings />

      <Preferences />

    </div>
  );
};

export default Profile;