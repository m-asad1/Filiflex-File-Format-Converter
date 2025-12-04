import { Link } from "react-router-dom";

const AdminSidebar = () => {
  return (
    <div className="w-64 bg-gray-900 text-white min-h-screen p-5 flex flex-col">
      <h2 className="text-2xl font-bold mb-8">Admin Panel</h2>

      <ul className="space-y-4 flex-1">
        <li>
          <Link to="/admin" className="hover:text-indigo-400 block py-2 px-2 rounded hover:bg-gray-800">
            Dashboard
          </Link>
        </li>
        <li>
          <Link to="/admin/users" className="hover:text-indigo-400 block py-2 px-2 rounded hover:bg-gray-800">
            Manage Users
          </Link>
        </li>
        <li>
          <Link to="/admin/conversions" className="hover:text-indigo-400 block py-2 px-2 rounded hover:bg-gray-800">
            Conversions
          </Link>
        </li>
      </ul>

      <div className="mt-auto text-gray-400 text-sm">
        © 2025 File Converter
      </div>
    </div>
  );
};

export default AdminSidebar;
