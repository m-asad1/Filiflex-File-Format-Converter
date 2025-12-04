import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const UserDashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [fromType, setFromType] = useState("");
  const [toType, setToType] = useState("");
  const [statusMsg, setStatusMsg] = useState("");
  const [convertMsg, setConvertMsg] = useState("");
  const [phrases, setPhrases] = useState(["Word to PDF", "PDF to Word"]);
  const [currentPhrase, setCurrentPhrase] = useState(0);
  const [isDropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return navigate("/login");

    axios
      .get("http://localhost:5000/api/users/me", { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => setUser(res.data.user))
      .catch(() => navigate("/login"));

    const interval = setInterval(() => setCurrentPhrase((prev) => (prev + 1) % phrases.length), 2000);
    return () => clearInterval(interval);
  }, [navigate, phrases]);

  const handleFileChange = (e) => setSelectedFile(e.target.files[0]);

  const handleConvert = async () => {
    setConvertMsg("");
    setStatusMsg("");
    const token = localStorage.getItem("token");

    if (!selectedFile) return setConvertMsg("Please select a file.");
    if (!fromType || !toType) return setConvertMsg("Select both From and To formats.");
    if (fromType === toType) return setConvertMsg("From and To formats cannot be the same.");

    const formData = new FormData();
    formData.append("file", selectedFile);
    formData.append("fromFormat", fromType);
    formData.append("toFormat", toType);

    try {
      const res = await axios.post("http://localhost:5000/convertfile", formData, {  headers: {
          Authorization: `Bearer ${token}`, // ✔ Token added here
          "Content-Type": "multipart/form-data",
        },
        responseType: "blob", });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement("a");
      link.href = url;
     const correctExtension = toType === "docx" ? ".docx" : ".pdf";
link.setAttribute(
  "download",
  selectedFile.name.replace(/\.[^/.]+$/, "") + correctExtension
);

      document.body.appendChild(link);
      link.click();
      link.remove();
      setStatusMsg("File converted successfully!");
      setSelectedFile(null);
    } catch {
      setConvertMsg("Conversion failed. Try again.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold cursor-pointer" onClick={() => navigate("/dashboard")}>Filiflex</h1>
        {user && (
          <div className="relative">
            <button
              className="px-4 py-2 bg-blue-700 rounded-lg hover:bg-blue-800 transition"
              onClick={() => setDropdownOpen(!isDropdownOpen)}
            >
              {user.name}
            </button>
            {isDropdownOpen && (
              <div className="absolute right-0 mt-2 w-40 bg-white text-black rounded shadow-lg z-50">
                <button className="block w-full text-left px-4 py-2 hover:bg-gray-200" onClick={handleLogout}>Logout</button>
              </div>
            )}
          </div>
        )}
      </nav>

      {/* Hero / Conversion */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-10 flex flex-col md:flex-row gap-10 mt-10">
        <div className="md:w-1/2">
          <h2 className="text-4xl font-bold">Welcome, <span className="text-blue-600">{user?.name}</span></h2>
          <h3 className="text-3xl font-semibold mt-3">Convert <span className="text-blue-600">{phrases[currentPhrase]}</span><span className="animate-pulse">|</span></h3>
          <p className="mt-4 text-gray-700">Upload your document, select the format, and convert instantly. Fast, reliable, and secure.</p>
        </div>

        <div className="md:w-1/2 flex flex-col items-center">
          <input type="file" className="hidden" id="uploadBtn" onChange={handleFileChange} />
          <label htmlFor="uploadBtn" className="cursor-pointer bg-red-500 text-white px-6 py-3 rounded-lg shadow-md hover:bg-red-600 transition">UPLOAD FILE</label>
          <span className="text-gray-600 mt-2">{selectedFile ? selectedFile.name : "No file chosen"}</span>

          <div className="flex gap-6 mt-6">
            <div className="flex flex-col">
              <label className="font-semibold">From</label>
              <select className="border px-3 py-2 rounded-md mt-1" value={fromType} onChange={(e) => setFromType(e.target.value)}>
                <option value="">Choose a file type</option>
                <option value="docx">Word (.docx)</option>
                <option value="pdf">PDF (.pdf)</option>
              </select>
            </div>
            <div className="flex flex-col">
              <label className="font-semibold">To</label>
              <select className="border px-3 py-2 rounded-md mt-1" value={toType} onChange={(e) => setToType(e.target.value)}>
                <option value="">Choose a file type</option>
                <option value="docx">Word (.docx)</option>
                <option value="pdf">PDF (.pdf)</option>
              </select>
            </div>
          </div>

          <button onClick={handleConvert} disabled={!selectedFile} className="bg-blue-500 text-white px-8 py-3 rounded-full disabled:bg-gray-400 mt-6 hover:bg-blue-600 transition-all shadow-md">Convert</button>
          {statusMsg && <p className="text-green-600 mt-4">{statusMsg}</p>}
          {convertMsg && <p className="text-red-600 mt-4">{convertMsg}</p>}
        </div>
      </div>

      <footer className="bg-gray-900 text-white mt-57 py-6 text-center">
        <p>&copy; 2025 Filiflex. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default UserDashboard;
