import React from "react";
import { useNavigate } from "react-router-dom";

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="font-sans text-gray-800">
      {/* Navbar */}
      <header className="flex items-center justify-between px-8 py-4 shadow-md bg-white">
        <div className="text-2xl font-bold text-blue-600">AlumniConnect</div>
        <nav className="space-x-6">
          <a href="#about" className="hover:text-blue-600">
            About
          </a>
          <a href="#contact" className="hover:text-blue-600">
            Contact
          </a>
        </nav>
        <div>
          <button
            onClick={() => navigate("/login")}
            className="px-4 py-2 mr-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Login
          </button>
          <button
            onClick={() => navigate("/signup")}
            className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50"
          >
            Signup
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-20 bg-gradient-to-r from-blue-50 to-white">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Connect. Inspire. Grow.
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mb-6">
          A platform to connect students and alumni for mentorship, career
          opportunities, and lifelong networking.
        </p>
        <button
          onClick={() => navigate("/register")}
          className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 shadow-md"
        >
          Join Now
        </button>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 px-8 bg-white">
        <h2 className="text-3xl font-semibold mb-6 text-center">
          About AlumniConnect
        </h2>
        <p className="max-w-3xl mx-auto text-gray-600 text-center">
          Our alumni network bridges the gap between students and professionals.
          Whether it’s career guidance, mentorship, or staying updated with
          college activities, we bring everyone together under one roof.
        </p>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-blue-600 text-white text-center py-6">
        <p>© {new Date().getFullYear()} AlumniConnect | All Rights Reserved</p>
        <p className="text-sm mt-2">Made with ❤️ at Your College</p>
      </footer>
    </div>
  );
}
