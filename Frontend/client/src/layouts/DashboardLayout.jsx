
import { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "../components/Dashboard/Sidebar";
import Topbar from "../components/Dashboard/Topbar";

const DashboardLayout = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeSidebar = () => setMobileOpen(false);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <div className="flex h-screen overflow-hidden bg-slate-100">

      <Sidebar
        mobileOpen={mobileOpen}
        onClose={closeSidebar}
      />

      <div className="flex-1 min-w-0 flex flex-col overflow-hidden">

        <Topbar
          onMenuClick={() => setMobileOpen(true)}
        />

        <main className="flex-1 min-h-0 overflow-y-auto p-3 sm:p-5 lg:p-8">
          <Outlet />
        </main>

      </div>
    </div>
  );
};

export default DashboardLayout;
