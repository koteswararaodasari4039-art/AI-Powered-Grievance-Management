import { Outlet } from "react-router-dom";
import OfficerSidebar from "../components/Sidebar/OfficerSidebar";

const OfficerLayout = () => {
  return (
    <div className="flex min-h-screen w-full bg-slate-100 overflow-hidden">
      <OfficerSidebar />

      <main className="flex-1 min-w-0 min-h-screen overflow-y-auto pt-16 md:pt-0">
        <div className="w-full min-w-0 p-3 sm:p-5 lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default OfficerLayout;