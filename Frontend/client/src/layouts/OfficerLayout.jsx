import { Outlet } from "react-router-dom";
import OfficerSidebar from "../components/Sidebar/OfficerSidebar";

const OfficerLayout = () => {
  return (
    <div className="flex min-h-screen bg-slate-100">
      {/* Sidebar */}
      <OfficerSidebar />

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default OfficerLayout;