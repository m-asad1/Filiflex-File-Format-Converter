import React, { useEffect, useState } from "react";
import axios from "axios";

const HomePage = () => {

  const [selectedfile, setselectedfile] = useState(null);
  const [downloadError, setDownloadError] = useState("");
  const [convert, setConvert] = useState("");
  const [convertMsg, setConvertMsg] = useState("");
  const [fromType, setFromType] = useState("");
  const [toType, setToType] = useState("");

  const phrases = ["Word to PDF", "PDF to Word"];
  const [currentPhrase, setCurrentPhrase] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPhrase((prev) => (prev + 1) % phrases.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  function handlefilename(e) {
    setselectedfile(e.target.files[0]);
  }

  const handleSubmit = async (event) => {
  event.preventDefault();
  setConvert("");
  setConvertMsg("");
  setDownloadError("");

  // 1️⃣ Must check login before converting
  const token = localStorage.getItem("token");
  if (!token) {
    setConvertMsg("You must be logged in first.");
    return;
  }

  if (!selectedfile) {
    setConvert("Please select a file");
    return;
  }
  if (!fromType || !toType) {
    setConvertMsg("Please select both 'From' and 'To' formats.");
    return;
  }
  if (fromType === toType) {
    setConvertMsg("From and To formats cannot be the same.");
    return;
  }

  const formData = new FormData();
  formData.append("file", selectedfile);
  formData.append("fromType", fromType);
  formData.append("toType", toType);

  try {
    const response = await axios.post(
      "http://localhost:5000/convertfile",
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`, // ✔ Token added here
          "Content-Type": "multipart/form-data",
        },
        responseType: "blob",
      }
    );

    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement("a");
    link.href = url;

    const extension = toType === "word" ? ".docx" : ".pdf";
    link.setAttribute(
      "download",
      selectedfile.name.replace(/\.[^/.]+$/, "") + extension
    );

    document.body.appendChild(link);
    link.click();
    link.remove();

    setConvert("File Converted Successfully");
    setselectedfile(null);
  } catch (error) {
    setConvertMsg("Conversion failed. Try again.");
  }
};


  return (
    <>
    <div className="max-w-8xl mx-auto px-6 md:px-16">
      <div className="w-full">
        <div className="w-full flex flex-col md:flex-row justify-between px-6 md:px-16 py-10 gap-10 mt-20">
        
          <div className="w-full md:w-1/2">
            <h2 className="text-4xl font-bold">
              Welcome to <span className="text-blue-600">Filiflex</span>
            </h2>

            <h3 className="text-3xl font-semibold mt-3">
              Convert{" "}
              <span className="text-blue-600">{phrases[currentPhrase]}</span>
              <span className="animate-pulse">|</span>
            </h3>

            <p className="mt-4 text-gray-700 leading-relaxed">
              At Filiflex, we make it easy to convert your documents into the
              format you need. Whether you want to turn a Word file into a PDF,
              extract text from a PDF to Word, or convert an Excel sheet to a
              PDF, our fast and reliable tools handle it all. Simply upload your
              document, choose the desired format, and get subscription for
              unlimited conversions.
            </p>

            <button className="bg-blue-600 text-white px-6 py-3 rounded-full mt-6 text-lg hover:bg-blue-700 transition-all">
              Get Subscription <i className="fa-solid fa-bell ml-2"></i>
            </button>
          </div>

     
          <div className="w-full md:w-1/2 flex flex-col items-center">
            <div className="flex flex-col items-center">
              <input onChange={handlefilename} type="file" id="uploadBtn" className="hidden" />
              <label
                htmlFor="uploadBtn"
                className="cursor-pointer bg-red-500 text-white px-6 py-3 rounded-lg shadow-md hover:bg-red-600 transition"
              >
                UPLOAD FILE
              </label>
              <span className="text-gray-600 mt-2">{selectedfile?selectedfile.name:"No file chosen"}</span>
            </div>

            <div className="flex flex-row gap-6 mt-8">
              <div className="flex flex-col text-center">
                <label className="font-semibold">From</label>
                <select className="border px-3 py-2 rounded-md mt-1" onChange={(e) => setFromType(e.target.value)}>
                  
                  <option>Choose a file type</option>
                  <option value="word">Word (.doc)</option>
                  <option value="pdf">PDF (.pdf)</option>
                </select>
              </div>

              <div className="flex flex-col text-center">
                <label className="font-semibold">To</label>
                <select className="border px-3 py-2 rounded-md mt-1" onChange={(e) => setToType(e.target.value)}>
                  <option>Choose a file type</option>
                 <option value="word">Word (.doc)</option>
                  <option value="pdf">PDF (.pdf)</option>
                </select>
              </div>
            </div>

            <button onClick={handleSubmit} disabled={!selectedfile} className="bg-blue-500 text-white px-8 py-3 rounded-full disabled:pointer-events-none cursor-pointer disabled:bg-gray-400 mt-8 text-lg hover:bg-blue-600 transition-all shadow-md">
              Convert
            </button>
           {convert && <p className="text-green-600 mt-4">{convert}</p>}
            {convertMsg && <p className="text-red-600 mt-4">{convertMsg}</p>}
            {downloadError && <p className="text-red-600 mt-2">{downloadError}</p>}
          </div>
        </div>

        <section className="w-full px-4 md:px-10 mt-20">
          <h2 className="text-3xl font-semibold text-center mb-8">Our Blog</h2>

          <div className="grid md:grid-cols-3 gap-6">
            <article className="bg-gray-100 p-6 rounded-lg shadow">
              <h3 className="text-xl font-semibold">Understanding File Formats</h3>
              <p className="mt-3 text-gray-700">
                Learn the differences between PDF, Word, Excel and when to use each one.
              </p>
              <a href="/Blogs/blogs.html" className="text-blue-600 mt-3 inline-block">
                Read More
              </a>
            </article>

            <article className="bg-gray-100 p-6 rounded-lg shadow">
              <h3 className="text-xl font-semibold">Tips for Efficient File Conversion</h3>
              <p className="mt-3 text-gray-700">
                Make your file conversions faster and more accurate with these tips.
              </p>
              <a href="/Blogs/blogs1.html" className="text-blue-600 mt-3 inline-block">
                Read More
              </a>
            </article>

            <article className="bg-gray-100 p-6 rounded-lg shadow">
              <h3 className="text-xl font-semibold">Top Tools for File Management</h3>
              <p className="mt-3 text-gray-700">
                Explore the best tools to manage and convert files effectively.
              </p>
              <a href="/Blogs/blogs2.html" className="text-blue-600 mt-3 inline-block">
                Read More
              </a>
            </article>
          </div>
        </section>

        <section className="mt-40 px-4 md:px-10">
          <h2 className="text-3xl font-semibold text-center mb-8">What Our Users Say</h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-blue-100 p-6 rounded-lg shadow text-center">
              <p>"Filiflex made file conversion so easy! I love the simplicity."</p>
              <span className="font-semibold block mt-3">- Sarah</span>
            </div>

            <div className="bg-blue-100 p-6 rounded-lg shadow text-center">
              <p>"This tool stands out for its accuracy and security!"</p>
              <span className="font-semibold block mt-3">- Khizer Majeed</span>
            </div>

            <div className="bg-blue-100 p-6 rounded-lg shadow text-center">
              <p>"The batch conversion feature saved me so much time!"</p>
              <span className="font-semibold block mt-3">- Ahmed Khan</span>
            </div>
          </div>
        </section>

        <section className="mt-40 px-4 md:px-10 text-center">
          <h2 className="text-3xl font-semibold">Share Our Website</h2>
          <p className="mt-2 text-gray-700">
            Help others discover Filiflex by sharing it on your favorite platforms.
          </p>

          <div className="flex justify-center gap-4 mt-6 flex-wrap">
            <button className="bg-blue-600 text-white px-5 py-2 rounded-md">
              <i className="fa-brands fa-facebook mr-2"></i> Facebook
            </button>
            <button className="bg-blue-400 text-white px-5 py-2 rounded-md">
              <i className="fa-brands fa-twitter mr-2"></i> Twitter
            </button>
            <button className="bg-gray-600 text-white px-5 py-2 rounded-md">
              <i className="fa-solid fa-envelope mr-2"></i> Email
            </button>
          </div>
        </section>

       
        
      </div>
    </div>
    <footer className="bg-gray-900 text-white mt-16 py-6">
          <div className="text-center">
            <p>&copy; 2025 Filiflex. All rights reserved.</p>

            <ul className="mt-4 space-y-2">
              <li><a href="#" className="hover:underline">Muhammad Asad - CEO</a></li>
              <li><a href="#" className="hover:underline">Muhammad Asad - Developer</a></li>
              <li><a href="#" className="hover:underline">Muhammad Asad - Designer</a></li>
            </ul>
          </div>
        </footer>
        </>
  );
};

export default HomePage;
