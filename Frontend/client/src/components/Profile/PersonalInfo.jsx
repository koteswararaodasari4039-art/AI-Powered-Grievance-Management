import { useState, useEffect } from "react";
import { updateMyProfile } from "../../services/profileService";

const PersonalInfo = ({ user, loadProfile }) => {

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    address: "",
  });

  useEffect(() => {
    setForm({
      fullName: user.fullName || "",
      phone: user.phone || "",
      address: user.address || "",
    });
  }, [user]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const saveProfile = async () => {
    try {
      const formData = new FormData();

      formData.append("fullName", form.fullName);
      formData.append("phone", form.phone);
      formData.append("address", form.address);

      await updateMyProfile(formData);

      alert("Profile Updated");

      loadProfile();

    } catch (err) {
      console.log(err);
      alert("Update Failed");
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-md p-8 mt-6">

      <h2 className="text-2xl font-bold mb-8">
        Personal Information
      </h2>

      <div className="grid md:grid-cols-2 gap-6">

        <div>
          <label>Full Name</label>

          <input
            name="fullName"
            value={form.fullName}
            onChange={handleChange}
            className="border rounded-xl p-3 w-full"
          />
        </div>

        <div>
          <label>Email</label>

          <input
            value={user.email}
            readOnly
            className="border rounded-xl p-3 w-full bg-gray-100"
          />
        </div>

        <div>
          <label>Phone</label>

          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            className="border rounded-xl p-3 w-full"
          />
        </div>

        <div>
          <label>Role</label>

          <input
            value={user.role}
            readOnly
            className="border rounded-xl p-3 w-full bg-gray-100"
          />
        </div>

        <div className="md:col-span-2">

          <label>Address</label>

          <textarea
            rows="4"
            name="address"
            value={form.address}
            onChange={handleChange}
            className="border rounded-xl p-3 w-full"
          />

        </div>

      </div>

      <button
        onClick={saveProfile}
        className="mt-8 bg-blue-600 text-white px-8 py-3 rounded-xl"
      >
        Save Changes
      </button>

    </div>
  );
};

export default PersonalInfo;