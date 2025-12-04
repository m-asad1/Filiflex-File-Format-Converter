import { useEffect, useState } from "react";
import axios from "axios";

const AdminDashboard = () => {
  const [usersCount, setUsersCount] = useState(0);
  const [conversionsCount, setConversionsCount] = useState(0);
  const [recentConversions, setRecentConversions] = useState([]);

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem("token");

      // Fetch all users
      const usersRes = await axios.get("http://localhost:5000/api/admin/users", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUsersCount(usersRes.data.length);

      // Fetch all conversions (correct URL!)
      const conversionsRes = await axios.get("http://localhost:5000/api/admin/conversions/all", {
        headers: { Authorization: `Bearer ${token}` }
      });
      const conversions = conversionsRes.data;

      setConversionsCount(conversions.length);

      // Last 5 recent conversions
      const recent = [...conversions]
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5);

      setRecentConversions(recent);
    } catch (err) {
      console.error("Dashboard fetch error:", err);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      {/* Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold">Total Users</h2>
          <p className="text-3xl font-bold mt-2">{usersCount}</p>
        </div>

        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold">Total Conversions</h2>
          <p className="text-3xl font-bold mt-2">{conversionsCount}</p>
        </div>
      </div>

      {/* Recent Conversions */}
      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">Recent Conversions</h2>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-2">User</th>
              <th className="p-2">File</th>
              <th className="p-2">From → To</th>
              <th className="p-2">Date</th>
            </tr>
          </thead>
          <tbody>
            {recentConversions.map((conv) => (
              <tr key={conv._id} className="border-b">
                <td className="p-2">{conv.user?.name || conv.user?.email || "Unknown"}</td>
                <td className="p-2">{conv.fileName}</td>
                <td className="p-2">{conv.fromFormat} → {conv.toFormat}</td>
                <td className="p-2">{new Date(conv.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;
