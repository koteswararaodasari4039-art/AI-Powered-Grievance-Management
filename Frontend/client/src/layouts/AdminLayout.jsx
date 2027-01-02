
import { Outlet } from "react-router-dom";
import AdminSidebar from "../components/Sidebar/AdminSidebar";

const AdminLayout = () => {
  return (
    <div className="flex min-h-screen w-full bg-slate-100 overflow-hidden">

      {/* Admin Sidebar */}
      <AdminSidebar />

      {/* Main Content */}
      <main className="flex-1 min-w-0 min-h-screen pt-16 md:pt-0">
        <div className="w-full min-w-0 p-3 sm:p-5 lg:p-8">
          <Outlet />
        </div>
      </main>

    </div>
  );
};

export default AdminLayout;
