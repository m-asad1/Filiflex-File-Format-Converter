import { useEffect, useState } from "react";
import axios from "axios";

const AdminConversions = () => {
  const [conversions, setConversions] = useState([]);

  useEffect(() => {
    const loadConversions = async () => {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:5000/api/admin/conversions/all", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setConversions(res.data);
    };

    loadConversions();
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">All Conversions</h1>
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2">User Email</th>
            <th className="p-2">File</th>
            <th className="p-2">From → To</th>
            <th className="p-2">Date</th>
          </tr>
        </thead>
        <tbody>
          {conversions.map((conv) => (
            <tr key={conv._id} className="border-b">
              <td className="p-2">{conv.user?.email || "Unknown"}</td>
              <td className="p-2">{conv.fileName}</td>
              <td className="p-2">{conv.fromFormat} → {conv.toFormat}</td>
              <td className="p-2">{new Date(conv.createdAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminConversions;
