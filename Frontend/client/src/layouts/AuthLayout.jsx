import { Outlet } from "react-router-dom";

const AuthLayout = () => {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">

      {/* Left Side */}
      <div className="hidden lg:flex bg-gradient-to-br from-blue-700 to-indigo-800 text-white items-center justify-center p-12">

        <div className="max-w-lg">

          <h1 className="text-5xl font-bold">
            AI Public Grievance Resolution System
          </h1>

          <p className="mt-8 text-xl leading-9 text-blue-100">
            Report public issues, track complaint progress,
            receive AI-powered assistance, and help build
            smarter cities.
          </p>

          <div className="mt-10 space-y-4">

            <div>✅ AI Complaint Classification</div>

            <div>✅ Real-Time Complaint Tracking</div>

            <div>✅ Faster Government Response</div>

            <div>✅ Transparent Resolution Process</div>

          </div>

        </div>

      </div>

      {/* Right Side */}

      <div className="bg-gray-100 flex items-center justify-center p-8">

        <Outlet />

      </div>

    </div>
  );
};

export default AuthLayout;