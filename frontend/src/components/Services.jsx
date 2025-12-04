import React from "react";

const Services = () => {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold text-blue-600 mb-6">Our Services</h1>

      <p className="text-lg text-gray-700 mb-8">
        We provide fast and reliable file conversion services to make your work easier.
      </p>

      <div className="grid md:grid-cols-3 gap-8">

        <div className="p-6 shadow-lg rounded-xl bg-white hover:shadow-2xl transition">
          <h2 className="text-2xl font-semibold mb-3">PDF to Word</h2>
          <p className="text-gray-600">Convert your PDF documents into editable Word files.</p>
        </div>

        <div className="p-6 shadow-lg rounded-xl bg-white hover:shadow-2xl transition">
          <h2 className="text-2xl font-semibold mb-3">Word to PDF</h2>
          <p className="text-gray-600">Convert your Word documents to secure PDF format.</p>
        </div>

      </div>
    </div>
  );
};

export default Services;
