import { FaBell } from "react-icons/fa";

const WelcomeBanner = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  const today = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="bg-gradient-to-r from-blue-700 to-indigo-700 rounded-3xl p-8 text-white shadow-xl">

      <div className="flex justify-between items-start">

        {/* Left Side */}
        <div>

          <h1 className="text-4xl font-bold">
            👋 Welcome Back, {user?.fullName || "Citizen"}
          </h1>

          <p className="mt-3 text-blue-100 text-lg">
            AI Public Grievance Resolution System
          </p>

          <p className="mt-2 text-blue-200">
            Your complaints help improve public services in your community.
          </p>

          <div className="mt-6 space-y-1">

            <p className="text-blue-100">
              📧 {user?.email}
            </p>

            <p className="text-blue-100">
              📱 {user?.phone}
            </p>

            <p className="text-blue-100">
              👤 Role : {user?.role}
            </p>

          </div>

        </div>

        {/* Right Side */}
        <div className="flex items-center gap-5">

          <button className="relative">

            <FaBell className="text-2xl cursor-pointer" />

            <span className="absolute -top-2 -right-2 bg-red-500 text-xs rounded-full px-2">
              3
            </span>

          </button>

          <div className="text-right">

            <p className="text-blue-200">
              Today
            </p>

            <h2 className="font-bold text-xl">
              {today}
            </h2>

          </div>

        </div>

      </div>

    </div>
  );
};

export default WelcomeBanner;