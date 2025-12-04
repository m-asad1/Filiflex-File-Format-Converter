import { Outlet } from "react-router-dom";
import AdminNavbar from "./AdminNavbar";
import AdminSidebar from "./AdminSidebar";

const AdminLayout = () => {
  return (
    <>
      <AdminNavbar />
      <div className="flex min-h-screen">
        {/* Use the reusable AdminSidebar */}
        <AdminSidebar />

        <main className="flex-1 p-6 bg-gray-100">
          <Outlet /> {/* Renders AdminDashboard, ManageUsers, etc. */}
        </main>
      </div>
    </>
  );
};

export default AdminLayout;
