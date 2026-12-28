import { useState } from "react";
import {changePassword} from "../../services/profileService";
import {
  FaLock,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";


const SecuritySettings = () => {

  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
  });
  const handlePasswordUpdate = async () => {

      if(form.newPassword !== form.confirmPassword){
          return alert("Passwords do not match");
      }

      try{

          const res = await changePassword({
              currentPassword:form.currentPassword,
              newPassword:form.newPassword,
          });

          alert(res.data.message);

          setForm({
            currentPassword:"",
            newPassword:"",
            confirmPassword:"",
          });

      }catch(err){
          alert(err.response.data.message);
      }

    };

  return (

    <div className="bg-white rounded-3xl shadow-md p-8 mt-6">


      <h2 className="text-2xl font-bold text-slate-800 mb-8">

        Security Settings

      </h2>



      <div className="space-y-6">


        {/* Current Password */}

        <div>

          <label className="font-semibold text-gray-700">
            Current Password
          </label>


          <div className="flex items-center border rounded-xl px-4 mt-2">


            <FaLock className="text-gray-400"/>


            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter current password"
              className="w-full p-3 outline-none"
              value={form.currentPassword}
              onChange={(e)=>
              setForm({
              ...form,
              currentPassword:e.target.value
              })
              }
            />


            <button
              onClick={() => setShowPassword(!showPassword)}
            >

              {
                showPassword
                ?
                <FaEyeSlash className="text-gray-500"/>
                :
                <FaEye className="text-gray-500"/>
              }

            </button>


          </div>

        </div>





        {/* New Password */}

        <div>

          <label className="font-semibold text-gray-700">
            New Password
          </label>


          <div className="flex items-center border rounded-xl px-4 mt-2">


            <FaLock className="text-gray-400"/>


            <input
              type="password"
              placeholder="Enter new password"
              className="w-full p-3 outline-none"
              value={form.newPassword}
              onChange={(e)=>
              setForm({
              ...form,
              newPassword:e.target.value
              })
              }
            />


          </div>

        </div>





        {/* Confirm Password */}

        <div>

          <label className="font-semibold text-gray-700">
            Confirm Password
          </label>


          <div className="flex items-center border rounded-xl px-4 mt-2">


            <FaLock className="text-gray-400"/>


            <input
              type="password"
              placeholder="Confirm new password"
              className="w-full p-3 outline-none"
              value={form.confirmPassword}
              onChange={(e)=>
              setForm({
              ...form,
              confirmPassword:e.target.value
              })
              }
            />


          </div>

        </div>


      </div>





      {/* Update Button */}

      <div className="flex justify-end mt-8">


      <button
      onClick={handlePasswordUpdate}
      className="bg-blue-600 text-white px-8 py-3 rounded-xl hover:bg-blue-700"
      >
      Update Password
      </button>


      </div>



    </div>

  );

};


export default SecuritySettings;