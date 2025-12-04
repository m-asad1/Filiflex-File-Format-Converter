import { Navigate, Outlet } from "react-router-dom";

const AdminRoute = () => {
  const role = localStorage.getItem("role");

  if (role !== "admin") {
    return <Navigate to="/dashboard" />; // redirect normal users
  }

  return <Outlet />; // render nested admin routes
};

export default AdminRoute;
