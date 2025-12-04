import React from "react";

const Contact = () => {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold text-blue-600 mb-6">Contact Us</h1>

      <p className="text-lg text-gray-700 mb-6">
        Have questions? Feel free to reach out to us using the form below.
      </p>

      <form className="grid gap-6 max-w-xl">

        <input
          type="text"
          placeholder="Your Name"
          className="border border-gray-300 px-4 py-3 rounded-lg focus:outline-none focus:border-blue-500"
        />

        <input
          type="email"
          placeholder="Your Email"
          className="border border-gray-300 px-4 py-3 rounded-lg focus:outline-none focus:border-blue-500"
        />

        <textarea
          placeholder="Your Message"
          rows="5"
          className="border border-gray-300 px-4 py-3 rounded-lg focus:outline-none focus:border-blue-500"
        ></textarea>

        <button
          type="submit"
          className="bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition"
        >
          Send Message
        </button>

      </form>
    </div>
  );
};

export default Contact;
